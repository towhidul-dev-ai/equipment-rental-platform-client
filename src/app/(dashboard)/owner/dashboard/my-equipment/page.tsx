
"use client";

import Link from "next/link";
import { ArrowLeft, PackagePlus, Package } from "lucide-react";

const MyEquipmentPage = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link
          href="/owner/dashboard"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
          aria-label="Back to dashboard"
        >
          <ArrowLeft size={20} />
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Equipment
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your equipment listings.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
          <Package size={32} />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-gray-900">
          Your Equipment Listings
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          Your equipment management page is ready. You can add equipment
          listings and manage them from here.
        </p>

        <Link
          href="/owner/dashboard/add-equipment"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
        >
          <PackagePlus size={18} />
          Add Equipment
        </Link>
      </div>
    </div>
  );
};

export default MyEquipmentPage;
