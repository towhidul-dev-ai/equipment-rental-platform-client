

// without authetication and jwt

// "use client";

// import { useEffect, useState } from "react";
// import { Heart, Loader2 } from "lucide-react";
// import { toast } from "sonner";
// import { authClient } from "@/lib/auth-client";
// import {
//   addFavorite,
//   checkFavorite,
//   removeFavorite,
// } from "@/lib/api/favorites";

// interface FavoriteButtonProps {
//   equipmentId: string;
// }

// export default function FavoriteButton({
//   equipmentId,
// }: FavoriteButtonProps) {
//   const { data: session, isPending: sessionPending } =
//     authClient.useSession();

//   const [isFavorite, setIsFavorite] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const role = session?.user?.role;

//   useEffect(() => {
//     let active = true;

//     const loadFavoriteStatus = async () => {
//       if (sessionPending) return;

//       if (!session?.user || role !== "customer") {
//         setLoading(false);
//         return;
//       }

//       try {
//         const status = await checkFavorite(equipmentId);

//         if (active) {
//           setIsFavorite(status);
//         }
//       } catch (error) {
//         if (active) {
//           console.error("Favourite status error:", error);
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     };

//     setLoading(true);
//     loadFavoriteStatus();

//     return () => {
//       active = false;
//     };
//   }, [equipmentId, session, sessionPending, role]);

//   const handleToggleFavorite = async () => {
//     if (!session?.user) {
//       toast.error("Please sign in to save favourites.");
//       return;
//     }

//     if (role !== "customer") {
//       toast.error("Only customers can save favourite equipment.");
//       return;
//     }

//     try {
//       setSaving(true);

//       if (isFavorite) {
//         await removeFavorite(equipmentId);
//         setIsFavorite(false);
//         toast.success("Removed from favourites.");
//       } else {
//         await addFavorite(equipmentId);
//         setIsFavorite(true);
//         toast.success("Added to favourites.");
//       }
//     } catch (error) {
//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Something went wrong."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (sessionPending || loading) {
//     return (
//       <button
//         type="button"
//         disabled
//         className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
//       >
//         <Loader2 className="h-4 w-4 animate-spin" />
//         Loading...
//       </button>
//     );
//   }

//   if (session?.user && role !== "customer") {
//     return null;
//   }

//   return (
//     <button
//       type="button"
//       onClick={handleToggleFavorite}
//       disabled={saving}
//       aria-label={
//         isFavorite ? "Remove from favourites" : "Add to favourites"
//       }
//       aria-pressed={isFavorite}
//       className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
//         isFavorite
//           ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
//           : "border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:text-red-600"
//       }`}
//     >
//       {saving ? (
//         <Loader2 className="h-5 w-5 animate-spin" />
//       ) : (
//         <Heart
//           className={`h-5 w-5 ${
//             isFavorite ? "fill-current" : ""
//           }`}
//         />
//       )}

//       {saving
//         ? "Please wait..."
//         : isFavorite
//           ? "Remove Favourite"
//           : "Add to Favourites"}
//     </button>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

import {
  addFavorite,
  checkFavorite,
  removeFavorite,
} from "@/lib/api/favorites";

interface FavoriteButtonProps {
  equipmentId: string;
}

export default function FavoriteButton({
  equipmentId,
}: FavoriteButtonProps) {
  const { data: session, isPending: sessionPending } =
    authClient.useSession();

  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const customerId = session?.user?.id;
  const role = session?.user?.role;

  // Load favourite status
  useEffect(() => {
    let active = true;

    const loadFavoriteStatus = async () => {
      if (sessionPending) return;

      if (!customerId || role !== "customer") {
        setIsFavorite(false);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const status = await checkFavorite(
          equipmentId,
          customerId
        );

        if (active) {
          setIsFavorite(status);
        }
      } catch (error) {
        if (active) {
          console.error("Favourite status error:", error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadFavoriteStatus();

    return () => {
      active = false;
    };
  }, [equipmentId, customerId, role, sessionPending]);

  // Add or remove favourite
  const handleToggleFavorite = async () => {
    if (!customerId) {
      toast.error("Please sign in to save favourites.");
      return;
    }

    if (role !== "customer") {
      toast.error("Only customers can save favourite equipment.");
      return;
    }

    try {
      setSaving(true);

      if (isFavorite) {
        checkFavorite(equipmentId);
        removeFavorite(equipmentId);

        setIsFavorite(false);
        toast.success("Removed from favourites.");
      } else {
        await addFavorite(equipmentId, customerId);

        setIsFavorite(true);
        toast.success("Added to favourites.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (sessionPending || loading) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
      >
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading...
      </button>
    );
  }

  // Only customers can see the favourite button
  if (session?.user && role !== "customer") {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleToggleFavorite}
      disabled={saving}
      aria-label={
        isFavorite
          ? "Remove from favourites"
          : "Add to favourites"
      }
      aria-pressed={isFavorite}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
        isFavorite
          ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
          : "border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:text-red-600"
      }`}
    >
      {saving ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Heart
          className={`h-5 w-5 ${
            isFavorite ? "fill-current" : ""
          }`}
        />
      )}

      {saving
        ? "Please wait..."
        : isFavorite
          ? "Remove Favourite"
          : "Add to Favourites"}
    </button>
  );
}
