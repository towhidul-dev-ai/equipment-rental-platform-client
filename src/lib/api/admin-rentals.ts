
import { apiFetch } from "@/lib/api/apiFetch";

// ==========================================
// TYPES
// ==========================================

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

  quantity: number;
  unitPrice: number;
  bookingAmount: number;
  currency: string;

  paymentMethod: string;
  paymentStatus: PaymentStatus;
  bookingStatus: RentalStatus;

  contactNumber: string;
  deliveryAddress: string;
  additionalNotes: string;

  stripeSessionId: string;

  bookingDate: string | null;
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

export interface RentalPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface RentalResponse {
  success: boolean;
  message?: string;
  data: AdminRental[];
  stats: RentalStats;
  pagination: RentalPagination;
}

type UnknownRecord = Record<string, unknown>;

// ==========================================
// DEFAULT VALUES
// ==========================================

const emptyStats: RentalStats = {
  total: 0,
  pending: 0,
  confirmed: 0,
  active: 0,
  completed: 0,
  cancelled: 0,
  totalRevenue: 0,
};

const validPaymentStatuses: PaymentStatus[] = [
  "unpaid",
  "pending",
  "paid",
  "failed",
  "refunded",
];

const validRentalStatuses: RentalStatus[] = [
  "pending",
  "confirmed",
  "active",
  "completed",
  "cancelled",
  "rejected",
];

// ==========================================
// HELPERS
// ==========================================

function isRecord(value: unknown): value is UnknownRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function toNumber(value: unknown, fallback = 0): number {
  const number = Number(value);

  return Number.isFinite(number) ? number : fallback;
}

function toStringValue(
  value: unknown,
  fallback = ""
): string {
  return typeof value === "string" ? value : fallback;
}

function toNullableString(value: unknown): string | null {
  if (typeof value === "string") return value;

  if (value instanceof Date) return value.toISOString();

  return null;
}

function getNestedRecord(value: unknown): UnknownRecord {
  return isRecord(value) ? value : {};
}

function normalizePaymentStatus(value: unknown): PaymentStatus {
  if (
    typeof value === "string" &&
    validPaymentStatuses.includes(value as PaymentStatus)
  ) {
    return value as PaymentStatus;
  }

  return "unpaid";
}

function normalizeBookingStatus(value: unknown): RentalStatus {
  if (
    typeof value === "string" &&
    validRentalStatuses.includes(value as RentalStatus)
  ) {
    return value as RentalStatus;
  }

  return "pending";
}

// ==========================================
// NORMALIZE RENTAL
// ==========================================

function normalizeRental(value: unknown): AdminRental {
  const rental = getNestedRecord(value);

  const customer = getNestedRecord(rental.customer);
  const owner = getNestedRecord(rental.owner);
  const equipment = getNestedRecord(rental.equipment);

  return {
    _id: toStringValue(rental._id),

    bookingId: toStringValue(
      rental.bookingId,
      toStringValue(rental._id)
    ),

    customer: {
      id: toStringValue(customer.id),
      name: toStringValue(customer.name, "Unknown customer"),
      email: toStringValue(customer.email),
      phone: toStringValue(customer.phone),
    },

    owner: {
      id: toStringValue(owner.id),
      name: toStringValue(owner.name, "Unknown owner"),
      email: toStringValue(owner.email),
      phone: toStringValue(owner.phone),
      address: toStringValue(owner.address),
    },

    equipment: {
      id: toStringValue(equipment.id),
      name: toStringValue(
        equipment.name,
        "Unknown equipment"
      ),
      image: toStringValue(equipment.image),
      category: toStringValue(equipment.category),
    },

    startDate: toNullableString(rental.startDate),
    endDate: toNullableString(rental.endDate),

    duration: toStringValue(rental.duration),

    quantity: toNumber(rental.quantity, 1),

    unitPrice: toNumber(rental.unitPrice),

    bookingAmount: toNumber(
      rental.bookingAmount,
      toNumber(rental.totalAmount)
    ),

    currency: toStringValue(rental.currency, "usd"),

    paymentMethod: toStringValue(
      rental.paymentMethod,
      "Stripe"
    ),

    paymentStatus: normalizePaymentStatus(
      rental.paymentStatus
    ),

    bookingStatus: normalizeBookingStatus(
      rental.bookingStatus
    ),

    contactNumber: toStringValue(rental.contactNumber),

    deliveryAddress: toStringValue(
      rental.deliveryAddress
    ),

    additionalNotes: toStringValue(
      rental.additionalNotes
    ),

    stripeSessionId: toStringValue(
      rental.stripeSessionId ||
      rental.stripeCheckoutSessionId
    ),

    bookingDate: toNullableString(rental.bookingDate),

    createdAt: toNullableString(rental.createdAt),

    updatedAt: toNullableString(rental.updatedAt),

    raw: isRecord(rental.raw) ? rental.raw : undefined,
  };
}

