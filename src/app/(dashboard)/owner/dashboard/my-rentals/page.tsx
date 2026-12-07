

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CreditCard,
  Package,
  RefreshCw,
  Search,
  ShoppingBag,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api/apiFetch";

type Rental = {
  _id?: string;
  id?: string;
  bookingId?: string;

  customer?: {
    name?: string;
    email?: string;
    phone?: string;
    image?: string;
    profileImage?: string;
  };
  customerInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    image?: string;
  };
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerImage?: string;

  equipment?: {
    _id?: string;
    name?: string;
    category?: string;
    image?: string;
    price?: number;
  };
  equipmentInfo?: {
    name?: string;
    category?: string;
    image?: string;
  };
  equipmentName?: string;
  equipmentCategory?: string;
  equipmentImage?: string;

  startDate?: string;
  endDate?: string;
  rentalStartDate?: string;
  rentalEndDate?: string;
  rentalDuration?: number;
  rentalDays?: number;

  quantity?: number;
  requiredQuantity?: number;

  totalAmount?: number;
  bookingAmount?: number;
  totalPrice?: number;
  amount?: number;

  paymentStatus?: string;
  bookingStatus?: string;
  status?: string;

  createdAt?: string;
};

type ApiResponse = {
  success?: boolean;
  message?: string;
  data?: Rental[];
};

const bookingStatuses = [
  "All",
  "Pending",
  "Confirmed",
  "Active",
  "Completed",
  "Cancelled",
  "Rejected",
];

const paymentStatuses = [
  "All",
  "Paid",
  "Pending",
  "Failed",
  "Refunded",
];

const PAGE_SIZE = 10;

function getValue(...values: unknown[]): string {
  const value = values.find(
    (item) => item !== undefined && item !== null && item !== ""
  );

  return value === undefined ? "" : String(value);
}

function getNumber(...values: unknown[]): number {
  const value = values.find(
    (item) => item !== undefined && item !== null && item !== ""
  );

  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value?: string) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not specified";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function calculateDays(start?: string, end?: string) {
  if (!start || !end) return 0;

  const startDate = new Date(start);
  const endDate = new Date(end);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime())
  ) {
    return 0;
  }

  const difference = endDate.getTime() - startDate.getTime();

  return Math.max(
    1,
    Math.ceil(difference / (1000 * 60 * 60 * 24))
  );
}

function normalizeStatus(value?: string) {
  return (value || "pending").toLowerCase().trim();
}

function getBookingStatus(rental: Rental) {
  return normalizeStatus(
    getValue(rental.bookingStatus, rental.status)
  );
}

function getPaymentStatus(rental: Rental) {
  return normalizeStatus(rental.paymentStatus);
}

function getCustomerName(rental: Rental) {
  return (
    getValue(
      rental.customer?.name,
      rental.customerInfo?.name,
      rental.customerName
    ) || "Unknown Customer"
  );
}

function getCustomerEmail(rental: Rental) {
  return getValue(
    rental.customer?.email,
    rental.customerInfo?.email,
    rental.customerEmail
  );
}

function getCustomerPhone(rental: Rental) {
  return getValue(
    rental.customer?.phone,
    rental.customerInfo?.phone,
    rental.customerPhone
  );
}

function getCustomerImage(rental: Rental) {
  return getValue(
    rental.customer?.image,
    rental.customer?.profileImage,
    rental.customerInfo?.image,
    rental.customerImage
  );
}

function getEquipmentName(rental: Rental) {
  return (
    getValue(
      rental.equipment?.name,
      rental.equipmentInfo?.name,
      rental.equipmentName
    ) || "Unknown Equipment"
  );
}

function getEquipmentCategory(rental: Rental) {
  return (
    getValue(
      rental.equipment?.category,
      rental.equipmentInfo?.category,
      rental.equipmentCategory
    ) || "Uncategorized"
  );
}

function getEquipmentImage(rental: Rental) {
  return getValue(
    rental.equipment?.image,
    rental.equipmentInfo?.image,
    rental.equipmentImage
  );
}

function getRentalAmount(rental: Rental) {
  return getNumber(
    rental.bookingAmount,
    rental.totalAmount,
    rental.totalPrice,
    rental.amount
  );
}

function getRentalQuantity(rental: Rental) {
  return getNumber(rental.requiredQuantity, rental.quantity) || 1;
}

function getRentalStart(rental: Rental) {
  return getValue(rental.startDate, rental.rentalStartDate);
}

function getRentalEnd(rental: Rental) {
  return getValue(rental.endDate, rental.rentalEndDate);
}

