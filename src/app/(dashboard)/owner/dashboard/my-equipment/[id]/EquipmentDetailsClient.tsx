
"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  RefreshCw,
  AlertCircle,
  Tag,
  Layers,
  ShieldCheck,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import type { Equipment } from "@/lib/api/owner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date?: string) {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status?: string }) {
  const current = status || "pending";

  const styles: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    approved: "bg-green-50 text-green-700 ring-green-200",
    rejected: "bg-red-50 text-red-700 ring-red-200",
  };

  const icons: Record<string, React.ElementType> = {
    pending: Clock,
    approved: CheckCircle2,
    rejected: XCircle,
  };

  const Icon = icons[current] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${
        styles[current] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <Icon size={14} />
      {current}
    </span>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2 text-slate-400">
        <Icon size={17} />
        <span className="text-xs font-medium uppercase tracking-wide">
          {label}
        </span>
      </div>

      <p className="mt-2 break-words text-base font-semibold capitalize text-slate-900">
        {value}
      </p>
    </div>
  );
}

export default function EquipmentDetailsClient() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const equipmentId = params.id;

  const { data: session, isPending } = authClient.useSession();

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const ownerId = session?.user?.id;

  const loadEquipment = useCallback(async () => {
    if (!equipmentId) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/equipment/${equipmentId}`,
        {
          method: "GET",
          cache: "no-store",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "Failed to load equipment details"
        );
      }

      if (!result?.data) {
        throw new Error("Equipment information was not found");
      }

      setEquipment(result.data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong";

      setError(message);
    } finally {
      setLoading(false);
    }
  }, [equipmentId]);

  useEffect(() => {
    if (isPending) return;

    if (!ownerId) {
      setLoading(false);
      setError("Please log in to view your equipment.");
      return;
    }

    loadEquipment();
  }, [isPending, ownerId, loadEquipment]);

  async function handleDelete() {
    if (!equipment?._id || !ownerId) return;

    try {
      setDeleting(true);

      const response = await fetch(
        `${API_URL}/equipment/${equipment._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ownerId }),
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "Failed to delete equipment"
        );
      }

      toast.success("Equipment deleted successfully");

      router.push("/owner/dashboard/my-equipment");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to delete equipment"
      );
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  }

  if (isPending || loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={32}
            className="mx-auto animate-spin text-blue-600"
          />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading equipment details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !equipment) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle
            size={42}
            className="mx-auto text-red-500"
          />

          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Unable to load equipment
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "Equipment information could not be found."}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={loadEquipment}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Try Again
            </button>

            <Link
              href="/owner/dashboard/my-equipment"
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Go Back
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-12">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Link
            href="/owner/dashboard/my-equipment"
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
            aria-label="Back to my equipment"
          >
            <ArrowLeft size={19} />
          </Link>

          <div>
            <p className="text-sm font-medium text-blue-600">
              Owner Dashboard / My Equipment
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Equipment Details
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and manage your equipment listing.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={loadEquipment}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <Link
            href={`/owner/dashboard/my-equipment/${equipment._id}/edit`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Pencil size={16} />
            Update Equipment
          </Link>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid items-start gap-6 lg:grid-cols-3">
        {/* LEFT: IMAGE AND DESCRIPTION */}
        <div className="space-y-6 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative bg-slate-100">
              {equipment.image ? (
                <img
                  src={equipment.image}
                  alt={equipment.name}
                  className="h-[300px] w-full object-cover sm:h-[420px]"
                />
              ) : (
                <div className="flex h-[300px] items-center justify-center text-slate-400">
                  <Package size={64} />
                </div>
              )}

              <div className="absolute left-4 top-4">
                <StatusBadge status={equipment.status} />
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <p className="text-sm font-medium text-blue-600">
                    {equipment.category}
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {equipment.name}
                  </h2>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} />
                    {equipment.location}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 px-4 py-3 sm:text-right">
                  <p className="text-xs font-medium text-blue-600">
                    Rental Price
                  </p>

                  <p className="mt-1 text-2xl font-bold text-blue-700">
                    {formatPrice(equipment.price)}
                  </p>

                  <p className="text-xs text-blue-600">
                    Per {equipment.rentalType}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <Info size={18} className="text-blue-600" />
                  Description
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                  {equipment.description || "No description provided."}
                </p>
              </div>
            </div>
          </div>

          {/* SPECIFICATIONS */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="text-lg font-bold text-slate-900">
              Equipment Specifications
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Important information about your equipment.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={Tag}
                label="Category"
                value={equipment.category}
              />

              <InfoCard
                icon={Package}
                label="Condition"
                value={equipment.condition}
              />

              <InfoCard
                icon={Layers}
                label="Available Quantity"
                value={equipment.quantity}
              />

              <InfoCard
                icon={Clock}
                label="Rental Type"
                value={equipment.rentalType}
              />

              <InfoCard
                icon={Info}
                label="Brand"
                value={equipment.brand || "Not provided"}
              />

              <InfoCard
                icon={Package}
                label="Model"
                value={equipment.model || "Not provided"}
              />
            </div>
          </div>

          {/* ADDITIONAL IMAGES */}
          {equipment.additionalImages?.length ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h3 className="text-lg font-bold text-slate-900">
                Additional Images
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {equipment.additionalImages.map((image, index) => (
                  <img
                    key={`${image}-${index}`}
                    src={image}
                    alt={`${equipment.name} image ${index + 1}`}
                    className="h-36 w-full rounded-xl border border-slate-100 object-cover"
                  />
                ))}
              </div>
            </div>
          ) : null}

          {/* RENTAL TERMS */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <ShieldCheck size={20} className="text-blue-600" />
              Rental Terms and Conditions
            </h3>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
              {equipment.terms || "No rental terms have been added."}
            </p>
          </div>
        </div>

        {/* RIGHT: SIDEBAR */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">
              Listing Information
            </h3>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Listing Status
                </p>

                <div className="mt-2">
                  <StatusBadge status={equipment.status} />
                </div>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Date Added
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <CalendarDays size={16} className="text-slate-400" />
                  {formatDate(equipment.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Last Updated
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <CalendarDays size={16} className="text-slate-400" />
                  {formatDate(equipment.updatedAt)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-2 text-blue-700">
              <Info size={19} />
              <h3 className="font-bold">Approval Information</h3>
            </div>

            <p className="mt-3 text-sm leading-6 text-blue-800">
              {equipment.status === "approved"
                ? "Your equipment listing has been approved."
                : equipment.status === "rejected"
                ? "Your equipment listing was rejected. Review the information and contact the administrator if needed."
                : "Your equipment listing is waiting for administrator review. It will become available according to the platform's approval process."}
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">
              Manage Listing
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Update your equipment information or remove this listing.
            </p>

            <div className="mt-5 space-y-3">
              <Link
                href={`/owner/dashboard/my-equipment/${equipment._id}/edit`}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Pencil size={16} />
                Update Equipment
              </Link>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Equipment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DELETE CONFIRMATION */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold text-slate-900">
              Delete Equipment?
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to delete "{equipment.name}"? This
              action cannot be undone.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                disabled={deleting}
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                disabled={deleting}
                onClick={handleDelete}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
