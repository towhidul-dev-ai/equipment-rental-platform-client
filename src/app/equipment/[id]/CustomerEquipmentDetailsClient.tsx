
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Package,
  CalendarDays,
  Truck,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import type {
  FeaturedEquipment,
} from "@/lib/api/featured-equipment";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function CustomerEquipmentDetailsClient() {
  const params = useParams();
  const router = useRouter();

  const equipmentId = params.id as string;

  const { data: session, isPending } = authClient.useSession();

  const [equipment, setEquipment] =
    useState<FeaturedEquipment | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    if (!equipmentId) return;

    let active = true;

    const fetchEquipmentDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/equipment/${equipmentId}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to load equipment details."
          );
        }

        const item: FeaturedEquipment = result.data;

        if (item.status !== "approved") {
          throw new Error(
            "This equipment is currently unavailable."
          );
        }

        if (active) {
          setEquipment(item);
          setActiveImage(
            item.image || item.additionalImages?.[0] || ""
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load equipment details."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchEquipmentDetails();

    return () => {
      active = false;
    };
  }, [equipmentId]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-BD").format(price || 0);
  };

  const handleBooking = () => {
    if (!session?.user?.id) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(
          `/equipment/${equipmentId}`
        )}`
      );
      return;
    }

    // Booking functionality will be connected in the next step.
    alert("Equipment details loaded. Booking will be available soon.");
  };

  const allImages = [
    equipment?.image,
    ...(equipment?.additionalImages || []),
  ].filter((image): image is string => Boolean(image));

  if (loading || isPending) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="h-8 w-8 animate-spin text-green-600" />
          <p className="text-sm font-medium text-slate-600">
            Loading equipment details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !equipment) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
            <AlertCircle className="h-7 w-7 text-red-500" />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            Equipment Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "This equipment could not be found."}
          </p>

          <Link
            href="/customer-dashboard/my-rentals"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <ArrowLeft size={16} />
            Browse Equipment
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back navigation */}
        <Link
          href="/#featured-equipment"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Equipment
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Images */}
          <div>
            <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm sm:h-[450px]">
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={equipment.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-slate-400">
                  <Package size={56} />
                  <span className="text-sm">No image available</span>
                </div>
              )}

              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-xs font-semibold text-white shadow">
                <CheckCircle2 size={14} />
                Approved Equipment
              </div>
            </div>

            {/* Image thumbnails */}
            {allImages.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {allImages.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      activeImage === image
                        ? "border-green-600"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${equipment.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Equipment information */}
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                {equipment.category}
              </span>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                {equipment.condition}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {equipment.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-slate-500">
              <MapPin size={18} className="text-green-600" />
              <span className="text-sm">{equipment.location}</span>
            </div>

            {/* Price */}
            <div className="mt-7 rounded-2xl border border-green-100 bg-green-50 p-5">
              <p className="text-sm font-medium text-slate-600">
                Rental Price
              </p>

              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-green-700">
                  ৳{formatPrice(equipment.price)}
                </span>
                <span className="text-sm capitalize text-slate-500">
                  / {equipment.rentalType}
                </span>
              </div>
            </div>

            {/* Quick information */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-2 text-green-600">
                  <Package size={19} />
                  <span className="text-xs font-medium text-slate-500">
                    Available Quantity
                  </span>
                </div>
                <p className="text-xl font-bold text-slate-900">
                  {equipment.quantity}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-2 text-green-600">
                  <CalendarDays size={19} />
                  <span className="text-xs font-medium text-slate-500">
                    Rental Type
                  </span>
                </div>
                <p className="text-xl font-bold capitalize text-slate-900">
                  {equipment.rentalType}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-2 text-green-600">
                  <Truck size={19} />
                  <span className="text-xs font-medium text-slate-500">
                    Brand
                  </span>
                </div>
                <p className="text-base font-bold text-slate-900">
                  {equipment.brand || "Not specified"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-2 text-green-600">
                  <ShieldCheck size={19} />
                  <span className="text-xs font-medium text-slate-500">
                    Model
                  </span>
                </div>
                <p className="text-base font-bold text-slate-900">
                  {equipment.model || "Not specified"}
                </p>
              </div>
            </div>

            {/* Booking action */}
            <div className="mt-7">
              <button
                type="button"
                onClick={handleBooking}
                disabled={equipment.quantity <= 0}
                className="w-full rounded-xl bg-green-600 px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {equipment.quantity <= 0
                  ? "Currently Unavailable"
                  : session?.user?.id
                    ? "Proceed to Booking"
                    : "Login to Book"}
              </button>

              <p className="mt-3 text-center text-xs text-slate-500">
                {session?.user?.id
                  ? "You are logged in. Booking functionality will be available soon."
                  : "Please log in to continue with your rental booking."}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Equipment Description
          </h2>

          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
            {equipment.description || "No description provided."}
          </p>
        </section>

        {/* Terms and conditions */}
        {equipment.terms && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Rental Terms & Conditions
            </h2>

            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
              {equipment.terms}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
