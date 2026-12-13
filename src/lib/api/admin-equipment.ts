
// // // const API_URL = process.env.NEXT_PUBLIC_API_URL;

// // // export type EquipmentStatus = "pending" | "approved" | "rejected";

// // // export interface Equipment {
// // //   _id: string;
// // //   name: string;
// // //   description?: string;
// // //   category: string;
// // //   location: string;
// // //   rentalPrice: number;
// // //   rentalType: string;
// // //   availableQuantity: number;
// // //   condition: string;
// // //   brand?: string;
// // //   model?: string;
// // //   image?: string;
// // //   rentalTerms?: string;
// // //   status: EquipmentStatus;
// // //   ownerId: string;
// // //   ownerName?: string;
// // //   ownerEmail?: string;
// // //   createdAt?: string;
// // //   updatedAt?: string;
// // // }

// // // export interface EquipmentStats {
// // //   total: number;
// // //   pending: number;
// // //   approved: number;
// // //   rejected: number;
// // // }

// // // export interface EquipmentResponse {
// // //   success: boolean;
// // //   data: Equipment[];
// // //   pagination: {
// // //     page: number;
// // //     limit: number;
// // //     total: number;
// // //     totalPages: number;
// // //   };
// // //   stats: EquipmentStats;
// // // }

// // // async function apiRequest<T>(
// // //   endpoint: string,
// // //   options: RequestInit = {}
// // // ): Promise<T> {
// // //   if (!API_URL) {
// // //     throw new Error("NEXT_PUBLIC_API_URL is not configured.");
// // //   }

// // //   const headers = new Headers(options.headers);

// // //   if (options.body && !headers.has("Content-Type")) {
// // //     headers.set("Content-Type", "application/json");
// // //   }

// // //   const response = await fetch(`${API_URL}${endpoint}`, {
// // //     ...options,
// // //     credentials: "include",
// // //     headers,
// // //     cache: "no-store",
// // //   });

// // //   const result = await response.json().catch(() => null);

// // //   if (!response.ok || result?.success === false) {
// // //     throw new Error(
// // //       result?.message || `Request failed: ${response.status}`
// // //     );
// // //   }

// // //   return result as T;
// // // }

// // // // GET ALL EQUIPMENT
// // // export async function getAdminEquipment(params: {
// // //   page?: number;
// // //   limit?: number;
// // //   search?: string;
// // //   status?: string;
// // //   category?: string;
// // // }) {
// // //   const query = new URLSearchParams();

// // //   query.set("page", String(params.page ?? 1));
// // //   query.set("limit", String(params.limit ?? 10));

// // //   if (params.search) query.set("search", params.search);
// // //   if (params.status && params.status !== "all") {
// // //     query.set("status", params.status);
// // //   }
// // //   if (params.category && params.category !== "all") {
// // //     query.set("category", params.category);
// // //   }

// // //   return apiRequest<EquipmentResponse>(
// // //     `/api/admin/equipment?${query.toString()}`
// // //   );
// // // }

// // // // GET SINGLE EQUIPMENT
// // // export async function getAdminEquipmentById(id: string) {
// // //   return apiRequest<{ success: boolean; data: Equipment }>(
// // //     `/api/admin/equipment/${id}`
// // //   );
// // // }

// // // // APPROVE OR REJECT
// // // export async function updateAdminEquipmentStatus(
// // //   id: string,
// // //   status: EquipmentStatus
// // // ) {
// // //   return apiRequest<{ success: boolean; message: string; data: Equipment }>(
// // //     `/api/admin/equipment/${id}/status`,
// // //     {
// // //       method: "PATCH",
// // //       body: JSON.stringify({ status }),
// // //     }
// // //   );
// // // }

// // // // UPDATE EQUIPMENT
// // // export async function updateAdminEquipment(
// // //   id: string,
// // //   data: Partial<Equipment>
// // // ) {
// // //   return apiRequest<{ success: boolean; message: string; data: Equipment }>(
// // //     `/api/admin/equipment/${id}`,
// // //     {
// // //       method: "PUT",
// // //       body: JSON.stringify(data),
// // //     }
// // //   );
// // // }