function StatusBadge({
  status,
  type,
}: {
  status: string;
  type: "booking" | "payment";
}) {
  const normalized = normalizeStatus(status);

  const styles: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
    active: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    cancelled: "bg-gray-100 text-gray-600 ring-gray-200",
    rejected: "bg-rose-50 text-rose-700 ring-rose-200",
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    failed: "bg-rose-50 text-rose-700 ring-rose-200",
    refunded: "bg-purple-50 text-purple-700 ring-purple-200",
  };

  const label =
    normalized.charAt(0).toUpperCase() + normalized.slice(1);

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[normalized] ||
        "bg-gray-100 text-gray-600 ring-gray-200"
      }`}
    >
      {label || (type === "payment" ? "Unknown" : "Pending")}
    </span>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  iconStyle,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  iconStyle: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
            {value}
          </h3>
          <p className="mt-2 text-xs text-gray-500">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconStyle}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function MyRentalsPage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const ownerId = session?.user?.id;

  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [bookingFilter, setBookingFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch rentals using the authenticated owner's JWT.
  const fetchRentals = useCallback(async () => {
    if (!ownerId) return;

    try {
      setLoading(true);
      setError("");

      // Correct endpoint: no ownerId in the URL.
      // apiFetch automatically attaches the Bearer JWT.
      const result: ApiResponse = await apiFetch("/owner/rentals", {
        method: "GET",
        cache: "no-store",
      });

      if (result.success === false) {
        throw new Error(
          result.message || "Failed to load equipment rentals."
        );
      }

      setRentals(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading rentals."
      );
    } finally {
      setLoading(false);
    }
  }, [ownerId]);

  useEffect(() => {
    if (sessionLoading) return;

    if (!ownerId) {
      setLoading(false);
      setRentals([]);
      return;
    }

    fetchRentals();
  }, [ownerId, sessionLoading, fetchRentals]);

  const stats = useMemo(() => {
    const total = rentals.length;

    const pending = rentals.filter(
      (rental) => getBookingStatus(rental) === "pending"
    ).length;

    const confirmed = rentals.filter((rental) =>
      ["confirmed", "active"].includes(getBookingStatus(rental))
    ).length;

    const amount = rentals.reduce(
      (sum, rental) => sum + getRentalAmount(rental),
      0
    );

    return { total, pending, confirmed, amount };
  }, [rentals]);

  const filteredRentals = useMemo(() => {
    let result = [...rentals];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((rental) => {
        const searchable = [
          getCustomerName(rental),
          getCustomerEmail(rental),
          getCustomerPhone(rental),
          getEquipmentName(rental),
          rental._id,
          rental.id,
          rental.bookingId,
        ]
          .join(" ")
          .toLowerCase();

        return searchable.includes(query);
      });
    }

    if (bookingFilter !== "All") {
      result = result.filter(
        (rental) =>
          getBookingStatus(rental) === bookingFilter.toLowerCase()
      );
    }

    if (paymentFilter !== "All") {
      result = result.filter(
        (rental) =>
          getPaymentStatus(rental) === paymentFilter.toLowerCase()
      );
    }

    result.sort((a, b) => {
      if (sortOrder === "oldest") {
        return (
          new Date(a.createdAt || 0).getTime() -
          new Date(b.createdAt || 0).getTime()
        );
      }

      if (sortOrder === "amount-high") {
        return getRentalAmount(b) - getRentalAmount(a);
      }

      if (sortOrder === "amount-low") {
        return getRentalAmount(a) - getRentalAmount(b);
      }

      return (
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
      );
    });

    return result;
  }, [rentals, search, bookingFilter, paymentFilter, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRentals.length / PAGE_SIZE)
  );

  const paginatedRentals = filteredRentals.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, bookingFilter, paymentFilter, sortOrder]);

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            className="mx-auto animate-spin text-blue-600"
            size={30}
          />
          <p className="mt-3 text-sm text-gray-500">
            Loading your equipment rentals...
          </p>
        </div>
      </div>
    );
  }

  if (!ownerId) {
    return (
      <div className="m-6 rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
        <p className="font-semibold text-amber-800">
          Please log in to view your equipment rentals.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/70 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-7">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <ShoppingBag size={16} />
              <span>Owner Dashboard</span>
              <span>/</span>
              <span className="text-blue-600">My Equipment Rentals</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              My Equipment Rentals
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-gray-500">
              Manage customer bookings, rental schedules, quantities,
              and payments for your equipment.
            </p>
          </div>

          <button
            onClick={fetchRentals}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Bookings"
            value={stats.total}
            description="All equipment rental requests"
            icon={Package}
            iconStyle="bg-blue-50 text-blue-600"
          />

          <SummaryCard
            title="Pending Requests"
            value={stats.pending}
            description="Waiting for your review"
            icon={Clock3}
            iconStyle="bg-amber-50 text-amber-600"
          />

          <SummaryCard
            title="Confirmed Rentals"
            value={stats.confirmed}
            description="Confirmed and active bookings"
            icon={CheckCircle2}
            iconStyle="bg-emerald-50 text-emerald-600"
          />

          <SummaryCard
            title="Total Booking Amount"
            value={formatCurrency(stats.amount)}
            description="Combined booking amounts"
            icon={TrendingUp}
            iconStyle="bg-purple-50 text-purple-600"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-rose-700">
              <XCircle size={18} />
              {error}
            </div>

            <button
              onClick={fetchRentals}
              className="text-sm font-semibold text-rose-700 hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search rentals
              </label>

              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customer, equipment, email or booking ID..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-[650px]">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Booking Status
                </label>

                <select
                  value={bookingFilter}
                  onChange={(e) => setBookingFilter(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {bookingStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Payment Status
                </label>

                <select
                  value={paymentFilter}
                  onChange={(e) => setPaymentFilter(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {paymentStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Sort By
                </label>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="amount-high">Highest Amount</option>
                  <option value="amount-low">Lowest Amount</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {filteredRentals.length}
              </span>{" "}
              rental bookings
            </p>

            <button
              onClick={() => {
                setSearch("");
                setBookingFilter("All");
                setPaymentFilter("All");
                setSortOrder("newest");
              }}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Clear filters
            </button>
          </div>
        </div>

        {/* Rental table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                Rental Bookings
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Customer and payment information for your equipment
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              <CalendarDays size={14} />
              {filteredRentals.length} bookings
            </span>
          </div>

          {paginatedRentals.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                <ShoppingBag size={26} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                No rental bookings found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                {rentals.length === 0
                  ? "You don't have any equipment rental bookings yet."
                  : "Try changing your search or filters to find a booking."}
              </p>

              {rentals.length > 0 && (
                <button
                  onClick={() => {
                    setSearch("");
                    setBookingFilter("All");
                    setPaymentFilter("All");
                  }}
                  className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1250px] text-left">
                  <thead className="bg-gray-50">
                    <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-5 py-4 font-semibold">
                        Customer Information
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Equipment Information
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Rental Duration
                      </th>
                      <th className="px-5 py-4 text-center font-semibold">
                        Required Quantity
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Booking Amount
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Payment Status
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Booking Status
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {paginatedRentals.map((rental, index) => {
                      const customerImage = getCustomerImage(rental);
                      const equipmentImage = getEquipmentImage(rental);
                      const start = getRentalStart(rental);
                      const end = getRentalEnd(rental);

                      const duration =
                        getNumber(
                          rental.rentalDuration,
                          rental.rentalDays
                        ) || calculateDays(start, end);

                      const key =
                        rental._id ||
                        rental.id ||
                        rental.bookingId ||
                        `${index}`;

                      return (
                        <tr
                          key={key}
                          className="transition hover:bg-gray-50/80"
                        >
                          {/* Customer */}
                          <td className="px-5 py-4">
                            <div className="flex min-w-[210px] items-center gap-3">
                              {customerImage ? (
                                <Image
                                  src={customerImage}
                                  alt={getCustomerName(rental)}
                                  width={42}
                                  height={42}
                                  unoptimized
                                  className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                                />
                              ) : (
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                                  {getCustomerName(rental)
                                    .charAt(0)
                                    .toUpperCase()}
                                </div>
                              )}

                              <div className="min-w-0">
                                <p className="font-semibold text-gray-900">
                                  {getCustomerName(rental)}
                                </p>

                                <p className="mt-0.5 max-w-[190px] truncate text-xs text-gray-500">
                                  {getCustomerEmail(rental) ||
                                    getCustomerPhone(rental) ||
                                    "No contact information"}
                                </p>

                                {getCustomerPhone(rental) && (
                                  <p className="mt-0.5 text-xs text-gray-400">
                                    {getCustomerPhone(rental)}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* Equipment */}
                          <td className="px-5 py-4">
                            <div className="flex min-w-[210px] items-center gap-3">
                              {equipmentImage ? (
                                <Image
                                  src={equipmentImage}
                                  alt={getEquipmentName(rental)}
                                  width={52}
                                  height={52}
                                  unoptimized
                                  className="h-12 w-12 rounded-xl border border-gray-200 object-cover"
                                />
                              ) : (
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                  <Package size={21} />
                                </div>
                              )}

                              <div>
                                <p className="max-w-[170px] font-semibold text-gray-900">
                                  {getEquipmentName(rental)}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                  {getEquipmentCategory(rental)}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Duration */}
                          <td className="px-5 py-4">
                            <div className="min-w-[150px] text-sm">
                              <p className="font-medium text-gray-800">
                                {formatDate(start)}
                              </p>
                              <p className="my-1 text-xs text-gray-400">
                                to
                              </p>
                              <p className="font-medium text-gray-800">
                                {formatDate(end)}
                              </p>
                              {duration > 0 && (
                                <p className="mt-1 text-xs font-medium text-blue-600">
                                  {duration} day{duration !== 1 ? "s" : ""}
                                </p>
                              )}
                            </div>
                          </td>

                          {/* Quantity */}
                          <td className="px-5 py-4 text-center">
                            <span className="inline-flex min-w-9 items-center justify-center rounded-lg bg-gray-100 px-2.5 py-1.5 text-sm font-bold text-gray-800">
                              {getRentalQuantity(rental)}
                            </span>
                          </td>

                          {/* Amount */}
                          <td className="px-5 py-4">
                            <p className="whitespace-nowrap font-bold text-gray-900">
                              {formatCurrency(getRentalAmount(rental))}
                            </p>
                          </td>

                          {/* Payment */}
                          <td className="px-5 py-4">
                            <StatusBadge
                              status={getPaymentStatus(rental)}
                              type="payment"
                            />
                          </td>

                          {/* Booking */}
                          <td className="px-5 py-4">
                            <StatusBadge
                              status={getBookingStatus(rental)}
                              type="booking"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-500">
                  Showing{" "}
                  <span className="font-semibold text-gray-800">
                    {(currentPage - 1) * PAGE_SIZE + 1}
                  </span>
                  {" - "}
                  <span className="font-semibold text-gray-800">
                    {Math.min(
                      currentPage * PAGE_SIZE,
                      filteredRentals.length
                    )}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-800">
                    {filteredRentals.length}
                  </span>{" "}
                  bookings
                </p>

                <div className="flex items-center gap-2">
                  <button
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <span className="min-w-[90px] text-center text-sm font-medium text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Next page"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <CreditCard
            size={19}
            className="mt-0.5 shrink-0 text-blue-600"
          />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Booking and payment statuses are separate
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              A booking can be confirmed while its payment is still
              pending. Always check both statuses when managing a rental.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import Image from "next/image";
// import {
//   CalendarDays,
//   CheckCircle2,
//   ChevronLeft,
//   ChevronRight,
//   Clock3,
//   CreditCard,
//   Package,
//   RefreshCw,
//   Search,
//   ShoppingBag,
//   TrendingUp,
//   XCircle,
// } from "lucide-react";
// import { authClient } from "@/lib/auth-client";

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// type Rental = {
//   _id?: string;
//   id?: string;
//   bookingId?: string;

//   customer?: {
//     name?: string;
//     email?: string;
//     phone?: string;
//     image?: string;
//     profileImage?: string;
//   };
//   customerInfo?: {
//     name?: string;
//     email?: string;
//     phone?: string;
//     image?: string;
//   };
//   customerName?: string;
//   customerEmail?: string;
//   customerPhone?: string;
//   customerImage?: string;

//   equipment?: {
//     _id?: string;
//     name?: string;
//     category?: string;
//     image?: string;
//     price?: number;
//   };
//   equipmentInfo?: {
//     name?: string;
//     category?: string;
//     image?: string;
//   };
//   equipmentName?: string;
//   equipmentCategory?: string;
//   equipmentImage?: string;

//   startDate?: string;
//   endDate?: string;
//   rentalStartDate?: string;
//   rentalEndDate?: string;
//   rentalDuration?: number;
//   rentalDays?: number;

//   quantity?: number;
//   requiredQuantity?: number;

//   totalAmount?: number;
//   bookingAmount?: number;
//   totalPrice?: number;
//   amount?: number;

//   paymentStatus?: string;
//   bookingStatus?: string;
//   status?: string;

//   createdAt?: string;
// };

// type ApiResponse = {
//   success?: boolean;
//   message?: string;
//   data?: Rental[];
// };

// const bookingStatuses = [
//   "All",
//   "Pending",
//   "Confirmed",
//   "Active",
//   "Completed",
//   "Cancelled",
//   "Rejected",
// ];

// const paymentStatuses = [
//   "All",
//   "Paid",
//   "Pending",
//   "Failed",
//   "Refunded",
// ];

// const PAGE_SIZE = 10;

// function getValue(...values: unknown[]): string {
//   const value = values.find(
//     (item) => item !== undefined && item !== null && item !== ""
//   );

//   return value === undefined ? "" : String(value);
// }

// function getNumber(...values: unknown[]): number {
//   const value = values.find(
//     (item) => item !== undefined && item !== null && item !== ""
//   );

//   const number = Number(value);
//   return Number.isFinite(number) ? number : 0;
// }

// function formatCurrency(value: number) {
//   return new Intl.NumberFormat("en-BD", {
//     style: "currency",
//     currency: "BDT",
//     maximumFractionDigits: 0,
//   }).format(value);
// }

// function formatDate(value?: string) {
//   if (!value) return "Not specified";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return "Not specified";

//   return date.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// }

// function calculateDays(start?: string, end?: string) {
//   if (!start || !end) return 0;

//   const startDate = new Date(start);
//   const endDate = new Date(end);

//   if (
//     Number.isNaN(startDate.getTime()) ||
//     Number.isNaN(endDate.getTime())
//   ) {
//     return 0;
//   }

//   const difference = endDate.getTime() - startDate.getTime();

//   return Math.max(
//     1,
//     Math.ceil(difference / (1000 * 60 * 60 * 24))
//   );
// }

// function normalizeStatus(value?: string) {
//   return (value || "pending").toLowerCase().trim();
// }

// function getBookingStatus(rental: Rental) {
//   return normalizeStatus(
//     getValue(rental.bookingStatus, rental.status)
//   );
// }

// function getPaymentStatus(rental: Rental) {
//   return normalizeStatus(rental.paymentStatus);
// }

// function getCustomerName(rental: Rental) {
//   return getValue(
//     rental.customer?.name,
//     rental.customerInfo?.name,
//     rental.customerName
//   ) || "Unknown Customer";
// }

// function getCustomerEmail(rental: Rental) {
//   return getValue(
//     rental.customer?.email,
//     rental.customerInfo?.email,
//     rental.customerEmail
//   );
// }

// function getCustomerPhone(rental: Rental) {
//   return getValue(
//     rental.customer?.phone,
//     rental.customerInfo?.phone,
//     rental.customerPhone
//   );
// }

// function getCustomerImage(rental: Rental) {
//   return getValue(
//     rental.customer?.image,
//     rental.customer?.profileImage,
//     rental.customerInfo?.image,
//     rental.customerImage
//   );
// }

// function getEquipmentName(rental: Rental) {
//   return getValue(
//     rental.equipment?.name,
//     rental.equipmentInfo?.name,
//     rental.equipmentName
//   ) || "Unknown Equipment";
// }

// function getEquipmentCategory(rental: Rental) {
//   return getValue(
//     rental.equipment?.category,
//     rental.equipmentInfo?.category,
//     rental.equipmentCategory
//   ) || "Uncategorized";
// }

// function getEquipmentImage(rental: Rental) {
//   return getValue(
//     rental.equipment?.image,
//     rental.equipmentInfo?.image,
//     rental.equipmentImage
//   );
// }

// function getRentalAmount(rental: Rental) {
//   return getNumber(
//     rental.bookingAmount,
//     rental.totalAmount,
//     rental.totalPrice,
//     rental.amount
//   );
// }

// function getRentalQuantity(rental: Rental) {
//   return getNumber(rental.requiredQuantity, rental.quantity) || 1;
// }

// function getRentalStart(rental: Rental) {
//   return getValue(rental.startDate, rental.rentalStartDate);
// }

// function getRentalEnd(rental: Rental) {
//   return getValue(rental.endDate, rental.rentalEndDate);
// }

// function StatusBadge({
//   status,
//   type,
// }: {
//   status: string;
//   type: "booking" | "payment";
// }) {
//   const normalized = normalizeStatus(status);

//   const styles: Record<string, string> = {
//     pending: "bg-amber-50 text-amber-700 ring-amber-200",
//     confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
//     active: "bg-indigo-50 text-indigo-700 ring-indigo-200",
//     completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//     cancelled: "bg-gray-100 text-gray-600 ring-gray-200",
//     rejected: "bg-rose-50 text-rose-700 ring-rose-200",
//     paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//     failed: "bg-rose-50 text-rose-700 ring-rose-200",
//     refunded: "bg-purple-50 text-purple-700 ring-purple-200",
//   };

//   const label =
//     normalized.charAt(0).toUpperCase() + normalized.slice(1);

//   return (
//     <span
//       className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
//         styles[normalized] ||
//         "bg-gray-100 text-gray-600 ring-gray-200"
//       }`}
//     >
//       {label || (type === "payment" ? "Unknown" : "Pending")}
//     </span>
//   );
// }

