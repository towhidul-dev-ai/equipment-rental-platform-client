// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export interface CustomerRental {
//   _id: string;
//   equipmentName: string;
//   equipmentImage: string;
//   startDate: string | null;
//   endDate: string | null;
//   bookingDate: string | null;
//   totalAmount: number | string;
//   paymentStatus: string;
//   bookingStatus: string;
// }

// interface CustomerRentalsResponse {
//   success: boolean;
//   count: number;
//   data: CustomerRental[];
//   message?: string;
// }

// export async function getCustomerRentals(
//   customerId: string
// ): Promise<CustomerRentalsResponse> {
//   if (!customerId) {
//     throw new Error("Customer ID is missing.");
//   }

//   const response = await fetch(
//     `${API_URL}/api/customer/rentals/${encodeURIComponent(customerId)}`,
//     {
//       method: "GET",
//       cache: "no-store",
//       credentials: "include",
//     }
//   );

//   const result = await response.json();

//   if (!response.ok || !result.success) {
//     throw new Error(result.message || "Failed to load your rentals.");
//   }

//   return result;
// }


import { apiFetch } from "./apiFetch";

export interface CustomerRental {
  _id: string;
  equipmentName: string;
  equipmentImage: string;
  startDate: string | null;
  endDate: string | null;
  bookingDate: string | null;
  totalAmount: number | string;
  paymentStatus: string;
  bookingStatus: string;
}

interface CustomerRentalsResponse {
  success: boolean;
  count: number;
  data: CustomerRental[];
  message?: string;
}

export async function getCustomerRentals(): Promise<CustomerRentalsResponse> {
  const result = await apiFetch("/api/customer/rentals", {
    method: "GET",
    cache: "no-store",
  });

  return result;
}