// // // // DELETE EQUIPMENT
// // // export async function deleteAdminEquipment(id: string) {
// // //   return apiRequest<{ success: boolean; message: string }>(
// // //     `/api/admin/equipment/${id}`,
// // //     {
// // //       method: "DELETE",
// // //     }
// // //   );
// // // }



// // import { apiFetch } from "@/lib/api/apiFetch";

// // export type EquipmentStatus = "pending" | "approved" | "rejected";

// // export interface Equipment {
// //   _id: string;
// //   name: string;
// //   description?: string;
// //   category: string;
// //   location: string;
// //   rentalPrice: number;
// //   rentalType: string;
// //   availableQuantity: number;
// //   condition: string;
// //   brand?: string;
// //   model?: string;
// //   image?: string;
// //   rentalTerms?: string;
// //   status: EquipmentStatus;
// //   ownerId: string;
// //   ownerName?: string;
// //   ownerEmail?: string;
// //   createdAt?: string;
// //   updatedAt?: string;
// // }

// // export interface EquipmentStats {
// //   total: number;
// //   pending: number;
// //   approved: number;
// //   rejected: number;
// // }

// // export interface EquipmentResponse {
// //   success: boolean;
// //   data: Equipment[];
// //   pagination: {
// //     page: number;
// //     limit: number;
// //     total: number;
// //     totalPages: number;
// //   };
// //   stats: EquipmentStats;
// // }

// // // GET ALL EQUIPMENT
// // export async function getAdminEquipment(params: {
// //   page?: number;
// //   limit?: number;
// //   search?: string;
// //   status?: string;
// //   category?: string;
// // }): Promise<EquipmentResponse> {
// //   const query = new URLSearchParams();

// //   query.set("page", String(params.page ?? 1));
// //   query.set("limit", String(params.limit ?? 10));

// //   if (params.search) query.set("search", params.search);

// //   if (params.status && params.status !== "all") {
// //     query.set("status", params.status);
// //   }

// //   if (params.category && params.category !== "all") {
// //     query.set("category", params.category);
// //   }

// //   return apiFetch<EquipmentResponse>(
// //     `/api/admin/equipment?${query.toString()}`,
// //     {
// //       method: "GET",
// //       cache: "no-store",
// //     }
// //   );
// // }

// // // GET SINGLE EQUIPMENT
// // export async function getAdminEquipmentById(
// //   id: string
// // ): Promise<{ success: boolean; data: Equipment }> {
// //   return apiFetch<{ success: boolean; data: Equipment }>(
// //     `/api/admin/equipment/${id}`,
// //     {
// //       method: "GET",
// //       cache: "no-store",
// //     }
// //   );
// // }

// // // APPROVE OR REJECT
// // export async function updateAdminEquipmentStatus(
// //   id: string,
// //   status: EquipmentStatus
// // ) {
// //   return apiFetch<{ success: boolean }>(
// //     `/api/admin/equipment/${id}/status`,
// //     {
// //       method: "PATCH",
// //       body: JSON.stringify({ status }),
// //     }
// //   );
// // }

// // // UPDATE EQUIPMENT
// // export async function updateAdminEquipment(
// //   id: string,
// //   data: Partial<Equipment>
// // ) {
// //   return apiFetch<{ success: boolean; data: Equipment }>(
// //     `/api/admin/equipment/${id}`,
// //     {
// //       method: "PUT",
// //       body: JSON.stringify(data),
// //     }
// //   );
// // }

// // // DELETE EQUIPMENT
// // export async function deleteAdminEquipment(
// //   id: string
// // ): Promise<{ success: boolean }> {
// //   return apiFetch<{ success: boolean }>(
// //     `/api/admin/equipment/${id}`,
// //     {
// //       method: "DELETE",
// //     }
// //   );
// // }


