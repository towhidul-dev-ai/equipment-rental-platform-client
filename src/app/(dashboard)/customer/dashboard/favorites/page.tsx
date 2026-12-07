
// "use client";

// import { useCallback, useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import {
//   Heart,
//   MapPin,
//   Package,
//   Trash2,
//   ArrowLeft,
//   RefreshCw,
//   AlertCircle,
//   Loader2,
//   ExternalLink,
// } from "lucide-react";
// import { toast } from "sonner";
// import { authClient } from "@/lib/auth-client";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// interface Equipment {
//   _id: string;
//   name: string;
//   description?: string;
//   category?: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   location?: string;
//   image?: string;
//   status?: string;
//   quantity?: number;
//   condition?: string;
// }

// interface Favorite {
//   _id: string;
//   customerId: string;
//   equipmentId: string;
//   equipment?: Equipment;
//   createdAt?: string;
// }

// export default function FavoritesPage() {
//   const { data: session, isPending: sessionLoading } =
//     authClient.useSession();

//   const [favorites, setFavorites] = useState<Favorite[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [removingId, setRemovingId] = useState<string | null>(null);

//   const fetchFavorites = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(`${API_URL}/api/favorites`, {
//         method: "GET",
//         credentials: "include",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Unable to load favorites."
//         );
//       }

//       // Supports either { data: [...] } or { favorites: [...] }
//       const favoriteList = Array.isArray(result)
//         ? result
//         : Array.isArray(result.data)
//           ? result.data
//           : Array.isArray(result.favorites)
//             ? result.favorites
//             : [];

//       setFavorites(favoriteList);
//     } catch (err) {
//       console.error("Fetch favorites error:", err);

//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (!sessionLoading) {
//       if (session?.user) {
//         fetchFavorites();
//       } else {
//         setLoading(false);
//       }
//     }
//   }, [session, sessionLoading, fetchFavorites]);

//   const removeFavorite = async (equipmentId: string) => {
//     try {
//       setRemovingId(equipmentId);

//       const response = await fetch(
//         `${API_URL}/api/favorites/${equipmentId}`,
//         {
//           method: "DELETE",
//           credentials: "include",
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Unable to remove favorite."
//         );
//       }

//       setFavorites((previous) =>
//         previous.filter((favorite) => {
//           const id =
//             favorite.equipment?._id ||
//             favorite.equipmentId;

//           return id !== equipmentId;
//         })
//       );

//       toast.success("Removed from favorites.");
//     } catch (err) {
//       console.error("Remove favorite error:", err);

//       toast.error(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setRemovingId(null);
//     }
//   };

//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: "USD",
//       maximumFractionDigits: 2,
//     }).format(price);
//   };

//   // ==========================================
//   // SESSION LOADING
//   // ==========================================

//   if (sessionLoading || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <div className="text-center">
//           <Loader2 className="mx-auto h-10 w-10 animate-spin text-blue-600" />
//           <p className="mt-3 text-sm text-gray-500">
//             Loading your favorites...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ==========================================
//   // LOGIN REQUIRED
//   // ==========================================

//   if (!session?.user) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
//         <Heart className="mb-4 h-14 w-14 text-gray-300" />

//         <h2 className="text-2xl font-bold text-gray-900">
//           Login Required
//         </h2>

//         <p className="mt-2 text-gray-500">
//           Please log in to view your favorite equipment.
//         </p>

//         <Link
//           href="/login"
//           className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
//         >
//           Login
//         </Link>
//       </div>
//     );
//   }

//   // ==========================================
//   // ERROR STATE
//   // ==========================================

//   if (error) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
//         <AlertCircle className="mb-4 h-12 w-12 text-red-500" />

//         <h2 className="text-xl font-bold">
//           Unable to load favorites
//         </h2>

//         <p className="mt-2 text-sm text-gray-500">
//           {error}
//         </p>

//         <button
//           onClick={fetchFavorites}
//           className="mt-5 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
//         >
//           <RefreshCw className="h-4 w-4" />
//           Try Again
//         </button>
//       </div>
//     );
//   }

//   // ==========================================
//   // MAIN PAGE
//   // ==========================================

//   return (
//     <div className="space-y-7 p-4 md:p-6 lg:p-8">

//       {/* HEADER */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <Link
//             href="/customer/dashboard"
//             className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Dashboard
//           </Link>

//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-red-50 p-3">
//               <Heart className="h-7 w-7 fill-red-500 text-red-500" />
//             </div>

//             <div>
//               <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
//                 My Favorites
//               </h1>

//               <p className="mt-1 text-sm text-gray-500">
//                 Your saved equipment in one place.
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="rounded-xl border bg-white px-5 py-3 shadow-sm">
//           <p className="text-sm text-gray-500">
//             Saved Equipment
//           </p>

//           <p className="text-2xl font-bold text-gray-900">
//             {favorites.length}
//           </p>
//         </div>
//       </div>

