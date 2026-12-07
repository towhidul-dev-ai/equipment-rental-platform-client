
"use client";

import Link from "next/link";
import {
  Heart,
  Package,
  CalendarDays,
  Clock3,
  ArrowRight,
  Search,
  ClipboardList,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    title: "Total Rentals",
    value: "0",
    description: "All your rental orders",
    icon: Package,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Rentals",
    value: "0",
    description: "Currently rented equipment",
    icon: CalendarDays,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Pending Bookings",
    value: "0",
    description: "Waiting for confirmation",
    icon: Clock3,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "My Favorites",
    value: "0",
    description: "Your saved equipment",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
  },
];

const quickActions = [
  {
    title: "Explore Equipment",
    description: "Discover equipment available for rent.",
    href: "/equipment",
    icon: Search,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "My Rentals",
    description: "Track and manage your rental bookings.",
    href: "/customer/dashboard/rentals",
    icon: ClipboardList,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "My Favorites",
    description: "Quickly access your saved equipment.",
    href: "/customer/dashboard/favorites",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
  },
];

const CustomerDashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-50/70 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* WELCOME SECTION */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 text-white shadow-lg md:p-9">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium text-blue-50">
              <Sparkles className="h-4 w-4" />
              Customer Dashboard
            </div>

            <h1 className="text-2xl font-bold tracking-tight md:text-4xl">
              Welcome to Rentora!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
              Manage your rentals, explore available equipment, and
              keep everything you need in one convenient place.
            </p>

            <Link
              href="/equipment"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
            >
              Explore Equipment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full border-[35px] border-white/10" />
        </section>

        {/* STATISTICS */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A quick look at your rental activities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>
                      <h3 className="mt-3 text-3xl font-bold text-gray-900">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-gray-400">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Get where you need to go.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                >
                  <div className={`rounded-xl p-3 ${action.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 transition group-hover:text-blue-600">
                      {action.title}
                    </h3>

                    <p className="mt-1 text-sm leading-5 text-gray-500">
                      {action.description}
                    </p>
                  </div>

                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-gray-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* EMPTY RECENT ACTIVITY */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Keep track of your latest rental activities.
              </p>
            </div>

            <Link
              href="/customer/dashboard/my-rentals"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Rentals
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-gray-50 p-5">
              <Package className="h-9 w-9 text-gray-300" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-800">
              No recent activity
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Your rental activities will appear here once you
              start booking equipment.
            </p>

            <Link
              href="/equipment"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2.5 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
            >
              Browse Equipment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default CustomerDashboardPage;