// import { apiFetch } from "@/lib/api/apiFetch";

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
//   message?: string;
//   data: Equipment[];
//   pagination: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//   };
//   stats: EquipmentStats;
// }

// const EMPTY_STATS: EquipmentStats = {
//   total: 0,
//   pending: 0,
//   approved: 0,
//   rejected: 0,
// };

// const EMPTY_PAGINATION = {
//   page: 1,
//   limit: 10,
//   total: 0,
//   totalPages: 1,
// };

// function normalizeEquipmentResponse(
//   response: unknown
// ): EquipmentResponse {
//   const result =
//     response && typeof response === "object"
//       ? (response as Record<string, any>)
//       : {};

//   // Support both { data: [], stats: {} } and
//   // { data: { data: [], stats: {} } } response structures.
//   const payload =
//     result.data && !Array.isArray(result.data) &&
//     typeof result.data === "object"
//       ? result.data
//       : result;

//   const stats = payload.stats ?? result.stats ?? {};
//   const pagination =
//     payload.pagination ?? result.pagination ?? {};

//   const equipment = Array.isArray(payload.data)
//     ? payload.data
//     : Array.isArray(result.data)
//       ? result.data
//       : [];

//   return {
//     success: result.success !== false,
//     message: result.message,
//     data: equipment,
//     stats: {
//       total: Number(stats.total ?? 0),
//       pending: Number(stats.pending ?? 0),
//       approved: Number(stats.approved ?? 0),
//       rejected: Number(stats.rejected ?? 0),
//     },
//     pagination: {
//       page: Number(pagination.page ?? 1),
//       limit: Number(pagination.limit ?? 10),
//       total: Number(
//         pagination.total ?? stats.total ?? equipment.length
//       ),
//       totalPages: Math.max(
//         1,
//         Number(
//           pagination.totalPages ??
//           Math.ceil(
//             Number(pagination.total ?? equipment.length) /
//               Number(pagination.limit ?? 10)
//           )
//         )
//       ),
//     },
//   };
// }

// // GET ALL EQUIPMENT
// export async function getAdminEquipment(params: {
//   page?: number;
//   limit?: number;
//   search?: string;
//   status?: string;
//   category?: string;
// }): Promise<EquipmentResponse> {
//   const query = new URLSearchParams();

//   query.set("page", String(params.page ?? 1));
//   query.set("limit", String(params.limit ?? 10));

//   if (params.search) {
//     query.set("search", params.search);
//   }

//   if (params.status && params.status !== "all") {
//     query.set("status", params.status);
//   }

//   if (params.category && params.category !== "all") {
//     query.set("category", params.category);
//   }

//   const response = await apiFetch<unknown>(
//     `/api/admin/equipment?${query.toString()}`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

//   const normalized = normalizeEquipmentResponse(response);

//   if (!normalized.success) {
//     throw new Error(
//       normalized.message || "Unable to load equipment."
//     );
//   }

//   return normalized;
// }

// // GET SINGLE EQUIPMENT
// export async function getAdminEquipmentById(
//   id: string
// ): Promise<{ success: boolean; data: Equipment }> {
//   return apiFetch(`/api/admin/equipment/${id}`, {
//     method: "GET",
//     cache: "no-store",
//   });
// }

// // APPROVE OR REJECT
// export async function updateAdminEquipmentStatus(
//   id: string,
//   status: EquipmentStatus
// ) {
//   return apiFetch<{ success: boolean; message?: string; data?: Equipment }>(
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
//   return apiFetch<{ success: boolean; message?: string; data?: Equipment }>(
//     `/api/admin/equipment/${id}`,
//     {
//       method: "PUT",
//       body: JSON.stringify(data),
//     }
//   );
// }

// // DELETE EQUIPMENT
// export async function deleteAdminEquipment(
//   id: string
// ): Promise<{ success: boolean; message?: string }> {
//   return apiFetch(`/api/admin/equipment/${id}`, {
//     method: "DELETE",
//   });
// }




