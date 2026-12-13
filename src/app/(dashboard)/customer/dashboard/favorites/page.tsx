
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  Trash2,
  MapPin,
  Tag,
  Loader2,
  Package,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import {
  getFavorites,
  removeFavorite,
  type Favorite,
} from "@/lib/api/favorites";

export default function FavoritesPage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const customerId = session?.user?.id;

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);

  // ==========================================
  // FETCH FAVORITES
  // ==========================================

  const fetchFavorites = useCallback(
    async (showLoading = true) => {
      if (!customerId) {
        setFavorites([]);

        if (showLoading) {
          setLoading(false);
        }

        return;
      }

      try {
        if (showLoading) {
          setLoading(true);
          setError(null);
        }

        // Customer ID is identified by backend authentication.
        const result = await getFavorites();

        setFavorites(result);
      } catch (err) {
        console.error("Fetch favorites error:", err);

        const message =
          err instanceof Error
            ? err.message
            : "Failed to load favorites.";

        if (showLoading) {
          setError(message);
        } else {
          toast.error(
            "Favorite was removed, but refreshing the list failed."
          );
        }
      } finally {
        if (showLoading) {
          setLoading(false);
        }
      }
    },
    [customerId]
  );

  // ==========================================
  // LOAD FAVORITES WHEN SESSION IS READY
  // ==========================================

  useEffect(() => {
    if (sessionLoading) return;

    if (!customerId) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    void fetchFavorites();
  }, [sessionLoading, customerId, fetchFavorites]);

  // ==========================================
  // REMOVE FAVORITE
  // ==========================================

  const handleRemoveFavorite = async (equipmentId: string) => {
    if (!customerId || !equipmentId) {
      toast.error("Unable to identify this favorite.");
      return;
    }

    try {
      setRemovingId(equipmentId);

      // Delete favorite from MongoDB.
      await removeFavorite(equipmentId);

      // Immediately remove it from the UI.
      setFavorites((previous) =>
        previous.filter(
          (favorite) =>
            String(favorite.equipmentId) !== String(equipmentId)
        )
      );

      toast.success("Removed from favorites.");

      // Refresh remaining favorites from the backend.
      await fetchFavorites(false);
    } catch (err) {
      console.error("Remove favorite error:", err);

      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to remove favorite."
      );
    } finally {
      setRemovingId(null);
    }
  };

  // ==========================================
  // SESSION LOADING
  // ==========================================

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-9 w-9 animate-spin text-green-800" />

          <p className="text-sm text-gray-500">
            Loading your favorites...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // LOGIN REQUIRED
  // ==========================================

  if (!customerId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <Heart className="mx-auto mb-4 h-12 w-12 text-gray-300" />

          <h2 className="text-xl font-bold text-gray-900">
            Sign in to view favorites
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please sign in to see your saved equipment.
          </p>

          <Link
            href="/signin"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />

          <h2 className="text-xl font-bold text-gray-900">
            Unable to load favorites
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error}
          </p>

          <button
            type="button"
            onClick={() => void fetchFavorites()}
            className="mt-6 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // EMPTY STATE
  // ==========================================

  if (favorites.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
            <Heart className="h-8 w-8 text-green-800" />
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            No favorites yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            You haven't saved any equipment yet. Explore available
            equipment and add your favorites.
          </p>

          <Link
            href="/equipment"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Explore Equipment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // FAVORITES PAGE
  // ==========================================

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Favorites
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Equipment you've saved for later.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-800">
          <Heart className="h-4 w-4 fill-current" />

          {favorites.length} Saved{" "}
          {favorites.length === 1 ? "Item" : "Items"}
        </div>
      </div>

      {/* Favorites grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {favorites.map((favorite) => {
          const equipment = favorite.equipment;
          const equipmentId = favorite.equipmentId;

          // Skip records without equipment details.
          if (!equipment) return null;

          return (
            <div
              key={favorite._id}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {/* Equipment image */}
              <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                {equipment.image ? (
                  <Image
                    src={equipment.image}
                    alt={equipment.name || "Equipment"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Package className="h-16 w-16 text-gray-300" />
                  </div>
                )}

                {/* Remove favorite */}
                <button
                  type="button"
                  onClick={() =>
                    void handleRemoveFavorite(equipmentId)
                  }
                  disabled={removingId === equipmentId}
                  aria-label="Remove from favorites"
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {removingId === equipmentId ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Trash2 className="h-5 w-5" />
                  )}
                </button>

                {/* Equipment condition */}
                {equipment.condition && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold capitalize text-gray-700 shadow-sm">
                    {equipment.condition}
                  </span>
                )}
              </div>

              {/* Equipment details */}
              <div className="space-y-4 p-5">
                <div>
                  <h2 className="line-clamp-1 text-lg font-bold text-gray-900">
                    {equipment.name}
                  </h2>

                  <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-500">
                    {equipment.description ||
                      "No description available."}
                  </p>
                </div>

                {/* Category and location */}
                <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                  {equipment.category && (
                    <span className="flex items-center gap-1">
                      <Tag className="h-4 w-4" />
                      {equipment.category}
                    </span>
                  )}

                  {equipment.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {equipment.location}
                    </span>
                  )}
                </div>

                {/* Price and details button */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-xl font-bold text-green-800">
                      ৳{Number(equipment.price).toLocaleString("en-BD")}
                    </p>

                    <p className="text-xs capitalize text-gray-500">
                      Per {equipment.rentalType}
                    </p>
                  </div>

                  <Link
                    href={`/equipment/${equipmentId}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Package className="h-4 w-4" />
                  Available quantity: {equipment.quantity ?? 0}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
