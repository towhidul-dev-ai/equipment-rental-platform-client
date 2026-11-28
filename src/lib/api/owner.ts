
// // const API_URL = process.env.NEXT_PUBLIC_API_URL;

// // export type Equipment = {
// //   _id?: string;
// //   name: string;
// //   description: string;
// //   category: string;
// //   location: string;
// //   price: number;
// //   rentalType: "daily" | "weekly" | "monthly";
// //   quantity: number;
// //   condition: "new" | "like-new" | "good" | "fair";
// //   brand?: string;
// //   model?: string;
// //   image: string;
// //   terms?: string;
// //   ownerId: string;
// //   status?: "pending" | "approved" | "rejected";
// //   createdAt?: string;
// //   updatedAt?: string;
// // };

// // export type OwnerProfile = {
// //   name: string;
// //   email: string;
// //   image?: string;
// //   phone?: string;
// //   address?: string;
// //   about?: string;
// //   createdAt?: string;
// // };

// // async function request(url: string, options?: RequestInit) {
// //   const res = await fetch(url, options);

// //   if (!res.ok) {
// //     const errorData = await res.json().catch(() => null);
// //     throw new Error(errorData?.message || "Request failed");
// //   }

// //   return res.json();
// // }

// // // POST API: Add equipment
// // export const addEquipment = (ownerId: string, data: Equipment) =>
// //   request(`${API_URL}/owner/${ownerId}/equipment`, {
// //     method: "POST",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(data),
// //   });

// // // GET API: Owner equipment
// // export const getMyEquipment = (ownerId: string) =>
// //   request(`${API_URL}/owner/${ownerId}/equipment`);

// // // PATCH API: Update equipment
// // export const updateEquipment = (id: string, data: Partial<Equipment>) =>
// //   request(`${API_URL}/equipment/${id}`, {
// //     method: "PATCH",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(data),
// //   });

// // // DELETE API: Delete equipment
// // export const deleteEquipment = (id: string, ownerId: string) =>
// //   request(`${API_URL}/equipment/${id}`, {
// //     method: "DELETE",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify({ ownerId }),
// //   });

// // // GET API: Owner rentals
// // export const getMyRentals = (ownerId: string) =>
// //   request(`${API_URL}/owner/${ownerId}/rentals`);

// // // GET API: Owner profile
// // export const getOwnerProfile = (ownerId: string) =>
// //   request(`${API_URL}/owner/${ownerId}/profile`);

// // // PATCH API: Update owner profile
// // export const updateOwnerProfile = (
// //   ownerId: string,
// //   data: Partial<OwnerProfile>
// // ) =>
// //   request(`${API_URL}/owner/${ownerId}/profile`, {
// //     method: "PATCH",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(data),
// //   });



// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// export type Equipment = {
//   _id: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: number;
//   condition: "new" | "like-new" | "good" | "fair";
//   brand?: string;
//   model?: string;
//   image: string;
//   additionalImages?: string[];
//   terms?: string;
//   ownerId: string;
//   status: "pending" | "approved" | "rejected";
//   createdAt?: string;
//   updatedAt?: string;
// };

// export type EquipmentInput = Omit<
//   Equipment,
//   "_id" | "ownerId" | "status" | "createdAt" | "updatedAt"
// >;

// export type EquipmentResponse = {
//   success: boolean;
//   count: number;
//   data: Equipment[];
// };

// // export type OwnerProfile = {
// //   name: string;
// //   email: string;
// //   image?: string;
// //   phone?: string;
// //   address?: string;
// //   about?: string;
// //   createdAt?: string;
// // };


// export type OwnerProfile = {
//   ownerId: string;
//   name: string;
//   email: string;
//   phone: string;
//   avatarUrl: string;
//   businessName: string;
//   businessDescription: string;
//   businessPhone: string;
//   businessLocation: string;
//   deliveryAddress: {
//     street: string;
//     city: string;
//     district: string;
//     postalCode: string;
//     instructions: string;
//   };
//   createdAt?: string;
//   updatedAt?: string;
// };