import { apiFetch } from "@/lib/api/apiFetch";

// ------------------------------------------
// Types
// ------------------------------------------

export type EquipmentStatus = "pending" | "approved" | "rejected";

export interface Equipment {
  _id: string;
  name: string;
  description?: string;
  category: string;
  location: string;

  price: number;
  rentalType: string;
  quantity: number;

  condition: string;
  brand?: string;
  model?: string;
  image?: string;
  additionalImages?: string[];
  terms?: string;

  status: EquipmentStatus;
  ownerId: string;
  ownerName?: string;
  ownerEmail?: string;

  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface EquipmentStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface EquipmentPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EquipmentResponse {
  success: boolean;
  message?: string;
  equipment: Equipment[];
  pagination: EquipmentPagination;
  stats: EquipmentStats;
}

export interface AdminEquipmentQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: EquipmentStatus | "all";
}

export interface UpdateEquipmentData {
  name: string;
  description?: string;
  category: string;
  location: string;
  price: number;
  rentalType: string;
  quantity: number;
  condition: string;
  image?: string;
  additionalImages?: string[];
  brand?: string;
  model?: string;
  terms?: string;
  status?: EquipmentStatus;
  featured?: boolean;
}

// ------------------------------------------
// Constants
// ------------------------------------------

export const EMPTY_STATS: EquipmentStats = {
  total: 0,
  pending: 0,
  approved: 0,
  rejected: 0,
};

// ------------------------------------------
// Type Guards and Helpers
// ------------------------------------------

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function toNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : fallback;
}

function toString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function isEquipmentStatus(
  value: unknown
): value is EquipmentStatus {
  return (
    value === "pending" ||
    value === "approved" ||
    value === "rejected"
  );
}

function isEquipment(value: unknown): value is Equipment {
  if (!isRecord(value)) return false;

  return (
    typeof value._id === "string" &&
    typeof value.name === "string" &&
    typeof value.category === "string" &&
    typeof value.location === "string" &&
    typeof value.price === "number" &&
    typeof value.rentalType === "string" &&
    typeof value.quantity === "number" &&
    typeof value.condition === "string" &&
    typeof value.ownerId === "string" &&
    isEquipmentStatus(value.status)
  );
}

function getEquipmentArray(value: unknown): Equipment[] {
  if (!Array.isArray(value)) return [];

  return value.filter(isEquipment);
}

function getErrorMessage(
  error: unknown,
  fallback: string
): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

// ------------------------------------------
// Normalize API Response
// ------------------------------------------

function normalizeEquipmentResponse(
  response: unknown
): EquipmentResponse {
  if (!isRecord(response)) {
    throw new Error("Invalid equipment response from server.");
  }

  const pagination = isRecord(response.pagination)
    ? response.pagination
    : {};

  const stats = isRecord(response.stats)
    ? response.stats
    : {};

  // Backend returns "equipment".
  // "data" is also supported for compatibility.
  const rawEquipment = Array.isArray(response.equipment)
    ? response.equipment
    : response.data;

  const equipment = getEquipmentArray(rawEquipment);

  const total = toNumber(
    pagination.total ?? response.total,
    equipment.length
  );

  const limit = toNumber(
    pagination.limit ?? response.limit,
    10
  );

  const page = toNumber(
    pagination.page ?? response.page,
    1
  );

  const calculatedTotalPages =
    limit > 0 ? Math.ceil(total / limit) : 1;

  return {
    success: response.success === true,
    message: toString(response.message),

    equipment,

    pagination: {
      page,
      limit,
      total,
      totalPages: toNumber(
        pagination.totalPages ?? response.totalPages,
        Math.max(1, calculatedTotalPages)
      ),
    },

    stats: {
      total: toNumber(stats.total, 0),
      pending: toNumber(stats.pending, 0),
      approved: toNumber(stats.approved, 0),
      rejected: toNumber(stats.rejected, 0),
    },
  };
}

