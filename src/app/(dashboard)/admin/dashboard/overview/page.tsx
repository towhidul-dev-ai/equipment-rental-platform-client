
"use client";

import {
  Package,
  Users,
  ClipboardList,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  CalendarDays,
  Plus,
  Eye,
  Activity,
  ShieldCheck,
  Building2,
} from "lucide-react";

import Link from "next/link";

const stats = [
  {
    title: "Total Equipment",
    value: "248",
    change: "+12.5%",
    positive: true,
    description: "Compared to last month",
    icon: Package,
    color: "blue",
  },
  {
    title: "Total Customers",
    value: "1,284",
    change: "+8.2%",
    positive: true,
    description: "Compared to last month",
    icon: Users,
    color: "violet",
  },
  {
    title: "Total Rentals",
    value: "856",
    change: "+15.3%",
    positive: true,
    description: "Compared to last month",
    icon: ClipboardList,
    color: "emerald",
  },
  {
    title: "Total Revenue",
    value: "৳8,45,600",
    change: "+10.8%",
    positive: true,
    description: "Compared to last month",
    icon: Wallet,
    color: "amber",
  },
];

const rentalActivity = [
  {
    id: "RNT-2026-001",
    customer: "Rahim Ahmed",
    equipment: "Excavator CAT 320",
    date: "28 Nov 2026",
    amount: "৳25,000",
    status: "Active",
  },
  {
    id: "RNT-2026-002",
    customer: "Karim Hasan",
    equipment: "JCB Backhoe Loader",
    date: "27 Nov 2026",
    amount: "৳18,500",
    status: "Pending",
  },
  {
    id: "RNT-2026-003",
    customer: "Nusrat Jahan",
    equipment: "Industrial Generator",
    date: "26 Nov 2026",
    amount: "৳12,000",
    status: "Completed",
  },
  {
    id: "RNT-2026-004",
    customer: "Sabbir Hossain",
    equipment: "Concrete Mixer",
    date: "25 Nov 2026",
    amount: "৳8,500",
    status: "Cancelled",
  },
  {
    id: "RNT-2026-005",
    customer: "Tanvir Islam",
    equipment: "Road Roller",
    date: "24 Nov 2026",
    amount: "৳21,000",
    status: "Active",
  },
];

const equipmentStats = [
  {
    label: "Available",
    value: 142,
    color: "bg-emerald-500",
    textColor: "text-emerald-600",
  },
  {
    label: "Currently Rented",
    value: 78,
    color: "bg-blue-500",
    textColor: "text-blue-600",
  },
  {
    label: "Maintenance",
    value: 18,
    color: "bg-amber-500",
    textColor: "text-amber-600",
  },
  {
    label: "Unavailable",
    value: 10,
    color: "bg-red-500",
    textColor: "text-red-600",
  },
];

const monthlyRevenue = [
  { month: "Jan", value: 42 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 72 },
  { month: "May", value: 64 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 68 },
  { month: "Aug", value: 92 },
  { month: "Sep", value: 76 },
  { month: "Oct", value: 88 },
  { month: "Nov", value: 96 },
  { month: "Dec", value: 74 },
];

const quickActions = [
  {
    title: "Manage Equipment",
    description: "Review equipment listings",
    icon: Package,
    href: "/admin/dashboard/equipment",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Manage Rentals",
    description: "Track rental requests",
    icon: ClipboardList,
    href: "/admin/dashboard/rentals",
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Manage Users",
    description: "View customer accounts",
    icon: Users,
    href: "/admin/dashboard/users",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Admin Profile",
    description: "Update your information",
    icon: ShieldCheck,
    href: "/admin/dashboard/profile",
    color: "bg-amber-50 text-amber-600",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-blue-50 text-blue-700",
    Pending: "bg-amber-50 text-amber-700",
    Completed: "bg-emerald-50 text-emerald-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  const icons: Record<string, React.ElementType> = {
    Active: Truck,
    Pending: Clock,
    Completed: CheckCircle2,
    Cancelled: XCircle,
  };

  const Icon = icons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

export default function AdminOverviewPage() {
  const totalEquipment = equipmentStats.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7 pb-10">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
            <Building2 size={16} />
            Equipment Rental Platform
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Admin Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor platform performance, rentals, customers and revenue.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
          <CalendarDays size={17} className="text-blue-600" />
          November 28, 2026
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
            <Activity size={14} />
            Platform Dashboard
          </div>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Welcome to your Admin Dashboard
          </h2>

          <p className="mt-2 text-sm leading-6 text-blue-100">
            Manage your equipment rental operations from one place.
            Review platform activity and keep everything running smoothly.
          </p>

          <Link
            href="/admin/dashboard/rentals"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            View Rental Activity
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
        <div className="absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-white/5" />
        <Package className="absolute bottom-6 right-10 hidden h-28 w-28 text-white/10 sm:block" />
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          const colorStyles: Record<string, string> = {
            blue: "bg-blue-50 text-blue-600",
            violet: "bg-violet-50 text-violet-600",
            emerald: "bg-emerald-50 text-emerald-600",
            amber: "bg-amber-50 text-amber-600",
          };

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${colorStyles[stat.color]}`}>
                  <Icon size={22} />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <TrendingUp size={14} />
                  {stat.change}
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h3 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Revenue and Equipment */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* Revenue Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Revenue Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monthly revenue performance
              </p>
            </div>

            <span className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
              +10.8% this month
            </span>
          </div>

          <div className="mt-7 flex h-64 items-end gap-2 sm:gap-4">
            {monthlyRevenue.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex h-full w-full items-end">
                  <div
                    title={`${item.value}%`}
                    className={`w-full rounded-t-md transition-all hover:bg-blue-700 ${
                      item.month === "Nov"
                        ? "bg-blue-600"
                        : "bg-blue-200"
                    }`}
                    style={{ height: `${item.value}%` }}
                  />
                </div>

                <span className="text-[10px] font-medium text-slate-400 sm:text-xs">
                  {item.month}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
            <div>
              <p className="text-xs text-slate-500">Total Revenue</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                ৳8,45,600
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-500">Monthly Growth</p>
              <p className="mt-1 flex items-center justify-end gap-1 text-sm font-semibold text-emerald-600">
                <TrendingUp size={15} />
                10.8%
              </p>
            </div>
          </div>
        </div>

        {/* Equipment Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Equipment Status
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current inventory distribution
          </p>

          <div className="mt-7 flex items-center justify-center">
            <div
              className="relative flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  #10b981 0% 57.26%,
                  #3b82f6 57.26% 88.71%,
                  #f59e0b 88.71% 95.97%,
                  #ef4444 95.97% 100%
                )`,
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-slate-900">
                  {totalEquipment}
                </span>
                <span className="text-xs text-slate-500">
                  Total Items
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            {equipmentStats.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                    <span className="text-sm text-slate-600">
                      {item.label}
                    </span>
                  </div>

                  <span className={`text-sm font-bold ${item.textColor}`}>
                    {item.value}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${(item.value / totalEquipment) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rental Activity */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Rental Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest rental transactions on your platform.
            </p>
          </div>

          <Link
            href="/admin/dashboard/rentals"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View All Rentals
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4">Rental ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Equipment</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {rentalActivity.map((rental) => (
                <tr
                  key={rental.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-blue-600">
                    {rental.id}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-slate-800">
                    {rental.customer}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {rental.equipment}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {rental.date}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                    {rental.amount}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={rental.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Quickly access important administration sections.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className={`rounded-xl p-3 ${action.color}`}>
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-slate-900">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-300 transition group-hover:text-blue-600"
                />
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}