// // async function request<T>(
// //   url: string,
// //   options?: RequestInit
// // ): Promise<T> {
// //   if (!API_URL) {
// //     throw new Error("NEXT_PUBLIC_API_URL is not configured");
// //   }

// //   const res = await fetch(url, options);

// //   const responseData = await res.json().catch(() => null);

// //   if (!res.ok) {
// //     throw new Error(
// //       responseData?.message || "Request failed"
// //     );
// //   }

// //   return responseData as T;
// // }

// // ADD EQUIPMENT
// export const addEquipment = (
//   ownerId: string,
//   data: EquipmentInput
// ) =>
//   request<{ success: boolean; message: string; data: Equipment }>(
//     `${API_URL}/owner/${ownerId}/equipment`,
//     {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(data),
//     }
//   );

// // GET ALL EQUIPMENT FOR CURRENT OWNER
// export const getMyEquipment = (ownerId: string) =>
//   request<EquipmentResponse>(
//     `${API_URL}/owner/${ownerId}/equipment`,
//     {
//       cache: "no-store",
//     }
//   );

//   async function request<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   if (!API_URL) {
//     throw new Error("NEXT_PUBLIC_API_URL is not configured.");
//   }

//   const response = await fetch(`${API_URL}${endpoint}`, {
//     ...options,
//     credentials: "include",
//     headers: {
//       "Content-Type": "application/json",
//       ...options.headers,
//     },
//   });

//   const result = await response.json();

//   if (!response.ok || result.success === false) {
//     throw new Error(result.message || "Something went wrong.");
//   }

//   return result as T;
// }



// // Get one equipment item belonging to an owner
// export const getOwnerEquipmentDetails = (
//   ownerId: string,
//   equipmentId: string
// ) =>
//   request(
//     `${API_URL}/owner/${ownerId}/equipment/${equipmentId}`,
//     {
//       cache: "no-store",
//     }
//   );

// // Update equipment
// export const updateEquipment = (
//   id: string,
//   ownerId: string,
//   data: Partial<Equipment>
// ) =>
//   request(`${API_URL}/equipment/${id}`, {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       ...data,
//       ownerId,
//     }),
//   });

// // Delete equipment
// export const deleteEquipment = (
//   id: string,
//   ownerId: string
// ) =>
//   request(`${API_URL}/equipment/${id}`, {
//     method: "DELETE",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ ownerId }),
//   });



// export async function getOwnerProfile(ownerId: string) {
//   return request<{
//     success: boolean;
//     data: OwnerProfile;
//   }>(`/owner/${ownerId}/profile`, {
//     method: "GET",
//     cache: "no-store",
//   });
// }

// export async function updateOwnerProfile(
//   ownerId: string,
//   data: Omit<OwnerProfile, "ownerId" | "createdAt" | "updatedAt">
// ) {
//   return request<{
//     success: boolean;
//     message: string;
//     data: OwnerProfile;
//   }>(`/owner/${ownerId}/profile`, {
//     method: "PUT",
//     body: JSON.stringify(data),
//   });
// }


// // // UPDATE EQUIPMENT
// // export const updateEquipment = (
// //   id: string,
// //   ownerId: string,
// //   data: Partial<EquipmentInput>
// // ) =>
// //   request<{ success: boolean; message: string; data: Equipment }>(
// //     `${API_URL}/equipment/${id}`,
// //     {
// //       method: "PATCH",
// //       headers: { "Content-Type": "application/json" },
// //       body: JSON.stringify({ ...data, ownerId }),
// //     }
// //   );

// // // DELETE EQUIPMENT
// // export const deleteEquipment = (
// //   id: string,
// //   ownerId: string
// // ) =>
// //   request<{ success: boolean; message: string }>(
// //     `${API_URL}/equipment/${id}`,
// //     {
// //       method: "DELETE",
// //       headers: { "Content-Type": "application/json" },
// //       body: JSON.stringify({ ownerId }),
// //     }
// //   );