// ------------------------------------------
// GET: All Admin Equipment
// GET /api/admin/equipment
// ------------------------------------------

export async function getAdminEquipment(
  params: AdminEquipmentQuery = {}
): Promise<EquipmentResponse> {
  try {
    const query = new URLSearchParams();

    query.set("page", String(params.page ?? 1));
    query.set("limit", String(params.limit ?? 10));

    if (params.search?.trim()) {
      query.set("search", params.search.trim());
    }

    if (params.status && params.status !== "all") {
      query.set("status", params.status);
    }

    const response = await apiFetch<unknown>(
      `/api/admin/equipment?${query.toString()}`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    const normalized = normalizeEquipmentResponse(response);

    if (!normalized.success) {
      throw new Error(
        normalized.message || "Unable to load equipment."
      );
    }

    return normalized;
  } catch (error) {
    throw new Error(
      getErrorMessage(
        error,
        "Unable to load admin equipment."
      )
    );
  }
}

// ------------------------------------------
// GET: Single Equipment
// GET /api/admin/equipment/:id
// ------------------------------------------

export async function getAdminEquipmentById(
  id: string
): Promise<Equipment> {
  try {
    if (!id) {
      throw new Error("Equipment ID is required.");
    }

    const response = await apiFetch<unknown>(
      `/api/admin/equipment/${id}`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    if (!isRecord(response)) {
      throw new Error("Invalid equipment response.");
    }

    if (response.success !== true) {
      throw new Error(
        toString(response.message) ||
          "Unable to load equipment."
      );
    }

    const equipment = response.equipment;

    if (!isEquipment(equipment)) {
      throw new Error("Invalid equipment data.");
    }

    return equipment;
  } catch (error) {
    throw new Error(
      getErrorMessage(
        error,
        "Unable to load equipment details."
      )
    );
  }
}

// ------------------------------------------
// PATCH: Update Equipment Status
// PATCH /api/admin/equipment/:id/status
// ------------------------------------------

export async function updateAdminEquipmentStatus(
  id: string,
  status: EquipmentStatus
): Promise<void> {
  try {
    if (!id) {
      throw new Error("Equipment ID is required.");
    }

    const response = await apiFetch<unknown>(
      `/api/admin/equipment/${id}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    if (!isRecord(response) || response.success !== true) {
      throw new Error(
        (isRecord(response) && toString(response.message)) ||
          "Unable to update equipment status."
      );
    }
  } catch (error) {
    throw new Error(
      getErrorMessage(
        error,
        "Unable to update equipment status."
      )
    );
  }
}

// ------------------------------------------
// PUT: Update Equipment
// PUT /api/admin/equipment/:id
// ------------------------------------------

export async function updateAdminEquipment(
  id: string,
  data: Partial<UpdateEquipmentData>
): Promise<void> {
  try {
    if (!id) {
      throw new Error("Equipment ID is required.");
    }

    const response = await apiFetch<unknown>(
      `/api/admin/equipment/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!isRecord(response) || response.success !== true) {
      throw new Error(
        (isRecord(response) && toString(response.message)) ||
          "Unable to update equipment."
      );
    }
  } catch (error) {
    throw new Error(
      getErrorMessage(
        error,
        "Unable to update equipment."
      )
    );
  }
}

// ------------------------------------------
// DELETE: Delete Equipment
// DELETE /api/admin/equipment/:id
// ------------------------------------------

export async function deleteAdminEquipment(
  id: string
): Promise<void> {
  try {
    if (!id) {
      throw new Error("Equipment ID is required.");
    }

    const response = await apiFetch<unknown>(
      `/api/admin/equipment/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!isRecord(response) || response.success !== true) {
      throw new Error(
        (isRecord(response) && toString(response.message)) ||
          "Unable to delete equipment."
      );
    }
  } catch (error) {
    throw new Error(
      getErrorMessage(
        error,
        "Unable to delete equipment."
      )
    );
  }
}
