
import Link from "next/link";
import {
  Package,
  CalendarCheck,
  Wallet,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Plus,
  ClipboardList,
  Boxes,
  Eye,
  CheckCircle2,
  AlertCircle,
  XCircle,
  MapPin,
} from "lucide-react";

const stats = [
  {
    title: "Total Equipment",
    value: "24",
    description: "+3 this month",
    icon: Package,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    title: "Total Bookings",
    value: "18",
    description: "+12% this month",
    icon: CalendarCheck,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-50",
  },
  {
    title: "Total Earnings",
    value: "৳24,500",
    description: "+8.5% this month",
    icon: Wallet,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  {
    title: "Pending Requests",
    value: "4",
    description: "Needs your attention",
    icon: Clock,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-50",
  },
];

const listingStats = [
  {
    label: "Approved Listings",
    count: 16,
    percentage: 67,
    color: "bg-emerald-500",
    icon: CheckCircle2,
    textColor: "text-emerald-600",
  },
  {
    label: "Pending Approval",
    count: 5,
    percentage: 21,
    color: "bg-amber-500",
    icon: AlertCircle,
    textColor: "text-amber-600",
  },
  {
    label: "Rejected Listings",
    count: 3,
    percentage: 12,
    color: "bg-red-500",
    icon: XCircle,
    textColor: "text-red-600",
  },
];

const revenue = [
  { month: "Jun", amount: 8500 },
  { month: "Jul", amount: 12000 },
  { month: "Aug", amount: 10500 },
  { month: "Sep", amount: 16500 },
  { month: "Oct", amount: 14000 },
  { month: "Nov", amount: 24500 },
];

const bookings = [
  {
    id: "BK-1024",
    equipment: "Concrete Mixer",
    customer: "Rahim Ahmed",
    date: "Nov 28, 2026",
    amount: "৳1,500",
    status: "Pending",
  },
  {
    id: "BK-1023",
    equipment: "Power Generator",
    customer: "Nadia Islam",
    date: "Nov 27, 2026",
    amount: "৳2,000",
    status: "Confirmed",
  },
  {
    id: "BK-1022",
    equipment: "Camping Tent",
    customer: "Hasan Khan",
    date: "Nov 26, 2026",
    amount: "৳800",
    status: "Completed",
  },
  {
    id: "BK-1021",
    equipment: "Pressure Washer",
    customer: "Sabbir Hossain",
    date: "Nov 25, 2026",
    amount: "৳1,200",
    status: "Confirmed",
  },
];

const equipment = [
  {
    name: "Concrete Mixer",
    category: "Construction Equipment",
    price: "৳900 / day",
    stock: 3,
    status: "Approved",
  },
  {
    name: "Power Generator",
    category: "Power Equipment",
    price: "৳1,200 / day",
    stock: 2,
    status: "Approved",
  },
  {
    name: "Camping Tent",
    category: "Event Equipment",
    price: "৳300 / day",
    stock: 5,
    status: "Pending",
  },
  {
    name: "Pressure Washer",
    category: "Cleaning Equipment",
    price: "৳500 / day",
    stock: 0,
    status: "Approved",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700 ring-amber-200",
    Confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
    Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        styles[status] || "bg-slate-50 text-slate-600 ring-slate-200"
      }`}
    >
      {status}
    </span>
  );
}

export default function OwnerOverviewPage() {
  const maxRevenue = Math.max(...revenue.map((item) => item.amount));

  return (
    <main className="min-h-screen bg-slate-50/80 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <section className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-white shadow-sm sm:p-8">
          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-300">
                <Boxes size={14} />
                Owner Overview
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome to your business overview
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Manage your equipment, monitor rental requests, and
                track your business performance from one place.
              </p>
            </div>

            <Link
              href="/owner/dashboard/my-equipment"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Plus size={17} />
              Add Equipment
            </Link>
          </div>
        </section>

        {/* ================================= */}
        {/* STATISTICS */}
        {/* ================================= */}

        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Business Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A snapshot of your rental business.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.iconBg} ${stat.iconColor}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                    <TrendingUp size={14} />
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================= */}
        {/* LISTING STATUS */}
        {/* ================================= */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-slate-900">
                Equipment Listing Status
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Monitor the approval status of your equipment listings.
              </p>
            </div>

            <Link
              href="/owner/dashboard/my-equipment"
              className="text-sm font-semibold text-orange-600 hover:text-orange-700"
            >
              View all listings
              <ArrowUpRight className="ml-1 inline" size={15} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {listingStats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={17} className={item.textColor} />
                      <span className="text-sm text-slate-600">
                        {item.label}
                      </span>
                    </div>

                    <span className="text-lg font-bold text-slate-900">
                      {item.count}
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.percentage}% of total listings
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================= */}
        {/* REVENUE AND INVENTORY */}
        {/* ================================= */}

        <section className="grid gap-6 xl:grid-cols-3">

          {/* Revenue chart */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Revenue Performance
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Rental earnings over the last six months.
                </p>
              </div>

              <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                +8.5% growth
              </span>
            </div>

            <div className="mt-7">
              <p className="text-xs font-medium text-slate-400">
                LATEST MONTH REVENUE
              </p>

              <h3 className="mt-1 text-3xl font-bold text-slate-900">
                ৳24,500
              </h3>
            </div>

            <div className="mt-8 flex h-52 items-end gap-3 border-b border-l border-slate-200 px-3 pt-3 sm:gap-6">
              {revenue.map((item) => (
                <div
                  key={item.month}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-full w-full items-end">
                    <div
                      title={`${item.month}: ৳${item.amount.toLocaleString()}`}
                      className={`w-full rounded-t-lg transition-all ${
                        item.month === "Nov"
                          ? "bg-orange-500"
                          : "bg-orange-100 hover:bg-orange-300"
                      }`}
                      style={{
                        height: `${(item.amount / maxRevenue) * 100}%`,
                      }}
                    />
                  </div>

                  <span className="pb-2 text-xs font-medium text-slate-500">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <span className="h-2.5 w-2.5 rounded-sm bg-orange-500" />
              Monthly rental revenue
            </div>
          </div>

          {/* Inventory summary */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Inventory Summary
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Equipment availability.
                </p>
              </div>

              <Package className="text-orange-500" size={21} />
            </div>

            <div className="mt-7 space-y-5">
              {[
                {
                  label: "Available",
                  count: 14,
                  color: "bg-emerald-500",
                },
                {
                  label: "Currently Rented",
                  count: 7,
                  color: "bg-blue-500",
                },
                {
                  label: "Out of Stock",
                  count: 3,
                  color: "bg-red-500",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-600">
                      {item.label}
                    </span>

                    <span className="font-semibold text-slate-900">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{
                        width: `${(item.count / 24) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/owner/dashboard/my-equipment"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              Manage Inventory
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* ================================= */}
        {/* RECENT BOOKINGS AND EQUIPMENT */}
        {/* ================================= */}

        <section className="grid gap-6 xl:grid-cols-2">

          {/* Recent bookings */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Recent Booking Requests
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Latest customer rental activity.
                </p>
              </div>

              <Link
                href="/owner/dashboard/rentals"
                className="text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                View all
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col gap-3 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                      <ClipboardList size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {booking.equipment}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {booking.customer} · {booking.id}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {booking.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span className="text-sm font-bold text-slate-900">
                      {booking.amount}
                    </span>

                    <StatusBadge status={booking.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment list */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Your Equipment
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  A quick look at your recent listings.
                </p>
              </div>

              <Link
                href="/owner/dashboard/my-equipment"
                className="text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                Manage all
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {equipment.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 p-5 transition hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
                      <Package size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.name}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {item.category}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.price} · Stock: {item.stock}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <StatusBadge status={item.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================= */}
        {/* QUICK ACTIONS */}
        {/* ================================= */}

        <section className="rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50 to-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Ready to grow your rental business?
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                Add new equipment, update availability, and manage
                your customer rental requests.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/owner/dashboard/my-equipment"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <Plus size={16} />
                Add Equipment
              </Link>

              <Link
                href="/owner/dashboard/rentals"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Eye size={16} />
                View Bookings
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}

        <p className="pb-2 text-center text-xs text-slate-400">
          Equipment Rental Platform · Owner Dashboard
        </p>
      </div>
    </main>
  );
}