//       {/* EMPTY STATE */}
//       {favorites.length === 0 ? (
//         <div className="rounded-2xl border border-dashed bg-white px-6 py-16 text-center">
//           <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
//             <Heart className="h-10 w-10 text-red-400" />
//           </div>

//           <h2 className="text-xl font-bold text-gray-900">
//             No Favorites Yet
//           </h2>

//           <p className="mx-auto mt-2 max-w-md text-gray-500">
//             You haven't saved any equipment yet. Explore our
//             equipment collection and add your favorite items.
//           </p>

//           <Link
//             href="/equipment"
//             className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
//           >
//             <Package className="h-5 w-5" />
//             Explore Equipment
//           </Link>
//         </div>
//       ) : (
//         <>
//           {/* EQUIPMENT GRID */}
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

//             {favorites.map((favorite) => {
//               const equipment = favorite.equipment;

//               if (!equipment) return null;

//               const equipmentId = equipment._id;

//               return (
//                 <div
//                   key={favorite._id || equipmentId}
//                   className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
//                 >
//                   {/* IMAGE */}
//                   <div className="relative h-52 bg-gray-100">
//                     {equipment.image ? (
//                       <Image
//                         src={equipment.image}
//                         alt={equipment.name}
//                         fill
//                         unoptimized
//                         className="object-cover transition duration-500 group-hover:scale-105"
//                       />
//                     ) : (
//                       <div className="flex h-full items-center justify-center">
//                         <Package className="h-16 w-16 text-gray-300" />
//                       </div>
//                     )}

//                     {/* FAVORITE BUTTON */}
//                     <button
//                       onClick={() => removeFavorite(equipmentId)}
//                       disabled={removingId === equipmentId}
//                       aria-label="Remove from favorites"
//                       className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-red-50 disabled:opacity-50"
//                     >
//                       {removingId === equipmentId ? (
//                         <Loader2 className="h-5 w-5 animate-spin text-red-500" />
//                       ) : (
//                         <Heart className="h-5 w-5 fill-red-500 text-red-500" />
//                       )}
//                     </button>

//                     {/* CATEGORY */}
//                     {equipment.category && (
//                       <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-700 shadow">
//                         {equipment.category}
//                       </span>
//                     )}
//                   </div>

//                   {/* DETAILS */}
//                   <div className="space-y-4 p-5">
//                     <div>
//                       <h2 className="line-clamp-1 text-lg font-bold text-gray-900">
//                         {equipment.name}
//                       </h2>

//                       {equipment.description && (
//                         <p className="mt-1 line-clamp-2 text-sm text-gray-500">
//                           {equipment.description}
//                         </p>
//                       )}
//                     </div>

//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="text-xs text-gray-500">
//                           Rental Price
//                         </p>

//                         <p className="text-xl font-bold text-blue-600">
//                           {formatPrice(equipment.price)}
//                           <span className="ml-1 text-xs font-normal text-gray-500">
//                             / {equipment.rentalType}
//                           </span>
//                         </p>
//                       </div>

//                       <div className="rounded-lg bg-blue-50 p-3">
//                         <Package className="h-6 w-6 text-blue-600" />
//                       </div>
//                     </div>

//                     {equipment.location && (
//                       <div className="flex items-center gap-2 text-sm text-gray-500">
//                         <MapPin className="h-4 w-4 shrink-0" />
//                         <span className="line-clamp-1">
//                           {equipment.location}
//                         </span>
//                       </div>
//                     )}

//                     <div className="flex gap-2 border-t pt-4">
//                       <Link
//                         href={`/equipment/${equipmentId}`}
//                         className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
//                       >
//                         View Details
//                         <ExternalLink className="h-4 w-4" />
//                       </Link>

//                       <button
//                         onClick={() => removeFavorite(equipmentId)}
//                         disabled={removingId === equipmentId}
//                         className="flex items-center justify-center rounded-lg border border-red-200 px-3 py-2.5 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
//                         aria-label="Remove favorite"
//                       >
//                         <Trash2 className="h-5 w-5" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }



"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  MapPin,
  Package,
  Trash2,
  ArrowLeft,
  RefreshCw,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api/apiFetch";

interface Equipment {
  _id: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  location?: string;
  image?: string;
  status?: string;
  quantity?: number;
  condition?: string;
}

interface Favorite {
  _id: string;
  customerId: string;
  equipmentId: string;
  equipment?: Equipment;
  createdAt?: string;
}

