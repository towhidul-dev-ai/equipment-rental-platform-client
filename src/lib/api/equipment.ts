


// // import { apiFetch } from "./apiFetch";

// // const API_URL =
// //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // export interface Equipment {
// //   _id: string;
// //   ownerId?: string;
// //   name: string;
// //   description: string;
// //   category: string;
// //   location: string;
// //   price: number;
// //   rentalType: "daily" | "weekly" | "monthly";
// //   quantity: number;
// //   condition: string;
// //   brand?: string;
// //   model?: string;
// //   image?: string;
// //   additionalImages?: string[];
// //   terms?: string;
// //   status: string;
// //   createdAt?: string;
// //   updatedAt?: string;
// // }

// // export type EquipmentPagination = {
// //   currentPage: number;
// //   limit: number;
// //   totalEquipment: number;
// //   totalPages: number;
// // };

// // export type EquipmentResponse = {
// //   success: boolean;
// //   data: Equipment[];
// //   pagination?: EquipmentPagination;
// //   totalEquipment?: number;
// // };

// // export async function getAllEquipment(
// //   queryString = ""
// // ): Promise<EquipmentResponse> {
// //   const url = queryString
// //     ? `${API_URL}/api/equipment?${queryString}`
// //     : `${API_URL}/api/equipment`;

// //   const response = await fetch(url, {
// //     method: "GET",
// //     cache: "no-store",
// //   });

// //   const result: EquipmentResponse = await response.json();

// //   if (!response.ok || !result.success) {
// //     throw new Error(
// //       result.message || "Failed to load equipment."
// //     );
// //   }

// //   return result;
// // }

// // export async function updateEquipment(
// //   id: string,
// //   data: Partial<Equipment>
// // ) {
// //   return apiFetch(`/equipment/${id}`, {
// //     method: "PATCH",
// //     body: JSON.stringify(data),
// //   });
// // }



// import { apiFetch } from "./apiFetch";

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
//   featured?: boolean;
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
//   message?: string;
//   data: Equipment[];
//   pagination: EquipmentPagination;
//   totalEquipment: number;
// };

// export type EquipmentUpdateResponse = {
//   success: boolean;
//   message?: string;
//   data?: Equipment;
// };

// interface BackendEquipmentResponse {
//   success: boolean;
//   message?: string;
//   equipment: Equipment[];
//   total: number;
//   page: number;
//   totalPages: number;
// }

// // ==========================================
// // GET ALL APPROVED EQUIPMENT
// // ==========================================

// export async function getAllEquipment(
//   queryString = ""
// ): Promise<EquipmentResponse> {
//   const endpoint = queryString
//     ? `/api/equipment?${queryString}`
//     : "/api/equipment";

//   const result = (await apiFetch(endpoint, {
//     method: "GET",
//     cache: "no-store",
//   })) as BackendEquipmentResponse;

//   if (!result.success) {
//     throw new Error(
//       result.message || "Failed to load equipment."
//     );
//   }

//   if (!Array.isArray(result.equipment)) {
//     throw new Error("Invalid equipment response from server.");
//   }

//   const limit = 12;

//   return {
//     success: true,
//     data: result.equipment,
//     totalEquipment: result.total,
//     pagination: {
//       currentPage: result.page,
//       limit,
//       totalEquipment: result.total,
//       totalPages: result.totalPages,
//     },
//   };
// }

// // ==========================================
// // UPDATE EQUIPMENT
// // ==========================================

// export async function updateEquipment(
//   id: string,
//   data: Partial<Equipment>
// ): Promise<EquipmentUpdateResponse> {
//   const response = await apiFetch(`/equipment/${id}`, {
//     method: "PATCH",
//     body: JSON.stringify(data),
//   });

//   return response as EquipmentUpdateResponse;
// }



import { apiFetch } from "./apiFetch";

// ==========================================
// EQUIPMENT TYPE
// ==========================================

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

// ==========================================
// PAGINATION TYPES
// ==========================================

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

// ==========================================
// BACKEND RESPONSE
// ==========================================

interface BackendEquipmentResponse {
  success: boolean;
  message?: string;
  data?: Equipment[];
  equipment?: Equipment[];
  count?: number;
  total?: number;
  page?: number;
  totalPages?: number;
}

// ==========================================
// GET ALL EQUIPMENT
// GET /api/equipment
// All approved equipment with pagination
// ==========================================

export async function getAllEquipment(
  queryString = ""
): Promise<EquipmentResponse> {
  const endpoint = queryString
    ? `/api/equipment?${queryString}`
    : "/api/equipment";

  const result = await apiFetch<BackendEquipmentResponse>(
    endpoint,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Failed to load equipment."
    );
  }

  if (!Array.isArray(result.equipment)) {
    throw new Error("Invalid equipment response from server.");
  }

  const limit = 12;

const totalEquipment =
  result.total ?? result.count ?? result.equipment.length;

const currentPage = result.page ?? 1;

const totalPages =
  result.totalPages ?? Math.ceil(totalEquipment / limit);

return {
  success: true,
  message: result.message,
  data: result.equipment,
  totalEquipment,
  pagination: {
    currentPage,
    limit,
    totalEquipment,
    totalPages,
  },
};
}

// ==========================================
// GET HOMEPAGE FEATURED EQUIPMENT
// GET /api/equipment?limit=6
// Only 6 approved equipment
// ==========================================

export async function getFeaturedEquipment(): Promise<Equipment[]> {
  const result = await apiFetch<BackendEquipmentResponse>(
    "/api/equipment?limit=6",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Failed to load featured equipment."
    );
  }

  if (!Array.isArray(result.equipment)) {
    throw new Error("Invalid featured equipment response.");
  }

  return result.equipment.slice(0, 6);
}

// ==========================================
// GET SINGLE EQUIPMENT DETAILS
// GET /equipment/:id
// ==========================================

export async function getEquipmentDetails(
  id: string
): Promise<Equipment> {
  if (!id) {
    throw new Error("Equipment ID is required.");
  }

  const response = await apiFetch<{
    success: boolean;
    message?: string;
    data?: Equipment;
  }>(`/equipment/${encodeURIComponent(id)}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.success || !response.data) {
    throw new Error(
      response.message || "Unable to load equipment details."
    );
  }

  return response.data;
}

// ==========================================
// UPDATE EQUIPMENT
// PATCH /equipment/:id
// ==========================================

export async function updateEquipment(
  id: string,
  data: Partial<Equipment>
): Promise<EquipmentUpdateResponse> {
  if (!id) {
    throw new Error("Equipment ID is required.");
  }

  const response = await apiFetch<EquipmentUpdateResponse>(
    `/equipment/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Unable to update equipment."
    );
  }

  return response;
}