// function SummaryCard({
//   title,
//   value,
//   description,
//   icon: Icon,
//   iconStyle,
// }: {
//   title: string;
//   value: string | number;
//   description: string;
//   icon: React.ElementType;
//   iconStyle: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-sm font-medium text-gray-500">{title}</p>
//           <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
//             {value}
//           </h3>
//           <p className="mt-2 text-xs text-gray-500">{description}</p>
//         </div>

//         <div className={`rounded-xl p-3 ${iconStyle}`}>
//           <Icon size={21} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function MyRentalsPage() {
//   const { data: session, isPending: sessionLoading } =
//     authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [rentals, setRentals] = useState<Rental[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [bookingFilter, setBookingFilter] = useState("All");
//   const [paymentFilter, setPaymentFilter] = useState("All");
//   const [sortOrder, setSortOrder] = useState("newest");
//   const [currentPage, setCurrentPage] = useState(1);

//   const fetchRentals = useCallback(async () => {
//     if (!ownerId) return;

//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_URL}/owner/${ownerId}/rentals`,
//         {
//           method: "GET",
//           cache: "no-store",
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       const result: ApiResponse = await response.json();

//       if (!response.ok || result.success === false) {
//         throw new Error(
//           result.message || "Failed to load equipment rentals."
//         );
//       }