// // // GET OWNER RENTALS
// // export const getMyRentals = (ownerId: string) =>
// //   request(`${API_URL}/owner/${ownerId}/rentals`);

// // // GET OWNER PROFILE
// // export const getOwnerProfile = (ownerId: string) =>
// //   request(`${API_URL}/owner/${ownerId}/profile`);

// // // UPDATE OWNER PROFILE
// // export const updateOwnerProfile = (
// //   ownerId: string,
// //   data: Partial<OwnerProfile>
// // ) =>
// //   request(`${API_URL}/owner/${ownerId}/profile`, {
// //     method: "PATCH",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(data),
// //   });



const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ==========================================
// TYPES
// ==========================================

export type Equipment = {
  _id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: number;
  condition: "new" | "like-new" | "good" | "fair";
  brand?: string;
  model?: string;
  image: string;
  additionalImages?: string[];
  terms?: string;
  ownerId: string;
  status: "pending" | "approved" | "rejected";
  createdAt?: string;
  updatedAt?: string;
};

export type EquipmentInput = Omit<
  Equipment,
  "_id" | "ownerId" | "status" | "createdAt" | "updatedAt"
>;

export type EquipmentResponse = {
  success: boolean;
  count: number;
  data: Equipment[];
};

export type OwnerProfile = {
  ownerId: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  businessName: string;
  businessDescription: string;
  businessPhone: string;
  businessLocation: string;
  deliveryAddress: {
    street: string;
    city: string;
    district: string;
    postalCode: string;
    instructions: string;
  };
  createdAt?: string;
  updatedAt?: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
};

// ==========================================
// COMMON API REQUEST FUNCTION
// ==========================================

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success === false) {
    throw new Error(
      result?.message || `Request failed (${response.status})`
    );
  }

  return result as T;
}

// ==========================================
// EQUIPMENT APIs
// ==========================================

// Add equipment
export const addEquipment = (
  ownerId: string,
  data: EquipmentInput
) =>
  request<ApiResponse<Equipment>>(
    `/owner/${ownerId}/equipment`,
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );

// Get all equipment belonging to owner
export const getMyEquipment = (ownerId: string) =>
  request<EquipmentResponse>(
    `/owner/${ownerId}/equipment`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

// Get equipment details
export const getOwnerEquipmentDetails = (
  ownerId: string,
  equipmentId: string
) =>
  request<ApiResponse<Equipment>>(
    `/owner/${ownerId}/equipment/${equipmentId}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

// Update equipment
export const updateEquipment = (
  id: string,
  ownerId: string,
  data: Partial<Equipment>
) =>
  request<ApiResponse<Equipment>>(
    `/equipment/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        ...data,
        ownerId,
      }),
    }
  );

// Delete equipment
export const deleteEquipment = (
  id: string,
  ownerId: string
) =>
  request<ApiResponse<null>>(
    `/equipment/${id}`,
    {
      method: "DELETE",
      body: JSON.stringify({ ownerId }),
    }
  );

// ==========================================
// RENTAL APIs
// ==========================================

export const getMyRentals = (ownerId: string) =>
  request<ApiResponse<any[]>>(
    `/owner/${ownerId}/rentals`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

// ==========================================
// OWNER PROFILE APIs
// ==========================================

// Get owner profile
export const getOwnerProfile = (ownerId: string) =>
  request<ApiResponse<OwnerProfile>>(
    `/owner/${ownerId}/profile`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

// Update owner profile
export const updateOwnerProfile = (
  ownerId: string,
  data: Omit<
    OwnerProfile,
    "ownerId" | "createdAt" | "updatedAt"
  >
) =>
  request<ApiResponse<OwnerProfile>>(
    `/owner/${ownerId}/profile`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );
