
// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// export type EquipmentStatus = "pending" | "approved" | "rejected";

// export interface Equipment {
//   _id: string;
//   name: string;
//   description?: string;
//   category: string;
//   location: string;
//   rentalPrice: number;
//   rentalType: string;
//   availableQuantity: number;
//   condition: string;
//   brand?: string;
//   model?: string;
//   image?: string;
//   rentalTerms?: string;
//   status: EquipmentStatus;
//   ownerId: string;
//   ownerName?: string;
//   ownerEmail?: string;
//   createdAt?: string;
//   updatedAt?: string;
// }

// export interface EquipmentStats {
//   total: number;
//   pending: number;
//   approved: number;
//   rejected: number;
// }

// export interface EquipmentResponse {
//   success: boolean;
//   data: Equipment[];
//   pagination: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//   };
//   stats: EquipmentStats;
// }

// async function apiRequest<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   if (!API_URL) {
//     throw new Error("NEXT_PUBLIC_API_URL is not configured.");
//   }

//   const headers = new Headers(options.headers);

//   if (options.body && !headers.has("Content-Type")) {
//     headers.set("Content-Type", "application/json");
//   }

//   const response = await fetch(`${API_URL}${endpoint}`, {
//     ...options,
//     credentials: "include",
//     headers,
//     cache: "no-store",
//   });

//   const result = await response.json().catch(() => null);

//   if (!response.ok || result?.success === false) {
//     throw new Error(
//       result?.message || `Request failed: ${response.status}`
//     );
//   }

//   return result as T;
// }

// // GET ALL EQUIPMENT
// export async function getAdminEquipment(params: {
//   page?: number;
//   limit?: number;
//   search?: string;
//   status?: string;
//   category?: string;
// }) {
//   const query = new URLSearchParams();

//   query.set("page", String(params.page ?? 1));
//   query.set("limit", String(params.limit ?? 10));

//   if (params.search) query.set("search", params.search);
//   if (params.status && params.status !== "all") {
//     query.set("status", params.status);
//   }
//   if (params.category && params.category !== "all") {
//     query.set("category", params.category);
//   }

//   return apiRequest<EquipmentResponse>(
//     `/api/admin/equipment?${query.toString()}`
//   );
// }

// // GET SINGLE EQUIPMENT
// export async function getAdminEquipmentById(id: string) {
//   return apiRequest<{ success: boolean; data: Equipment }>(
//     `/api/admin/equipment/${id}`
//   );
// }

// // APPROVE OR REJECT
// export async function updateAdminEquipmentStatus(
//   id: string,
//   status: EquipmentStatus
// ) {
//   return apiRequest<{ success: boolean; message: string; data: Equipment }>(
//     `/api/admin/equipment/${id}/status`,
//     {
//       method: "PATCH",
//       body: JSON.stringify({ status }),
//     }
//   );
// }

// // UPDATE EQUIPMENT
// export async function updateAdminEquipment(
//   id: string,
//   data: Partial<Equipment>
// ) {
//   return apiRequest<{ success: boolean; message: string; data: Equipment }>(
//     `/api/admin/equipment/${id}`,
//     {
//       method: "PUT",
//       body: JSON.stringify(data),
//     }
//   );
// }

// // DELETE EQUIPMENT
// export async function deleteAdminEquipment(id: string) {
//   return apiRequest<{ success: boolean; message: string }>(
//     `/api/admin/equipment/${id}`,
//     {
//       method: "DELETE",
//     }
//   );
// }



import { apiFetch } from "@/lib/api/apiFetch";

export type EquipmentStatus = "pending" | "approved" | "rejected";

export interface Equipment {
  _id: string;
  name: string;
  description?: string;
  category: string;
  location: string;
  rentalPrice: number;
  rentalType: string;
  availableQuantity: number;
  condition: string;
  brand?: string;
  model?: string;
  image?: string;
  rentalTerms?: string;
  status: EquipmentStatus;
  ownerId: string;
  ownerName?: string;
  ownerEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EquipmentStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface EquipmentResponse {
  success: boolean;
  data: Equipment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  stats: EquipmentStats;
}

// GET ALL EQUIPMENT
export async function getAdminEquipment(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
}) {
  const query = new URLSearchParams();

  query.set("page", String(params.page ?? 1));
  query.set("limit", String(params.limit ?? 10));

  if (params.search) query.set("search", params.search);

  if (params.status && params.status !== "all") {
    query.set("status", params.status);
  }

  if (params.category && params.category !== "all") {
    query.set("category", params.category);
  }

  return apiFetch(
    `/api/admin/equipment?${query.toString()}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );
}

// GET SINGLE EQUIPMENT
export async function getAdminEquipmentById(id: string) {
  return apiFetch(
    `/api/admin/equipment/${id}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );
}

// APPROVE OR REJECT
export async function updateAdminEquipmentStatus(
  id: string,
  status: EquipmentStatus
) {
  return apiFetch(`/api/admin/equipment/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

// UPDATE EQUIPMENT
export async function updateAdminEquipment(
  id: string,
  data: Partial<Equipment>
) {
  return apiFetch(`/api/admin/equipment/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// DELETE EQUIPMENT
export async function deleteAdminEquipment(id: string) {
  return apiFetch(
    `/api/admin/equipment/${id}`,
    {
      method: "DELETE",
    }
  );
}