//       setRentals(Array.isArray(result.data) ? result.data : []);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong while loading rentals."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [ownerId]);

//   useEffect(() => {
//     if (sessionLoading) return;

//     if (!ownerId) {
//       setLoading(false);
//       return;
//     }

//     fetchRentals();
//   }, [ownerId, sessionLoading, fetchRentals]);

//   const stats = useMemo(() => {
//     const total = rentals.length;

//     const pending = rentals.filter(
//       (rental) => getBookingStatus(rental) === "pending"
//     ).length;

//     const confirmed = rentals.filter((rental) =>
//       ["confirmed", "active"].includes(getBookingStatus(rental))
//     ).length;

//     const amount = rentals.reduce(
//       (sum, rental) => sum + getRentalAmount(rental),
//       0
//     );

//     return { total, pending, confirmed, amount };
//   }, [rentals]);

//   const filteredRentals = useMemo(() => {
//     let result = [...rentals];

//     if (search.trim()) {
//       const query = search.toLowerCase();

//       result = result.filter((rental) => {
//         const searchable = [
//           getCustomerName(rental),
//           getCustomerEmail(rental),
//           getCustomerPhone(rental),
//           getEquipmentName(rental),
//           rental._id,
//           rental.id,
//           rental.bookingId,
//         ]
//           .join(" ")
//           .toLowerCase();

