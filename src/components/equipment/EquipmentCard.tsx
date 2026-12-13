
import Link from "next/link";
import {
  MapPin,
  Package,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import type { Equipment } from "@/lib/api/equipment";

interface EquipmentCardProps {
  equipment: Equipment;
}

export default function EquipmentCard({
  equipment,
}: EquipmentCardProps) {
  const isAvailable =
    equipment.status === "approved" && equipment.quantity > 0;

  const rentalTypeLabels: Record<string, string> = {
    daily: "Day",
    weekly: "Week",
    monthly: "Month",
  };

  const rentalPeriod =
    rentalTypeLabels[equipment.rentalType.toLowerCase()] ??
    equipment.rentalType;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Equipment Image */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        {equipment.image ? (
          <img
            src={equipment.image}
            alt={equipment.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Package size={48} className="text-slate-300" />
          </div>
        )}

        {/* Availability */}
        <div
          className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-sm ${
            isAvailable ? "bg-green-600" : "bg-red-500"
          }`}
        >
          {isAvailable ? (
            <CheckCircle2 size={14} />
          ) : (
            <XCircle size={14} />
          )}

          {isAvailable ? "Available" : "Unavailable"}
        </div>
      </div>

      {/* Equipment Information */}
      <div className="p-5">
        <div className="mb-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-green-700">
            {equipment.category}
          </p>

          <h3 className="line-clamp-1 text-lg font-bold text-slate-900 transition group-hover:text-green-700">
            {equipment.name}
          </h3>
        </div>

        {/* Location */}
        <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} className="shrink-0 text-green-600" />
          <span className="truncate">{equipment.location}</span>
        </div>

        {/* Price and Details */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-500">Rental Price</p>

            <p className="mt-1 text-xl font-bold text-green-700">
              ৳{Number(equipment.price).toLocaleString("en-BD")}
              <span className="ml-1 text-xs font-medium text-slate-500">
                / {rentalPeriod}
              </span>
            </p>
          </div>

          <Link
            href={`/equipment/${encodeURIComponent(String(equipment._id))}`}
            className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