// ==========================================
// NORMALIZE API RESPONSE
// ==========================================

function normalizeRentalResponse(
  response: unknown
): RentalResponse {
  if (!isRecord(response)) {
    throw new Error("Invalid rental API response.");
  }

  if (response.success === false) {
    throw new Error(
      toStringValue(
        response.message,
        "Unable to load rental bookings."
      )
    );
  }

  const nestedData = isRecord(response.data)
    ? response.data
    : null;

  const source = nestedData ?? response;

  const rentals = Array.isArray(response.data)
    ? response.data
    : Array.isArray(source.data)
      ? source.data
      : Array.isArray(source.rentals)
        ? source.rentals
        : Array.isArray(response.rentals)
          ? response.rentals
          : [];

  const rawStats = isRecord(source.stats)
    ? source.stats
    : isRecord(response.stats)
      ? response.stats
      : {};

  const rawPagination = isRecord(source.pagination)
    ? source.pagination
    : isRecord(response.pagination)
      ? response.pagination
      : {};

  const data = rentals.map(normalizeRental);

  const total = toNumber(
    rawPagination.total,
    toNumber(rawStats.total, data.length)
  );

  const page = Math.max(1, toNumber(rawPagination.page, 1));

  const limit = Math.max(1, toNumber(rawPagination.limit, 10));

  const totalPages = Math.max(
    1,
    toNumber(
      rawPagination.totalPages,
      Math.ceil(total / limit)
    )
  );

  const stats: RentalStats = {
    total: toNumber(rawStats.total, total),
    pending: toNumber(rawStats.pending),
    confirmed: toNumber(rawStats.confirmed),
    active: toNumber(rawStats.active),
    completed: toNumber(rawStats.completed),
    cancelled: toNumber(rawStats.cancelled),
    totalRevenue: toNumber(rawStats.totalRevenue),
  };

  return {
    success: true,

    message: toStringValue(response.message) || undefined,

    data,

    stats: {
      ...emptyStats,
      ...stats,
    },

    pagination: {
      page,
      limit,
      total,
      totalPages,

      hasNextPage:
        typeof rawPagination.hasNextPage === "boolean"
          ? rawPagination.hasNextPage
          : page < totalPages,

      hasPreviousPage:
        typeof rawPagination.hasPreviousPage === "boolean"
          ? rawPagination.hasPreviousPage
          : page > 1,
    },
  };
}

// ==========================================
// GET ALL RENTALS
// ==========================================

export async function getAdminRentals(params: {
  page?: number;
  limit?: number;
  search?: string;
  bookingStatus?: string;
  paymentStatus?: string;
}): Promise<RentalResponse> {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== "" &&
      value !== "all"
    ) {
      query.set(key, String(value));
    }
  });

  const response = await apiFetch<unknown>(
    `/api/admin/rentals?${query.toString()}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  return normalizeRentalResponse(response);
}

// ==========================================
// UPDATE BOOKING STATUS ONLY
// ==========================================

export async function updateAdminRentalStatus(
  id: string,
  data: {
    bookingStatus: RentalStatus;
  }
): Promise<{
  success: boolean;
  message: string;
}> {
  if (!id) {
    throw new Error("Rental ID is required.");
  }

  if (!validRentalStatuses.includes(data.bookingStatus)) {
    throw new Error("Invalid booking status.");
  }

  return apiFetch<{
    success: boolean;
    message: string;
  }>(
    `/api/admin/rentals/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bookingStatus: data.bookingStatus,
      }),
    }
  );
}

// ==========================================
// DELETE RENTAL
// ==========================================

export async function deleteAdminRental(
  id: string
): Promise<{
  success: boolean;
  message: string;
}> {
  if (!id) {
    throw new Error("Rental ID is required.");
  }

  return apiFetch<{
    success: boolean;
    message: string;
  }>(
    `/api/admin/rentals/${id}`,
    {
      method: "DELETE",
    }
  );
}
