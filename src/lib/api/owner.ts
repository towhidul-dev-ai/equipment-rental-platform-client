
import { apiFetch } from "./apiFetch";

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
  return apiFetch(endpoint, options) as Promise<T>;
}

// ==========================================
// EQUIPMENT APIs
// ==========================================

// Add equipment
export const addEquipment = (data: EquipmentInput) =>
  request<ApiResponse<Equipment>>("/owner/equipment", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Get all equipment belonging to logged-in owner
export const getMyEquipment = () =>
  request<EquipmentResponse>("/owner/equipment", {
    method: "GET",
    cache: "no-store",
  });

// Get owner equipment details
// Backend route still needs to be reviewed for JWT protection.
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
  data: Partial<Equipment>
) =>
  request<ApiResponse<Equipment>>(`/equipment/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

// Delete equipment
export const deleteEquipment = (id: string) =>
  request<ApiResponse<null>>(`/equipment/${id}`, {
    method: "DELETE",
  });

// ==========================================
// RENTAL APIs
// ==========================================

// Get rentals belonging to logged-in owner
export const getMyRentals = () =>
  request<ApiResponse<any[]>>("/owner/rentals", {
    method: "GET",
    cache: "no-store",
  });

// ==========================================
// OWNER PROFILE APIs
// ==========================================

// Get logged-in owner's profile
export const getOwnerProfile = () =>
  request<ApiResponse<OwnerProfile>>("/owner/profile", {
    method: "GET",
    cache: "no-store",
  });

// Update logged-in owner's profile
export const updateOwnerProfile = (
  data: Omit<
    OwnerProfile,
    "ownerId" | "createdAt" | "updatedAt"
  >
) =>
  request<ApiResponse<OwnerProfile>>("/owner/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });


// // ==========================================
// // TYPES
// // ==========================================

// import { apiFetch } from "./apiFetch";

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

// type ApiResponse<T> = {
//   success: boolean;
//   message?: string;
//   count?: number;
//   data: T;
// };

// // ==========================================
// // COMMON API REQUEST FUNCTION
// // ==========================================

// async function request<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   return apiFetch(endpoint, options) as Promise<T>;
// }

// // ==========================================
// // EQUIPMENT APIs
// // ==========================================

// // Add equipment
// // Backend JWT protection still needs to be checked.
// // export const addEquipment = (
// //   ownerId: string,
// //   data: EquipmentInput
// // ) =>
// //   request<ApiResponse<Equipment>>(
// //     `/owner/${ownerId}/equipment`,
// //     {
// //       method: "POST",
// //       body: JSON.stringify(data),
// //     }
// //   );

// export const addEquipment = (data: EquipmentInput) =>
//   request<ApiResponse<Equipment>>("/owner/equipment", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });


// // Get all equipment belonging to logged-in owner
// // Uses JWT identity instead of ownerId in the URL.
// export const getMyEquipment = () =>
//   request<EquipmentResponse>("/owner/equipment", {
//     method: "GET",
//     cache: "no-store",
//   });

// // Get equipment details
// export const getOwnerEquipmentDetails = (
//   ownerId: string,
//   equipmentId: string
// ) =>
//   request<ApiResponse<Equipment>>(
//     `/owner/${ownerId}/equipment/${equipmentId}`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // Update equipment

// export const updateEquipment = (
//   id: string,
//   data: Partial<Equipment>
// ) =>
//   request<ApiResponse<Equipment>>(
//     `/equipment/${id}`,
//     {
//       method: "PATCH",
//       body: JSON.stringify(data),
//     }
//   );
// // export const updateEquipment = (
// //   id: string,
// //   ownerId: string,
// //   data: Partial<Equipment>
// // ) =>
// //   request<ApiResponse<Equipment>>(
// //     `/equipment/${id}`,
// //     {
// //       method: "PATCH",
// //       body: JSON.stringify({
// //         ...data,
// //         ownerId,
// //       }),
// //     }
// //   );

// // Delete equipment


// export const deleteEquipment = (id: string) =>
//   request<ApiResponse<null>>(
//     `/equipment/${id}`,
//     {
//       method: "DELETE",
//     }
//   );

// // export const deleteEquipment = (
// //   id: string,
// //   ownerId: string
// // ) =>
// //   request<ApiResponse<null>>(
// //     `/equipment/${id}`,
// //     {
// //       method: "DELETE",
// //       body: JSON.stringify({ ownerId }),
// //     }
// //   );

// // ==========================================
// // RENTAL APIs
// // ==========================================

// export const getMyRentals = (ownerId: string) =>
//   request<ApiResponse<any[]>>(
//     "/owner/rentals",
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // ==========================================
// // OWNER PROFILE APIs
// // ==========================================

// // Get owner profile
// export const getOwnerProfile = (ownerId: string) =>
//   request<ApiResponse<OwnerProfile>>(
//     "/owner/profile",
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // Update owner profile
// // export const updateOwnerProfile = (
// //   ownerId: string,
// //   data: Omit<
// //     OwnerProfile,
// //     "ownerId" | "createdAt" | "updatedAt"
// //   >
// // ) =>
// //   request<ApiResponse<OwnerProfile>>(
// //     `/owner/${ownerId}/profile`,
// //     {
// //       method: "PUT",
// //       body: JSON.stringify(data),
// //     }
// //   );

// export const updateOwnerProfile = (
//   data: Omit<
//     OwnerProfile,
//     "ownerId" | "createdAt" | "updatedAt"
//   >
// ) =>
//   request<ApiResponse<OwnerProfile>>("/owner/profile", {
//     method: "PUT",
//     body: JSON.stringify(data),
//   });



// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// // ==========================================
// // TYPES
// // ==========================================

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

// type ApiResponse<T> = {
//   success: boolean;
//   message?: string;
//   count?: number;
//   data: T;
// };

// // ==========================================
// // COMMON API REQUEST FUNCTION
// // ==========================================

// async function request<T>(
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

//   const result = await response.json().catch(() => null);

//   if (!response.ok || result?.success === false) {
//     throw new Error(
//       result?.message || `Request failed (${response.status})`
//     );
//   }

//   return result as T;
// }

// // ==========================================
// // EQUIPMENT APIs
// // ==========================================

// // Add equipment
// export const addEquipment = (
//   ownerId: string,
//   data: EquipmentInput
// ) =>
//   request<ApiResponse<Equipment>>(
//     `/owner/${ownerId}/equipment`,
//     {
//       method: "POST",
//       body: JSON.stringify(data),
//     }
//   );

// // Get all equipment belonging to owner
// export const getMyEquipment = (ownerId: string) =>
//   request<EquipmentResponse>(
//     `/owner/${ownerId}/equipment`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // Get equipment details
// export const getOwnerEquipmentDetails = (
//   ownerId: string,
//   equipmentId: string
// ) =>
//   request<ApiResponse<Equipment>>(
//     `/owner/${ownerId}/equipment/${equipmentId}`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // Update equipment
// export const updateEquipment = (
//   id: string,
//   ownerId: string,
//   data: Partial<Equipment>
// ) =>
//   request<ApiResponse<Equipment>>(
//     `/equipment/${id}`,
//     {
//       method: "PATCH",
//       body: JSON.stringify({
//         ...data,
//         ownerId,
//       }),
//     }
//   );

// // Delete equipment
// export const deleteEquipment = (
//   id: string,
//   ownerId: string
// ) =>
//   request<ApiResponse<null>>(
//     `/equipment/${id}`,
//     {
//       method: "DELETE",
//       body: JSON.stringify({ ownerId }),
//     }
//   );

// // ==========================================
// // RENTAL APIs
// // ==========================================

// export const getMyRentals = (ownerId: string) =>
//   request<ApiResponse<any[]>>(
//     `/owner/${ownerId}/rentals`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // ==========================================
// // OWNER PROFILE APIs
// // ==========================================

// // Get owner profile
// export const getOwnerProfile = (ownerId: string) =>
//   request<ApiResponse<OwnerProfile>>(
//     `/owner/${ownerId}/profile`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

// // Update owner profile
// export const updateOwnerProfile = (
//   ownerId: string,
//   data: Omit<
//     OwnerProfile,
//     "ownerId" | "createdAt" | "updatedAt"
//   >
// ) =>
//   request<ApiResponse<OwnerProfile>>(
//     `/owner/${ownerId}/profile`,
//     {
//       method: "PUT",
//       body: JSON.stringify(data),
//     }
//   );