//         return searchable.includes(query);
//       });
//     }

//     if (bookingFilter !== "All") {
//       result = result.filter(
//         (rental) =>
//           getBookingStatus(rental) === bookingFilter.toLowerCase()
//       );
//     }

//     if (paymentFilter !== "All") {
//       result = result.filter(
//         (rental) =>
//           getPaymentStatus(rental) === paymentFilter.toLowerCase()
//       );
//     }

//     result.sort((a, b) => {
//       if (sortOrder === "oldest") {
//         return (
//           new Date(a.createdAt || 0).getTime() -
//           new Date(b.createdAt || 0).getTime()
//         );
//       }

//       if (sortOrder === "amount-high") {
//         return getRentalAmount(b) - getRentalAmount(a);
//       }

//       if (sortOrder === "amount-low") {
//         return getRentalAmount(a) - getRentalAmount(b);
//       }

//       return (
//         new Date(b.createdAt || 0).getTime() -
//         new Date(a.createdAt || 0).getTime()
//       );
//     });

//     return result;
//   }, [rentals, search, bookingFilter, paymentFilter, sortOrder]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredRentals.length / PAGE_SIZE)
//   );

//   const paginatedRentals = filteredRentals.slice(
//     (currentPage - 1) * PAGE_SIZE,
//     currentPage * PAGE_SIZE
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search, bookingFilter, paymentFilter, sortOrder]);

