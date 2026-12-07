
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

// export interface EquipmentPagination {
//   currentPage: number;
//   limit: number;
//   totalEquipment: number;
//   totalPages: number;
// }

// export interface EquipmentResponse {
//   success: boolean;
//   message: string;
//   data: Equipment[];
//   pagination: EquipmentPagination;
// }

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



import { apiFetch } from "./apiFetch";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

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
  createdAt?: string;
  updatedAt?: string;
}

export interface EquipmentPagination {
  currentPage: number;
  limit: number;
  totalEquipment: number;
  totalPages: number;
}

export interface EquipmentResponse {
  success: boolean;
  message: string;
  data: Equipment[];
  pagination: EquipmentPagination;
}

export async function getAllEquipment(
  queryString = ""
): Promise<EquipmentResponse> {
  const url = queryString
    ? `${API_URL}/api/equipment?${queryString}`
    : `${API_URL}/api/equipment`;

  const response = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

  const result: EquipmentResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Failed to load equipment."
    );
  }

  return result;
}

export async function updateEquipment(
  id: string,
  data: Partial<Equipment>
) {
  return apiFetch(`/equipment/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
