// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// export type RentalStatus =
//   | "pending"
//   | "confirmed"
//   | "active"
//   | "completed"
//   | "cancelled"
//   | "rejected";

// export type PaymentStatus =
//   | "unpaid"
//   | "pending"
//   | "paid"
//   | "failed"
//   | "refunded";

// export interface AdminRental {
//   _id: string;
//   bookingId: string;
//   customer: {
//     id: string;
//     name: string;
//     email: string;
//     phone: string;
//   };
//   owner: {
//     id: string;
//     name: string;
//     email: string;
//     phone: string;
//     address: string;
//   };
//   equipment: {
//     id: string;
//     name: string;
//     image: string;
//     category: string;
//   };
//   startDate: string | null;
//   endDate: string | null;
//   duration: string;
//   bookingAmount: number;
//   paymentStatus: PaymentStatus;
//   bookingStatus: RentalStatus;
//   createdAt: string | null;
//   updatedAt: string | null;
//   raw?: Record<string, unknown>;
// }

// export interface RentalStats {
//   total: number;
//   pending: number;
//   confirmed: number;
//   active: number;
//   completed: number;
//   cancelled: number;
//   totalRevenue: number;
// }

// interface RentalResponse {
//   success: boolean;
//   message?: string;
//   data: AdminRental[];
//   stats: RentalStats;
//   pagination: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//     hasNextPage: boolean;
//     hasPreviousPage: boolean;
//   };
// }

// async function request<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   if (!API_URL) {
//     throw new Error("NEXT_PUBLIC_API_URL is not configured.");
//   }

//   const response = await fetch(`${API_URL}/api/admin/rentals${endpoint}`, {
//     ...options,
//     credentials: "include",
//     headers: {
//       "Content-Type": "application/json",
//       ...options.headers,
//     },
//     cache: "no-store",
//   });

//   const result = await response.json().catch(() => null);

//   if (!response.ok || !result?.success) {
//     throw new Error(result?.message || "Something went wrong.");
//   }

//   return result as T;
// }

// export async function getAdminRentals(params: {
//   page?: number;
//   limit?: number;
//   search?: string;
//   bookingStatus?: string;
//   paymentStatus?: string;
// }): Promise<RentalResponse> {
//   const query = new URLSearchParams();

//   Object.entries(params).forEach(([key, value]) => {
//     if (value !== undefined && value !== "") {
//       query.set(key, String(value));
//     }
//   });

//   return request<RentalResponse>(`?${query.toString()}`);
// }

// export async function updateAdminRentalStatus(
//   id: string,
//   data: {
//     bookingStatus?: RentalStatus;
//     paymentStatus?: PaymentStatus;
//   }
// ) {
//   return request<{ success: boolean; message: string }>(`/${id}/status`, {
//     method: "PATCH",
//     body: JSON.stringify(data),
//   });
// }

// export async function deleteAdminRental(id: string) {
//   return request<{ success: boolean; message: string }>(`/${id}`, {
//     method: "DELETE",
//   });
// }



import { apiFetch } from "@/lib/api/apiFetch";

export type RentalStatus =
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled"
  | "rejected";

export type PaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface AdminRental {
  _id: string;
  bookingId: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  owner: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  equipment: {
    id: string;
    name: string;
    image: string;
    category: string;
  };
  startDate: string | null;
  endDate: string | null;
  duration: string;
  bookingAmount: number;
  paymentStatus: PaymentStatus;
  bookingStatus: RentalStatus;
  createdAt: string | null;
  updatedAt: string | null;
  raw?: Record<string, unknown>;
}

export interface RentalStats {
  total: number;
  pending: number;
  confirmed: number;
  active: number;
  completed: number;
  cancelled: number;
  totalRevenue: number;
}

interface RentalResponse {
  success: boolean;
  message?: string;
  data: AdminRental[];
  stats: RentalStats;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

// GET ALL RENTALS
export async function getAdminRentals(params: {
  page?: number;
  limit?: number;
  search?: string;
  bookingStatus?: string;
  paymentStatus?: string;
}): Promise<RentalResponse> {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, String(value));
    }
  });

  return apiFetch(
    `/api/admin/rentals?${query.toString()}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );
}

// UPDATE RENTAL STATUS
export async function updateAdminRentalStatus(
  id: string,
  data: {
    bookingStatus?: RentalStatus;
    paymentStatus?: PaymentStatus;
  }
) {
  return apiFetch(`/api/admin/rentals/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// DELETE RENTAL
export async function deleteAdminRental(id: string) {
  return apiFetch(`/api/admin/rentals/${id}`, {
    method: "DELETE",
  });
}