//   if (sessionLoading || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <div className="text-center">
//           <RefreshCw className="mx-auto animate-spin text-blue-600" size={30} />
//           <p className="mt-3 text-sm text-gray-500">
//             Loading your equipment rentals...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!ownerId) {
//     return (
//       <div className="m-6 rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
//         <p className="font-semibold text-amber-800">
//           Please log in to view your equipment rentals.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50/70 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1600px] space-y-7">
//         {/* Header */}
//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
//               <ShoppingBag size={16} />
//               <span>Owner Dashboard</span>
//               <span>/</span>
//               <span className="text-blue-600">My Equipment Rentals</span>
//             </div>

//             <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
//               My Equipment Rentals
//             </h1>

//             <p className="mt-2 max-w-2xl text-sm text-gray-500">
//               Manage customer bookings, rental schedules, quantities,
//               and payments for your equipment.
//             </p>
//           </div>

//           <button
//             onClick={fetchRentals}
//             className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
//           >
//             <RefreshCw size={16} />
//             Refresh
//           </button>
//         </div>

//         {/* Summary cards */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <SummaryCard
//             title="Total Bookings"
//             value={stats.total}
//             description="All equipment rental requests"
//             icon={Package}
//             iconStyle="bg-blue-50 text-blue-600"
//           />

//           <SummaryCard
//             title="Pending Requests"
//             value={stats.pending}
//             description="Waiting for your review"
//             icon={Clock3}
//             iconStyle="bg-amber-50 text-amber-600"
//           />

//           <SummaryCard
//             title="Confirmed Rentals"
//             value={stats.confirmed}
//             description="Confirmed and active bookings"
//             icon={CheckCircle2}
//             iconStyle="bg-emerald-50 text-emerald-600"
//           />

//           <SummaryCard
//             title="Total Booking Amount"
//             value={formatCurrency(stats.amount)}
//             description="Combined booking amounts"
//             icon={TrendingUp}
//             iconStyle="bg-purple-50 text-purple-600"
//           />
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between">
//             <div className="flex items-center gap-2 text-sm text-rose-700">
//               <XCircle size={18} />
//               {error}
//             </div>

//             <button
//               onClick={fetchRentals}
//               className="text-sm font-semibold text-rose-700 hover:underline"
//             >
//               Try again
//             </button>
//           </div>
//         )}

//         {/* Filters */}
//         <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
//           <div className="flex flex-col gap-4 xl:flex-row xl:items-end">
//             <div className="flex-1">
//               <label className="mb-2 block text-sm font-semibold text-gray-700">
//                 Search rentals
//               </label>

//               <div className="relative">
//                 <Search
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={18}
//                 />

