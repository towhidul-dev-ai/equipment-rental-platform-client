


// import { apiFetch } from "./apiFetch";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export interface Equipment {
//   _id: string;
//   ownerId?: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: number;
//   condition: string;
//   brand?: string;
//   model?: string;
//   image?: string;
//   additionalImages?: string[];
//   terms?: string;
//   status: string;
//   createdAt?: string;
//   updatedAt?: string;
// }

// export type EquipmentPagination = {
//   currentPage: number;
//   limit: number;
//   totalEquipment: number;
//   totalPages: number;
// };

// export type EquipmentResponse = {
//   success: boolean;
//   data: Equipment[];
//   pagination?: EquipmentPagination;
//   totalEquipment?: number;
// };

// export async function getAllEquipment(
//   queryString = ""
// ): Promise<EquipmentResponse> {
//   const url = queryString
//     ? `${API_URL}/api/equipment?${queryString}`
//     : `${API_URL}/api/equipment`;

//   const response = await fetch(url, {
//     method: "GET",
//     cache: "no-store",
//   });

//   const result: EquipmentResponse = await response.json();

//   if (!response.ok || !result.success) {
//     throw new Error(
//       result.message || "Failed to load equipment."
//     );
//   }

//   return result;
// }

// export async function updateEquipment(
//   id: string,
//   data: Partial<Equipment>
// ) {
//   return apiFetch(`/equipment/${id}`, {
//     method: "PATCH",
//     body: JSON.stringify(data),
//   });
// }



import { apiFetch } from "./apiFetch";

export interface Equipment {
  _id: string;
  ownerId?: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: number;
  condition: string;
  brand?: string;
  model?: string;
  image?: string;
  additionalImages?: string[];
  terms?: string;
  status: string;
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type EquipmentPagination = {
  currentPage: number;
  limit: number;
  totalEquipment: number;
  totalPages: number;
};

export type EquipmentResponse = {
  success: boolean;
  message?: string;
  data: Equipment[];
  pagination: EquipmentPagination;
  totalEquipment: number;
};

export type EquipmentUpdateResponse = {
  success: boolean;
  message?: string;
  data?: Equipment;
};

interface BackendEquipmentResponse {
  success: boolean;
  message?: string;
  equipment: Equipment[];
  total: number;
  page: number;
  totalPages: number;
}

// ==========================================
// GET ALL APPROVED EQUIPMENT
// ==========================================

export async function getAllEquipment(
  queryString = ""
): Promise<EquipmentResponse> {
  const endpoint = queryString
    ? `/api/equipment?${queryString}`
    : "/api/equipment";

  const result = (await apiFetch(endpoint, {
    method: "GET",
    cache: "no-store",
  })) as BackendEquipmentResponse;

  if (!result.success) {
    throw new Error(
      result.message || "Failed to load equipment."
    );
  }

  if (!Array.isArray(result.equipment)) {
    throw new Error("Invalid equipment response from server.");
  }

  const limit = 12;

  return {
    success: true,
    data: result.equipment,
    totalEquipment: result.total,
    pagination: {
      currentPage: result.page,
      limit,
      totalEquipment: result.total,
      totalPages: result.totalPages,
    },
  };
}

// ==========================================
// UPDATE EQUIPMENT
// ==========================================

export async function updateEquipment(
  id: string,
  data: Partial<Equipment>
): Promise<EquipmentUpdateResponse> {
  const response = await apiFetch(`/equipment/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  return response as EquipmentUpdateResponse;
}