export default function FavoritesPage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  // ==========================================
  // FETCH FAVORITES
  // ==========================================

  const fetchFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiFetch("/api/favorites", {
        method: "GET",
        cache: "no-store",
      });

      const favoriteList = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
          ? result.data
          : Array.isArray(result.favorites)
            ? result.favorites
            : [];

      setFavorites(favoriteList);
    } catch (err) {
      console.error("Fetch favorites error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================
  // SESSION CHECK
  // ==========================================

  useEffect(() => {
    if (sessionLoading) return;

    if (session?.user) {
      fetchFavorites();
    } else {
      setLoading(false);
      setFavorites([]);
    }
  }, [session, sessionLoading, fetchFavorites]);

  // ==========================================
  // REMOVE FAVORITE
  // ==========================================

  const removeFavorite = async (equipmentId: string) => {
    try {
      setRemovingId(equipmentId);

      await apiFetch(`/api/favorites/${equipmentId}`, {
        method: "DELETE",
      });

      setFavorites((previous) =>
        previous.filter((favorite) => {
          const id =
            favorite.equipment?._id ||
            favorite.equipmentId;

          return id !== equipmentId;
        })
      );

      toast.success("Removed from favorites.");
    } catch (err) {
      console.error("Remove favorite error:", err);

      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setRemovingId(null);
    }
  };

  // ==========================================
  // FORMAT PRICE
  // ==========================================

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(price);
  };

  // ==========================================
  // SESSION LOADING
  // ==========================================

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-blue-600" />
          <p className="mt-3 text-sm text-gray-500">
            Loading your favorites...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // LOGIN REQUIRED
  // ==========================================

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <Heart className="mb-4 h-14 w-14 text-gray-300" />

        <h2 className="text-2xl font-bold text-gray-900">
          Login Required
        </h2>

        <p className="mt-2 text-gray-500">
          Please log in to view your favorite equipment.
        </p>

        <Link
          href="/login"
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <AlertCircle className="mb-4 h-12 w-12 text-red-500" />

        <h2 className="text-xl font-bold">
          Unable to load favorites
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error}
        </p>

        <button
          onClick={fetchFavorites}
          className="mt-5 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      </div>
    );
  }

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <div className="space-y-7 p-4 md:p-6 lg:p-8">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/customer/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-50 p-3">
              <Heart className="h-7 w-7 fill-red-500 text-red-500" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                My Favorites
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Your saved equipment in one place.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white px-5 py-3 shadow-sm">
          <p className="text-sm text-gray-500">
            Saved Equipment
          </p>

          <p className="text-2xl font-bold text-gray-900">
            {favorites.length}
          </p>
        </div>
      </div>

      {/* EMPTY STATE */}
      {favorites.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
            <Heart className="h-10 w-10 text-red-400" />
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            No Favorites Yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-gray-500">
            You haven't saved any equipment yet. Explore our
            equipment collection and add your favorite items.
          </p>

          <Link
            href="/equipment"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Package className="h-5 w-5" />
            Explore Equipment
          </Link>
        </div>
      ) : (
        <>
          {/* EQUIPMENT GRID */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

            {favorites.map((favorite) => {
              const equipment = favorite.equipment;

              if (!equipment) return null;

              const equipmentId = equipment._id;

              return (
                <div
                  key={favorite._id || equipmentId}
                  className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* IMAGE */}
                  <div className="relative h-52 bg-gray-100">
                    {equipment.image ? (
                      <Image
                        src={equipment.image}
                        alt={equipment.name}
                        fill
                        unoptimized
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package className="h-16 w-16 text-gray-300" />
                      </div>
                    )}

                    {/* FAVORITE BUTTON */}
                    <button
                      onClick={() => removeFavorite(equipmentId)}
                      disabled={removingId === equipmentId}
                      aria-label="Remove from favorites"
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-red-50 disabled:opacity-50"
                    >
                      {removingId === equipmentId ? (
                        <Loader2 className="h-5 w-5 animate-spin text-red-500" />
                      ) : (
                        <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                      )}
                    </button>

                    {/* CATEGORY */}
                    {equipment.category && (
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-700 shadow">
                        {equipment.category}
                      </span>
                    )}
                  </div>

                  {/* DETAILS */}
                  <div className="space-y-4 p-5">
                    <div>
                      <h2 className="line-clamp-1 text-lg font-bold text-gray-900">
                        {equipment.name}
                      </h2>

                      {equipment.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                          {equipment.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">
                          Rental Price
                        </p>

                        <p className="text-xl font-bold text-blue-600">
                          {formatPrice(equipment.price)}
                          <span className="ml-1 text-xs font-normal text-gray-500">
                            / {equipment.rentalType}
                          </span>
                        </p>
                      </div>

                      <div className="rounded-lg bg-blue-50 p-3">
                        <Package className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>

                    {equipment.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="line-clamp-1">
                          {equipment.location}
                        </span>
                      </div>
                    )}

                    <div className="flex gap-2 border-t pt-4">
                      <Link
                        href={`/equipment/${equipmentId}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                      >
                        View Details
                        <ExternalLink className="h-4 w-4" />
                      </Link>

                      <button
                        onClick={() => removeFavorite(equipmentId)}
                        disabled={removingId === equipmentId}
                        className="flex items-center justify-center rounded-lg border border-red-200 px-3 py-2.5 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                        aria-label="Remove favorite"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