//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search customer, equipment, email or booking ID..."
//                   className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-[650px]">
//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-gray-700">
//                   Booking Status
//                 </label>

//                 <select
//                   value={bookingFilter}
//                   onChange={(e) => setBookingFilter(e.target.value)}
//                   className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 >
//                   {bookingStatuses.map((status) => (
//                     <option key={status} value={status}>
//                       {status}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-gray-700">
//                   Payment Status
//                 </label>

//                 <select
//                   value={paymentFilter}
//                   onChange={(e) => setPaymentFilter(e.target.value)}
//                   className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 >
//                   {paymentStatuses.map((status) => (
//                     <option key={status} value={status}>
//                       {status}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-gray-700">
//                   Sort By
//                 </label>

//                 <select
//                   value={sortOrder}
//                   onChange={(e) => setSortOrder(e.target.value)}
//                   className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 >
//                   <option value="newest">Newest First</option>
//                   <option value="oldest">Oldest First</option>
//                   <option value="amount-high">Highest Amount</option>
//                   <option value="amount-low">Lowest Amount</option>
//                 </select>
//               </div>
//             </div>
//           </div>

//           <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
//             <p className="text-sm text-gray-500">
//               Showing{" "}
//               <span className="font-semibold text-gray-800">
//                 {filteredRentals.length}
//               </span>{" "}
//               rental bookings
//             </p>

//             <button
//               onClick={() => {
//                 setSearch("");
//                 setBookingFilter("All");
//                 setPaymentFilter("All");
//                 setSortOrder("newest");
//               }}
//               className="text-sm font-semibold text-blue-600 hover:text-blue-700"
//             >
//               Clear filters
//             </button>
//           </div>
//         </div>

//         {/* Rental table */}
//         <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
//           <div className="flex flex-col gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h2 className="font-bold text-gray-900">
//                 Rental Bookings
//               </h2>
//               <p className="mt-1 text-xs text-gray-500">
//                 Customer and payment information for your equipment
//               </p>
//             </div>

//             <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
//               <CalendarDays size={14} />
//               {filteredRentals.length} bookings
//             </span>
//           </div>

//           {paginatedRentals.length === 0 ? (
//             <div className="px-5 py-16 text-center">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
//                 <ShoppingBag size={26} />
//               </div>

//               <h3 className="mt-4 font-semibold text-gray-900">
//                 No rental bookings found
//               </h3>

//               <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
//                 {rentals.length === 0
//                   ? "You don't have any equipment rental bookings yet."
//                   : "Try changing your search or filters to find a booking."}
//               </p>

//               {rentals.length > 0 && (
//                 <button
//                   onClick={() => {
//                     setSearch("");
//                     setBookingFilter("All");
//                     setPaymentFilter("All");
//                   }}
//                   className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
//                 >
//                   Clear filters
//                 </button>
//               )}
//             </div>
//           ) : (
//             <>
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[1250px] text-left">
//                   <thead className="bg-gray-50">
//                     <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500">
//                       <th className="px-5 py-4 font-semibold">
//                         Customer Information
//                       </th>
//                       <th className="px-5 py-4 font-semibold">
//                         Equipment Information
//                       </th>
//                       <th className="px-5 py-4 font-semibold">
//                         Rental Duration
//                       </th>
//                       <th className="px-5 py-4 text-center font-semibold">
//                         Required Quantity
//                       </th>
//                       <th className="px-5 py-4 font-semibold">
//                         Booking Amount
//                       </th>
//                       <th className="px-5 py-4 font-semibold">
//                         Payment Status
//                       </th>
//                       <th className="px-5 py-4 font-semibold">
//                         Booking Status
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-gray-100">
//                     {paginatedRentals.map((rental, index) => {
//                       const customerImage = getCustomerImage(rental);
//                       const equipmentImage = getEquipmentImage(rental);
//                       const start = getRentalStart(rental);
//                       const end = getRentalEnd(rental);

//                       const duration =
//                         getNumber(
//                           rental.rentalDuration,
//                           rental.rentalDays
//                         ) || calculateDays(start, end);

//                       const key =
//                         rental._id ||
//                         rental.id ||
//                         rental.bookingId ||
//                         `${index}`;

//                       return (
//                         <tr
//                           key={key}
//                           className="transition hover:bg-gray-50/80"
//                         >
//                           {/* Customer */}
//                           <td className="px-5 py-4">
//                             <div className="flex min-w-[210px] items-center gap-3">
//                               {customerImage ? (
//                                 <Image
//                                   src={customerImage}
//                                   alt={getCustomerName(rental)}
//                                   width={42}
//                                   height={42}
//                                   unoptimized
//                                   className="h-10 w-10 rounded-full border border-gray-200 object-cover"
//                                 />
//                               ) : (
//                                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
//                                   {getCustomerName(rental)
//                                     .charAt(0)
//                                     .toUpperCase()}
//                                 </div>
//                               )}

