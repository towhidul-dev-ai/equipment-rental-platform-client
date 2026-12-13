
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  RefreshCw,
  Search,
  CalendarDays,
  Package,
  Users,
  Banknote,
  Eye,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
} from "lucide-react";

import {
  getAdminRentals,
  updateAdminRentalStatus,
  type AdminRental,
  type RentalStats,
  type RentalStatus,
} from "@/lib/api/admin-rentals";

// Default statistics
const emptyStats: RentalStats = {
  total: 0,
  pending: 0,
  confirmed: 0,
  active: 0,
  completed: 0,
  cancelled: 0,
  totalRevenue: 0,
};

// Allowed booking statuses
const bookingStatuses: RentalStatus[] = [
  "pending",
  "confirmed",
  "active",
  "completed",
  "cancelled",
  "rejected",
];

// Payment statuses are used ONLY for filtering.
// Admins cannot manually update payment status.
const paymentStatuses = [
  "unpaid",
  "pending",
  "paid",
  "failed",
  "refunded",
];

// Format BDT currency
function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

// Format dates
function formatDate(value: string | null | undefined) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Status badge
function StatusBadge({ value }: { value: string }) {
  const normalizedValue = (value || "pending").toLowerCase();

  const styles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    confirmed: "bg-blue-100 text-blue-700",
    active: "bg-indigo-100 text-indigo-700",
    completed: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-gray-100 text-gray-700",
    rejected: "bg-red-100 text-red-700",
    paid: "bg-emerald-100 text-emerald-700",
    unpaid: "bg-amber-100 text-amber-700",
    failed: "bg-red-100 text-red-700",
    refunded: "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        styles[normalizedValue] || "bg-gray-100 text-gray-700"
      }`}
    >
      {normalizedValue}
    </span>
  );
}

// Statistics card
function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="rounded-xl bg-green-50 p-2.5 text-green-700">
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function AdminRentalsPage() {
  // Rentals and statistics
  const [rentals, setRentals] = useState<AdminRental[]>([]);
  const [stats, setStats] = useState<RentalStats>(emptyStats);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  // Filters
  const [search, setSearch] = useState("");
  const [bookingStatus, setBookingStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");

  // UI states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Selected rental
  const [selectedRental, setSelectedRental] =
    useState<AdminRental | null>(null);

  // Load rentals
  const loadRentals = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getAdminRentals({
        page,
        limit: 10,
        search,
        bookingStatus,
        paymentStatus,
      });

      const rentalData = Array.isArray(result.data)
        ? result.data
        : [];

      setRentals(rentalData);

      setStats({
        total: result.stats?.total ?? 0,
        pending: result.stats?.pending ?? 0,
        confirmed: result.stats?.confirmed ?? 0,
        active: result.stats?.active ?? 0,
        completed: result.stats?.completed ?? 0,
        cancelled: result.stats?.cancelled ?? 0,
        totalRevenue: result.stats?.totalRevenue ?? 0,
      });

      setTotal(result.pagination?.total ?? 0);

      setTotalPages(
        Math.max(1, result.pagination?.totalPages ?? 1)
      );

      // Keep the selected rental synchronized with refreshed data.
      setSelectedRental((current) => {
        if (!current) return null;

        return (
          rentalData.find((rental) => rental._id === current._id) ??
          null
        );
      });
    } catch (err) {
      console.error("Admin rentals loading error:", err);

      setRentals([]);
      setStats(emptyStats);
      setTotal(0);
      setTotalPages(1);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load rental bookings."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, bookingStatus, paymentStatus]);

  // Load when filters or page change
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadRentals();
    }, 300);

    return () => window.clearTimeout(timer);
  }, [loadRentals]);

  // Update booking status ONLY.
  // Payment status is controlled by the verified Stripe webhook.
  async function handleBookingStatusChange(
    rental: AdminRental,
    value: RentalStatus
  ) {
    if (value === rental.bookingStatus) return;

    // Require verified payment before approving a booking.
    if (
      ["confirmed", "active", "completed"].includes(value) &&
      rental.paymentStatus !== "paid"
    ) {
      window.alert(
        "This booking cannot be confirmed, activated, or completed until Stripe verifies the payment."
      );
      return;
    }

    const confirmed = window.confirm(
      `Change booking ${
        rental.bookingId || rental._id
      } to "${value}"?`
    );

    if (!confirmed) return;

    setUpdatingId(rental._id);

    try {
      // IMPORTANT:
      // Send bookingStatus only.
      // Never send paymentStatus from the admin page.
      await updateAdminRentalStatus(rental._id, {
        bookingStatus: value,
      });

      // Reload the latest records from the backend.
      await loadRentals();
    } catch (err) {
      window.alert(
        err instanceof Error
          ? err.message
          : "Could not update booking status."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  // Reset pagination when filters change
  function changeFilter(
    setter: (value: string) => void,
    value: string
  ) {
    setter(value);
    setPage(1);
  }

  return (
    <div className="min-h-screen space-y-7 bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-green-700">
            Administration / Rentals
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            All Rental Bookings
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor customer bookings, owners, equipment, and payment activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadRentals()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Bookings"
          value={stats.total.toLocaleString()}
          description="All rental records"
          icon={Package}
        />

        <StatCard
          title="Pending Bookings"
          value={stats.pending.toLocaleString()}
          description="Awaiting a decision"
          icon={CalendarDays}
        />

        <StatCard
          title="Active Rentals"
          value={stats.active.toLocaleString()}
          description="Currently active"
          icon={Users}
        />

        <StatCard
          title="Recorded Paid Revenue"
          value={formatMoney(stats.totalRevenue)}
          description="Based on recorded payment statuses"
          icon={Banknote}
        />
      </div>

      {/* FILTERS */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_200px_200px]">

          {/* SEARCH */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search booking, customer, owner or equipment..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* BOOKING STATUS FILTER */}
          <select
            value={bookingStatus}
            onChange={(event) =>
              changeFilter(setBookingStatus, event.target.value)
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-500"
          >
            <option value="all">All booking statuses</option>

            {bookingStatuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>

          {/* PAYMENT STATUS FILTER - READ ONLY */}
          <select
            value={paymentStatus}
            onChange={(event) =>
              changeFilter(setPaymentStatus, event.target.value)
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-500"
          >
            <option value="all">All payment statuses</option>

            {paymentStatuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-red-800">
              Unable to load rental bookings
            </p>

            <p className="mt-1 text-sm text-red-700">
              {error}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadRentals()}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {/* RENTALS TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* TABLE HEADER */}
        <div className="flex flex-col gap-1 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-900">
              Rental Transactions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {total} booking records found
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            Page {page} of {totalPages}
          </span>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="space-y-4 p-6">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-14 animate-pulse rounded-lg bg-slate-100"
              />
            ))}
          </div>
        ) : !error && rentals.length === 0 ? (
          /* EMPTY STATE */
          <div className="px-5 py-16 text-center">
            <Package
              className="mx-auto text-slate-300"
              size={38}
            />

            <h3 className="mt-4 font-semibold text-slate-800">
              No rental bookings found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : !error ? (
          <>
            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1250px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Booking</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Owner</th>
                    <th className="px-5 py-4">Equipment</th>
                    <th className="px-5 py-4">Duration</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Booking Status</th>
                    <th className="px-5 py-4">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {rentals.map((rental) => (
                    <tr
                      key={rental._id}
                      className="hover:bg-slate-50/80"
                    >
                      {/* BOOKING */}
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          #
                          {rental.bookingId?.slice(-8) ||
                            rental._id.slice(-8)}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {formatDate(rental.createdAt)}
                        </p>
                      </td>

                      {/* CUSTOMER */}
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {rental.customer?.name || "Unknown customer"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {rental.customer?.email || "No email"}
                        </p>
                      </td>

                      {/* OWNER */}
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {rental.owner?.name || "Unknown owner"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {rental.owner?.email || "No email"}
                        </p>
                      </td>

                      {/* EQUIPMENT */}
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {rental.equipment?.name || "Unknown equipment"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {rental.equipment?.category || "Equipment"}
                        </p>
                      </td>

                      {/* DURATION */}
                      <td className="px-5 py-4 text-slate-600">
                        <p>{rental.duration || "—"}</p>

                        {rental.startDate && (
                          <p className="mt-1 text-xs text-slate-400">
                            {formatDate(rental.startDate)}
                          </p>
                        )}
                      </td>

                      {/* AMOUNT */}
                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {formatMoney(rental.bookingAmount)}
                      </td>

                      {/* PAYMENT STATUS - READ ONLY */}
                      <td className="px-5 py-4">
                        <StatusBadge
                          value={rental.paymentStatus || "unpaid"}
                        />
                      </td>

                      {/* BOOKING STATUS - ADMIN CAN UPDATE */}
                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          <StatusBadge
                            value={rental.bookingStatus || "pending"}
                          />

                          <select
                            aria-label="Change booking status"
                            disabled={updatingId === rental._id}
                            value={rental.bookingStatus || "pending"}
                            onChange={(event) =>
                              handleBookingStatusChange(
                                rental,
                                event.target.value as RentalStatus
                              )
                            }
                            className="block max-w-36 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs disabled:opacity-50"
                          >
                            {bookingStatuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>

                          {updatingId === rental._id && (
                            <Loader2
                              size={14}
                              className="animate-spin text-green-600"
                            />
                          )}
                        </div>
                      </td>

                      {/* DETAILS */}
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => setSelectedRental(rental)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Showing {rentals.length} of {total} bookings
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>

                <span className="px-3 text-sm font-medium text-slate-700">
                  {page} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>

      {/* RENTAL DETAILS MODAL */}
      {selectedRental && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelectedRental(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rental-detail-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-green-700">
                  Booking details
                </p>

                <h2
                  id="rental-detail-title"
                  className="mt-1 text-xl font-bold text-slate-900"
                >
                  #{selectedRental.bookingId || selectedRental._id}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRental(null)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close rental details"
              >
                <X size={18} />
              </button>
            </div>

            {/* CUSTOMER AND OWNER */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Customer
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {selectedRental.customer?.name || "Unknown customer"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedRental.customer?.email || "No email"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedRental.customer?.phone || "No phone provided"}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Owner
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {selectedRental.owner?.name || "Unknown owner"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedRental.owner?.email || "No email"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedRental.owner?.phone || "No phone provided"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedRental.owner?.address || "No address provided"}
                </p>
              </div>

              {/* EQUIPMENT */}
              <div>
                <h3 className="font-semibold text-slate-800">
                  Equipment
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {selectedRental.equipment?.name || "Unknown equipment"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedRental.equipment?.category || "—"}
                </p>
              </div>

              {/* RENTAL PERIOD */}
              <div>
                <h3 className="font-semibold text-slate-800">
                  Rental period
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {selectedRental.duration || "—"}
                </p>

                <p className="text-sm text-slate-500">
                  {formatDate(selectedRental.startDate)} –{" "}
                  {formatDate(selectedRental.endDate)}
                </p>
              </div>
            </div>

            {/* BOOKING AMOUNT */}
            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Booking amount
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {formatMoney(selectedRental.bookingAmount)}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <StatusBadge
                  value={selectedRental.paymentStatus || "unpaid"}
                />

                <StatusBadge
                  value={selectedRental.bookingStatus || "pending"}
                />
              </div>
            </div>

            {/* CLOSE BUTTON */}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedRental(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
