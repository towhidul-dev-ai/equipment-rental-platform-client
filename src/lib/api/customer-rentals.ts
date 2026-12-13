
import { apiFetch } from "./apiFetch";

// ==========================================
// CUSTOMER RENTAL TYPE
// ==========================================

export interface CustomerRental {
  _id: string;

  equipmentName?: string;
  equipmentImage?: string;

  startDate: string | null;
  endDate: string | null;

  bookingDate?: string | null;
  createdAt?: string | null;
  created_at?: string | null;
  updatedAt?: string | null;

  totalAmount: number | string;
  currency?: string;

  paymentStatus: string;
  bookingStatus: string;
}

// ==========================================
// API RESPONSE TYPE
// ==========================================

export interface CustomerRentalsResponse {
  success: boolean;
  count: number;
  data: CustomerRental[];
  message?: string;
}

// ==========================================
// GET CUSTOMER RENTALS
// ==========================================

export async function getCustomerRentals(): Promise<CustomerRentalsResponse> {
  const result = await apiFetch<CustomerRentalsResponse>(
    "/api/customer/rentals",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!result || !result.success) {
    throw new Error(
      result?.message || "Failed to load your rentals."
    );
  }

  return {
    ...result,
    data: Array.isArray(result.data) ? result.data : [],
  };
}
