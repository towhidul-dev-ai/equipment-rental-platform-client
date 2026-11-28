"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  CreditCard,
  Package,
  RefreshCw,
  Search,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import {
  getCustomerRentals,
  type CustomerRental,
} from "@/lib/api/customer-rentals";

function formatDate(date: string | null) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatAmount(amount: number | string) {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) return "৳0";

  return `৳${numericAmount.toLocaleString("en-BD")}`;
}

function StatusBadge({
  status,
  type,
}: {
  status: string;
  type: "payment" | "booking";
}) {
  const normalizedStatus = status.toLowerCase();

  let styles =
    "bg-slate-100 text-slate-700 border border-slate-200";

  if (
    normalizedStatus === "paid" ||
    normalizedStatus === "completed" ||
    normalizedStatus === "confirmed"
  ) {
    styles = "bg-green-50 text-green-700 border border-green-200";
  } else if (
    normalizedStatus === "pending" ||
    normalizedStatus === "processing"
  ) {
    styles = "bg-amber-50 text-amber-700 border border-amber-200";
  } else if (
    normalizedStatus === "failed" ||
    normalizedStatus === "cancelled" ||
    normalizedStatus === "canceled" ||
    normalizedStatus === "rejected"
  ) {
    styles = "bg-red-50 text-red-700 border border-red-200";
  } else if (
    normalizedStatus === "refunded" ||
    normalizedStatus === "returned"
  ) {
    styles = "bg-blue-50 text-blue-700 border border-blue-200";
  }

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles}`}
    >
      {status || (type === "payment" ? "Pending" : "Pending")}
    </span>
  );
}

export default function CustomerMyRentalsPage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const customerId = session?.user?.id;

  const [rentals, setRentals] = useState<CustomerRental[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (sessionLoading) return;

    if (!customerId) {
      setRentals([]);
      setLoading(false);
      setError("Please log in to view your rentals.");
      return;
    }

    let active = true;

    const loadRentals = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getCustomerRentals(customerId);

        if (active) {
          setRentals(result.data || []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading your rentals."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadRentals();

    return () => {
      active = false;
    };
  }, [customerId, sessionLoading]);

  const filteredRentals = rentals.filter((rental) =>
    rental.equipmentName.toLowerCase().includes(search.toLowerCase())
  );

  const totalBookings = rentals.length;

  const pendingBookings = rentals.filter((rental) =>
    ["pending", "processing"].includes(
      rental.bookingStatus.toLowerCase()
    )
  ).length;

  const completedBookings = rentals.filter(
    (rental) => rental.bookingStatus.toLowerCase() === "completed"
  ).length;

  if (sessionLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto h-7 w-7 animate-spin text-blue-600" />
          <p className="mt-3 text-sm text-slate-500">
            Checking your account...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-blue-600">
              Customer Dashboard
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Rentals
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Track your equipment bookings, rental dates, and payments.
            </p>
          </div>

          <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-600 shadow-sm">
            <Package className="h-4 w-4 text-blue-600" />
            {totalBookings} Total Bookings
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Bookings
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {totalBookings}
                </h2>
              </div>

              <div className="rounded-xl bg-blue-50 p-3">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Pending Bookings
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {pendingBookings}
                </h2>
              </div>

              <div className="rounded-xl bg-amber-50 p-3">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Completed Bookings
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {completedBookings}
                </h2>
              </div>

              <div className="rounded-xl bg-green-50 p-3">
                <CreditCard className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Rentals Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Booking History
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View all your equipment rental bookings.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search equipment..."
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center">
              <RefreshCw className="h-7 w-7 animate-spin text-blue-600" />
              <p className="mt-3 text-sm text-slate-500">
                Loading your bookings...
              </p>
            </div>
          ) : error ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="rounded-full bg-red-50 p-4">
                <Package className="h-7 w-7 text-red-500" />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Unable to load rentals
              </h3>

              <p className="mt-2 max-w-md text-sm text-slate-500">
                {error}
              </p>
            </div>
          ) : filteredRentals.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="rounded-full bg-blue-50 p-4">
                <Package className="h-8 w-8 text-blue-600" />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                {search ? "No matching rentals found" : "No rentals yet"}
              </h3>

              <p className="mt-2 max-w-md text-sm text-slate-500">
                {search
                  ? "Try searching with another equipment name."
                  : "Your equipment bookings will appear here once you make a reservation."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Equipment Name</th>
                    <th className="px-5 py-4">Rental Start</th>
                    <th className="px-5 py-4">Rental End</th>
                    <th className="px-5 py-4">Booking Date</th>
                    <th className="px-5 py-4">Total Amount</th>
                    <th className="px-5 py-4">Payment Status</th>
                    <th className="px-5 py-4">Booking Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredRentals.map((rental) => (
                    <tr
                      key={rental._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {rental.equipmentImage ? (
                            <img
                              src={rental.equipmentImage}
                              alt={rental.equipmentName}
                              className="h-11 w-11 rounded-lg border border-slate-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50">
                              <Package className="h-5 w-5 text-blue-600" />
                            </div>
                          )}

                          <span className="font-semibold text-slate-800">
                            {rental.equipmentName}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-slate-400" />
                          {formatDate(rental.startDate)}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(rental.endDate)}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(rental.bookingDate)}
                      </td>

                      <td className="px-5 py-4 text-sm font-bold text-slate-900">
                        {formatAmount(rental.totalAmount)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge
                          status={rental.paymentStatus}
                          type="payment"
                        />
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge
                          status={rental.bookingStatus}
                          type="booking"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && !error && rentals.length > 0 && (
            <div className="border-t border-slate-200 px-5 py-4">
              <p className="text-sm text-slate-500">
                Showing {filteredRentals.length} of {rentals.length} bookings
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}