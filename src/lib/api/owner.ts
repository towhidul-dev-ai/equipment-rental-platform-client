
// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// export type Equipment = {
//   _id?: string;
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
//   terms?: string;
//   ownerId: string;
//   status?: "pending" | "approved" | "rejected";
//   createdAt?: string;
//   updatedAt?: string;
// };

// export type OwnerProfile = {
//   name: string;
//   email: string;
//   image?: string;
//   phone?: string;
//   address?: string;
//   about?: string;
//   createdAt?: string;
// };

// async function request(url: string, options?: RequestInit) {
//   const res = await fetch(url, options);

//   if (!res.ok) {
//     const errorData = await res.json().catch(() => null);
//     throw new Error(errorData?.message || "Request failed");
//   }

//   return res.json();
// }

// // POST API: Add equipment
// export const addEquipment = (ownerId: string, data: Equipment) =>
//   request(`${API_URL}/owner/${ownerId}/equipment`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });

// // GET API: Owner equipment
// export const getMyEquipment = (ownerId: string) =>
//   request(`${API_URL}/owner/${ownerId}/equipment`);

// // PATCH API: Update equipment
// export const updateEquipment = (id: string, data: Partial<Equipment>) =>
//   request(`${API_URL}/equipment/${id}`, {
//     method: "PATCH",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });

// // DELETE API: Delete equipment
// export const deleteEquipment = (id: string, ownerId: string) =>
//   request(`${API_URL}/equipment/${id}`, {
//     method: "DELETE",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ ownerId }),
//   });

// // GET API: Owner rentals
// export const getMyRentals = (ownerId: string) =>
//   request(`${API_URL}/owner/${ownerId}/rentals`);

// // GET API: Owner profile
// export const getOwnerProfile = (ownerId: string) =>
//   request(`${API_URL}/owner/${ownerId}/profile`);

// // PATCH API: Update owner profile
// export const updateOwnerProfile = (
//   ownerId: string,
//   data: Partial<OwnerProfile>
// ) =>
//   request(`${API_URL}/owner/${ownerId}/profile`, {
//     method: "PATCH",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });



const API_URL = process.env.NEXT_PUBLIC_API_URL;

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
  name: string;
  email: string;
  image?: string;
  phone?: string;
  address?: string;
  about?: string;
  createdAt?: string;
};

async function request<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const res = await fetch(url, options);

  const responseData = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      responseData?.message || "Request failed"
    );
  }

  return responseData as T;
}

// ADD EQUIPMENT
export const addEquipment = (
  ownerId: string,
  data: EquipmentInput
) =>
  request<{ success: boolean; message: string; data: Equipment }>(
    `${API_URL}/owner/${ownerId}/equipment`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

// GET ALL EQUIPMENT FOR CURRENT OWNER
export const getMyEquipment = (ownerId: string) =>
  request<EquipmentResponse>(
    `${API_URL}/owner/${ownerId}/equipment`,
    {
      cache: "no-store",
    }
  );



// Get one equipment item belonging to an owner
export const getOwnerEquipmentDetails = (
  ownerId: string,
  equipmentId: string
) =>
  request(
    `${API_URL}/owner/${ownerId}/equipment/${equipmentId}`,
    {
      cache: "no-store",
    }
  );

// Update equipment
export const updateEquipment = (
  id: string,
  ownerId: string,
  data: Partial<Equipment>
) =>
  request(`${API_URL}/equipment/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      ownerId,
    }),
  });

// Delete equipment
export const deleteEquipment = (
  id: string,
  ownerId: string
) =>
  request(`${API_URL}/equipment/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ownerId }),
  });


// // UPDATE EQUIPMENT
// export const updateEquipment = (
//   id: string,
//   ownerId: string,
//   data: Partial<EquipmentInput>
// ) =>
//   request<{ success: boolean; message: string; data: Equipment }>(
//     `${API_URL}/equipment/${id}`,
//     {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ...data, ownerId }),
//     }
//   );

// // DELETE EQUIPMENT
// export const deleteEquipment = (
//   id: string,
//   ownerId: string
// ) =>
//   request<{ success: boolean; message: string }>(
//     `${API_URL}/equipment/${id}`,
//     {
//       method: "DELETE",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ownerId }),
//     }
//   );

// // GET OWNER RENTALS
// export const getMyRentals = (ownerId: string) =>
//   request(`${API_URL}/owner/${ownerId}/rentals`);

// // GET OWNER PROFILE
// export const getOwnerProfile = (ownerId: string) =>
//   request(`${API_URL}/owner/${ownerId}/profile`);

// // UPDATE OWNER PROFILE
// export const updateOwnerProfile = (
//   ownerId: string,
//   data: Partial<OwnerProfile>
// ) =>
//   request(`${API_URL}/owner/${ownerId}/profile`, {
//     method: "PATCH",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