//                               <div className="min-w-0">
//                                 <p className="font-semibold text-gray-900">
//                                   {getCustomerName(rental)}
//                                 </p>

//                                 <p className="mt-0.5 max-w-[190px] truncate text-xs text-gray-500">
//                                   {getCustomerEmail(rental) ||
//                                     getCustomerPhone(rental) ||
//                                     "No contact information"}
//                                 </p>

//                                 {getCustomerPhone(rental) && (
//                                   <p className="mt-0.5 text-xs text-gray-400">
//                                     {getCustomerPhone(rental)}
//                                   </p>
//                                 )}
//                               </div>
//                             </div>
//                           </td>

//                           {/* Equipment */}
//                           <td className="px-5 py-4">
//                             <div className="flex min-w-[210px] items-center gap-3">
//                               {equipmentImage ? (
//                                 <Image
//                                   src={equipmentImage}
//                                   alt={getEquipmentName(rental)}
//                                   width={52}
//                                   height={52}
//                                   unoptimized
//                                   className="h-12 w-12 rounded-xl border border-gray-200 object-cover"
//                                 />
//                               ) : (
//                                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
//                                   <Package size={21} />
//                                 </div>
//                               )}

//                               <div>
//                                 <p className="max-w-[170px] font-semibold text-gray-900">
//                                   {getEquipmentName(rental)}
//                                 </p>
//                                 <p className="mt-1 text-xs text-gray-500">
//                                   {getEquipmentCategory(rental)}
//                                 </p>
//                               </div>
//                             </div>
//                           </td>

//                           {/* Duration */}
//                           <td className="px-5 py-4">
//                             <div className="min-w-[150px] text-sm">
//                               <p className="font-medium text-gray-800">
//                                 {formatDate(start)}
//                               </p>
//                               <p className="my-1 text-xs text-gray-400">
//                                 to
//                               </p>
//                               <p className="font-medium text-gray-800">
//                                 {formatDate(end)}
//                               </p>
//                               {duration > 0 && (
//                                 <p className="mt-1 text-xs font-medium text-blue-600">
//                                   {duration} day{duration !== 1 ? "s" : ""}
//                                 </p>
//                               )}
//                             </div>
//                           </td>

//                           {/* Quantity */}
//                           <td className="px-5 py-4 text-center">
//                             <span className="inline-flex min-w-9 items-center justify-center rounded-lg bg-gray-100 px-2.5 py-1.5 text-sm font-bold text-gray-800">
//                               {getRentalQuantity(rental)}
//                             </span>
//                           </td>

//                           {/* Amount */}
//                           <td className="px-5 py-4">
//                             <p className="whitespace-nowrap font-bold text-gray-900">
//                               {formatCurrency(getRentalAmount(rental))}
//                             </p>
//                           </td>

//                           {/* Payment */}
//                           <td className="px-5 py-4">
//                             <StatusBadge
//                               status={getPaymentStatus(rental)}
//                               type="payment"
//                             />
//                           </td>

//                           {/* Booking */}
//                           <td className="px-5 py-4">
//                             <StatusBadge
//                               status={getBookingStatus(rental)}
//                               type="booking"
//                             />
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination */}
//               <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
//                 <p className="text-sm text-gray-500">
//                   Showing{" "}
//                   <span className="font-semibold text-gray-800">
//                     {(currentPage - 1) * PAGE_SIZE + 1}
//                   </span>
//                   {" - "}
//                   <span className="font-semibold text-gray-800">
//                     {Math.min(
//                       currentPage * PAGE_SIZE,
//                       filteredRentals.length
//                     )}
//                   </span>{" "}
//                   of{" "}
//                   <span className="font-semibold text-gray-800">
//                     {filteredRentals.length}
//                   </span>{" "}
//                   bookings
//                 </p>

//                 <div className="flex items-center gap-2">
//                   <button
//                     disabled={currentPage === 1}
//                     onClick={() =>
//                       setCurrentPage((page) => Math.max(1, page - 1))
//                     }
//                     className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
//                     aria-label="Previous page"
//                   >
//                     <ChevronLeft size={18} />
//                   </button>

//                   <span className="min-w-[90px] text-center text-sm font-medium text-gray-700">
//                     Page {currentPage} of {totalPages}
//                   </span>

//                   <button
//                     disabled={currentPage === totalPages}
//                     onClick={() =>
//                       setCurrentPage((page) =>
//                         Math.min(totalPages, page + 1)
//                       )
//                     }
//                     className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
//                     aria-label="Next page"
//                   >
//                     <ChevronRight size={18} />
//                   </button>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>

//         {/* Footer note */}
//         <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
//           <CreditCard
//             size={19}
//             className="mt-0.5 shrink-0 text-blue-600"
//           />
//           <div>
//             <p className="text-sm font-semibold text-blue-900">
//               Booking and payment statuses are separate
//             </p>
//             <p className="mt-1 text-xs leading-5 text-blue-700">
//               A booking can be confirmed while its payment is still
//               pending. Always check both statuses when managing a rental.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
