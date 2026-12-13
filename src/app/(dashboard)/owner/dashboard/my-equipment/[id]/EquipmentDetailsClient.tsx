




// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   Package,
//   Plus,
//   Search,
//   RefreshCw,
//   MapPin,
//   CalendarDays,
//   Pencil,
//   Trash2,
//   Eye,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   AlertCircle,
//   Filter,
//   Layers,
// } from "lucide-react";
// import { toast } from "sonner";

// import { authClient } from "@/lib/auth-client";
// import {
//   getMyEquipment,
//   deleteEquipment,
//   type Equipment,
//   type EquipmentStatus,
// } from "@/lib/api/owner";

// // ==========================================
// // HELPERS
// // ==========================================

// function formatPrice(price: number) {
//   return new Intl.NumberFormat("en-BD", {
//     style: "currency",
//     currency: "BDT",
//     maximumFractionDigits: 0,
//   }).format(price || 0);
// }

// function formatDate(date?: string) {
//   if (!date) return "Not available";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) {
//     return "Not available";
//   }

//   return parsed.toLocaleDateString("en-BD", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function StatusBadge({ status }: { status: EquipmentStatus }) {
//   const styles = {
//     pending: "bg-amber-50 text-amber-700 border-amber-200",
//     approved: "bg-green-50 text-green-700 border-green-200",
//     rejected: "bg-red-50 text-red-700 border-red-200",
//   };

//   const icons = {
//     pending: Clock,
//     approved: CheckCircle2,
//     rejected: XCircle,
//   };

//   const Icon = icons[status] || Clock;

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${styles[status]}`}
//     >
//       <Icon size={14} />
//       {status}
//     </span>
//   );
// }

// // ==========================================
// // MAIN COMPONENT
// // ==========================================

// export default function MyEquipmentPage() {
//   const router = useRouter();

//   const { data: session, isPending } = authClient.useSession();

//   const [equipment, setEquipment] = useState<Equipment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState<
//     EquipmentStatus | "all"
//   >("all");

//   const [refreshing, setRefreshing] = useState(false);
//   const [deletingId, setDeletingId] = useState<string | null>(null);
//   const [deleteTarget, setDeleteTarget] = useState<Equipment | null>(null);

//   // ==========================================
//   // LOAD OWNER EQUIPMENT
//   // ==========================================

//   const loadEquipment = useCallback(async () => {
//     try {
//       setError("");
//       setRefreshing(true);

//       const result = await getMyEquipment();

//       if (!result.success) {
//         throw new Error("Unable to load your equipment.");
//       }

//       // Includes pending, approved and rejected listings.
//       setEquipment(Array.isArray(result.data) ? result.data : []);
//     } catch (err) {
//       const message =
//         err instanceof Error
//           ? err.message
//           : "Failed to load your equipment.";

//       setError(message);
//       toast.error(message);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   // ==========================================
//   // AUTHENTICATION
//   // ==========================================

//   useEffect(() => {
//     if (isPending) return;

//     if (!session?.user) {
//       router.replace("/signin");
//       return;
//     }

//     if (session.user.role !== "owner") {
//       toast.error("Only owner accounts can access this page.");
//       router.replace("/");
//       return;
//     }

//     loadEquipment();
//   }, [isPending, session, router, loadEquipment]);

//   // ==========================================
//   // FILTER EQUIPMENT
//   // ==========================================

//   const filteredEquipment = useMemo(() => {
//     return equipment.filter((item) => {
//       const matchesSearch =
//         item.name.toLowerCase().includes(search.toLowerCase()) ||
//         item.category.toLowerCase().includes(search.toLowerCase()) ||
//         item.location.toLowerCase().includes(search.toLowerCase());

//       const matchesStatus =
//         statusFilter === "all" || item.status === statusFilter;

//       return matchesSearch && matchesStatus;
//     });
//   }, [equipment, search, statusFilter]);

//   // ==========================================
//   // STATISTICS
//   // ==========================================

//   const stats = useMemo(() => {
//     return {
//       total: equipment.length,
//       pending: equipment.filter((item) => item.status === "pending").length,
//       approved: equipment.filter((item) => item.status === "approved").length,
//       rejected: equipment.filter((item) => item.status === "rejected").length,
//     };
//   }, [equipment]);

//   // ==========================================
//   // DELETE EQUIPMENT
//   // ==========================================

//   async function handleDelete() {
//     if (!deleteTarget?._id) return;

//     try {
//       setDeletingId(deleteTarget._id);

//       await deleteEquipment(deleteTarget._id);

//       setEquipment((previous) =>
//         previous.filter((item) => item._id !== deleteTarget._id)
//       );

//       toast.success("Equipment deleted successfully.");
//       setDeleteTarget(null);
//     } catch (err) {
//       toast.error(
//         err instanceof Error
//           ? err.message
//           : "Unable to delete equipment."
//       );
//     } finally {
//       setDeletingId(null);
//     }
//   }

//   // ==========================================
//   // LOADING
//   // ==========================================

//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-[65vh] items-center justify-center">
//         <div className="text-center">
//           <RefreshCw
//             size={34}
//             className="mx-auto animate-spin text-[#14532D]"
//           />
//           <p className="mt-4 text-sm font-medium text-slate-500">
//             Loading your equipment...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ==========================================
//   // PAGE
//   // ==========================================

//   return (
//     <div className="mx-auto max-w-7xl space-y-7 pb-12">

//       {/* HEADER */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <p className="text-sm font-semibold text-[#14532D]">
//             Owner Dashboard
//           </p>

//           <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
//             My Equipment
//           </h1>

//           <p className="mt-2 text-sm text-slate-500">
//             Manage your equipment listings and track their approval status.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-3">
//           <button
//             onClick={loadEquipment}
//             disabled={refreshing}
//             className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
//           >
//             <RefreshCw
//               size={16}
//               className={refreshing ? "animate-spin" : ""}
//             />
//             Refresh
//           </button>

//           <Link
//             href="/owner/dashboard/add-equipment"
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800"
//           >
//             <Plus size={18} />
//             Add Equipment
//           </Link>
//         </div>
//       </div>

//       {/* ERROR */}
//       {error && (
//         <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-center gap-3">
//             <AlertCircle className="shrink-0 text-red-600" size={20} />
//             <p className="text-sm text-red-700">{error}</p>
//           </div>

//           <button
//             onClick={loadEquipment}
//             className="text-sm font-semibold text-red-700 underline"
//           >
//             Try again
//           </button>
//         </div>
//       )}

//       {/* STATISTICS */}
//       <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//           <div className="flex items-center justify-between">
//             <div className="rounded-xl bg-green-50 p-3 text-[#14532D]">
//               <Package size={21} />
//             </div>
//             <span className="text-xs font-medium text-slate-400">
//               All listings
//             </span>
//           </div>

//           <p className="mt-4 text-3xl font-bold text-slate-900">
//             {stats.total}
//           </p>
//           <p className="mt-1 text-sm text-slate-500">
//             Total Equipment
//           </p>
//         </div>

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//           <div className="flex items-center justify-between">
//             <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
//               <Clock size={21} />
//             </div>
//             <span className="text-xs font-medium text-slate-400">
//               Under review
//             </span>
//           </div>

//           <p className="mt-4 text-3xl font-bold text-slate-900">
//             {stats.pending}
//           </p>
//           <p className="mt-1 text-sm text-slate-500">
//             Pending
//           </p>
//         </div>

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//           <div className="flex items-center justify-between">
//             <div className="rounded-xl bg-green-50 p-3 text-green-600">
//               <CheckCircle2 size={21} />
//             </div>
//             <span className="text-xs font-medium text-slate-400">
//               Published
//             </span>
//           </div>

//           <p className="mt-4 text-3xl font-bold text-slate-900">
//             {stats.approved}
//           </p>
//           <p className="mt-1 text-sm text-slate-500">
//             Approved
//           </p>
//         </div>

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//           <div className="flex items-center justify-between">
//             <div className="rounded-xl bg-red-50 p-3 text-red-600">
//               <XCircle size={21} />
//             </div>
//             <span className="text-xs font-medium text-slate-400">
//               Not approved
//             </span>
//           </div>

//           <p className="mt-4 text-3xl font-bold text-slate-900">
//             {stats.rejected}
//           </p>
//           <p className="mt-1 text-sm text-slate-500">
//             Rejected
//           </p>
//         </div>
//       </div>

//       {/* SEARCH AND FILTER */}
//       <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//         <div className="flex flex-col gap-4 md:flex-row">

//           <div className="relative flex-1">
//             <Search
//               size={19}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               type="text"
//               placeholder="Search equipment, category or location..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-green-100"
//             />
//           </div>

//           <div className="relative md:w-56">
//             <Filter
//               size={17}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <select
//               value={statusFilter}
//               onChange={(e) =>
//                 setStatusFilter(e.target.value as EquipmentStatus | "all")
//               }
//               className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none focus:border-[#14532D]"
//             >
//               <option value="all">All Status</option>
//               <option value="pending">Pending</option>
//               <option value="approved">Approved</option>
//               <option value="rejected">Rejected</option>
//             </select>
//           </div>
//         </div>

//         <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
//           <span>
//             Showing {filteredEquipment.length} of {equipment.length} equipment
//           </span>

//           {(search || statusFilter !== "all") && (
//             <button
//               onClick={() => {
//                 setSearch("");
//                 setStatusFilter("all");
//               }}
//               className="font-semibold text-[#14532D] hover:underline"
//             >
//               Clear filters
//             </button>
//           )}
//         </div>
//       </div>

//       {/* EQUIPMENT LIST */}
//       {filteredEquipment.length === 0 ? (
//         <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-[#14532D]">
//             {equipment.length === 0 ? (
//               <Package size={30} />
//             ) : (
//               <Search size={30} />
//             )}
//           </div>

//           <h2 className="mt-5 text-xl font-bold text-slate-900">
//             {equipment.length === 0
//               ? "No equipment added yet"
//               : "No matching equipment found"}
//           </h2>

//           <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
//             {equipment.length === 0
//               ? "Start listing your equipment on Rentora. Your new listings will appear here, including those waiting for approval."
//               : "Try changing your search keyword or selecting another status."}
//           </p>

//           {equipment.length === 0 ? (
//             <Link
//               href="/owner/dashboard/add-equipment"
//               className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
//             >
//               <Plus size={18} />
//               Add Your First Equipment
//             </Link>
//           ) : (
//             <button
//               onClick={() => {
//                 setSearch("");
//                 setStatusFilter("all");
//               }}
//               className="mt-6 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//             >
//               Clear Filters
//             </button>
//           )}
//         </div>
//       ) : (
//         <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
//           {filteredEquipment.map((item) => (
//             <div
//               key={item._id}
//               className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
//             >
//               {/* IMAGE */}
//               <div className="relative h-52 overflow-hidden bg-slate-100">
//                 {item.image ? (
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                   />
//                 ) : (
//                   <div className="flex h-full items-center justify-center text-slate-400">
//                     <Package size={48} />
//                   </div>
//                 )}

//                 <div className="absolute left-3 top-3">
//                   <StatusBadge status={item.status || "pending"} />
//                 </div>

//                 <div className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-3 py-2 shadow-sm">
//                   <p className="text-sm font-bold text-[#14532D]">
//                     {formatPrice(item.price)}
//                     <span className="ml-1 text-xs font-medium text-slate-500">
//                       / {item.rentalType}
//                     </span>
//                   </p>
//                 </div>
//               </div>

//               {/* CONTENT */}
//               <div className="space-y-4 p-5">
//                 <div>
//                   <p className="text-xs font-semibold uppercase tracking-wide text-[#14532D]">
//                     {item.category}
//                   </p>

//                   <h3 className="mt-1 line-clamp-1 text-lg font-bold text-slate-900">
//                     {item.name}
//                   </h3>

//                   <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
//                     <MapPin size={15} />
//                     <span className="line-clamp-1">{item.location}</span>
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
//                   <div>
//                     <p className="text-xs text-slate-400">
//                       Quantity
//                     </p>
//                     <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
//                       <Layers size={15} className="text-slate-400" />
//                       {item.quantity}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="text-xs text-slate-400">
//                       Date Added
//                     </p>
//                     <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
//                       <CalendarDays size={15} className="text-slate-400" />
//                       {formatDate(item.createdAt)}
//                     </p>
//                   </div>
//                 </div>

//                 {/* STATUS MESSAGE */}
//                 <p className="min-h-10 text-xs leading-5 text-slate-500">
//                   {item.status === "pending"
//                     ? "Your listing is waiting for administrator approval."
//                     : item.status === "approved"
//                       ? "Your equipment listing has been approved."
//                       : "Your equipment listing has been rejected."}
//                 </p>

//                 {/* ACTIONS */}
//                 <div className="flex gap-2">
//                   <Link
//                     href={`/owner/dashboard/my-equipment/${item._id}`}
//                     className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#14532D] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
//                   >
//                     <Eye size={16} />
//                     View
//                   </Link>

//                   <Link
//                     href={`/owner/dashboard/my-equipment/${item._id}`}
//                     className="flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-slate-600 transition hover:bg-slate-50"
//                     title="Edit equipment"
//                   >
//                     <Pencil size={17} />
//                   </Link>

//                   <button
//                     onClick={() => setDeleteTarget(item)}
//                     className="flex items-center justify-center rounded-xl border border-red-200 px-3 py-2.5 text-red-600 transition hover:bg-red-50"
//                     title="Delete equipment"
//                   >
//                     <Trash2 size={17} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* DELETE CONFIRMATION MODAL */}
//       {deleteTarget && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
//           <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
//               <Trash2 size={25} />
//             </div>

//             <h2 className="mt-4 text-center text-xl font-bold text-slate-900">
//               Delete Equipment?
//             </h2>

//             <p className="mt-2 text-center text-sm leading-6 text-slate-500">
//               Are you sure you want to delete{" "}
//               <strong className="text-slate-800">
//                 {deleteTarget.name}
//               </strong>
//               ? This action cannot be undone.
//             </p>

//             <div className="mt-6 flex gap-3">
//               <button
//                 onClick={() => setDeleteTarget(null)}
//                 disabled={!!deletingId}
//                 className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleDelete}
//                 disabled={!!deletingId}
//                 className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
//               >
//                 {deletingId ? (
//                   <RefreshCw size={16} className="animate-spin" />
//                 ) : (
//                   <Trash2 size={16} />
//                 )}
//                 {deletingId ? "Deleting..." : "Delete"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import type { ReactNode } from "react";

import {
  ArrowLeft,
  MapPin,
  Package,
  CalendarDays,
  Tag,
  Pencil,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import {
  getOwnerEquipmentDetails,
  type Equipment,
} from "@/lib/api/owner";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function EquipmentDetailsClient() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const equipmentId = params.id;

  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const ownerId = session?.user?.id;

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH EQUIPMENT DETAILS
  // ==========================================

  useEffect(() => {
    if (sessionLoading) return;

    if (!ownerId) {
      router.replace("/signin");
      return;
    }

    if (session?.user?.role !== "owner") {
      router.replace("/");
      return;
    }

    if (!equipmentId) {
      setError("Equipment ID is missing.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchDetails() {
      try {
        setLoading(true);
        setError("");

        console.log("[EQUIPMENT DETAILS] Requested ID:", equipmentId);

        // IMPORTANT:
        // Pass only equipmentId, not ownerId.
        const response = await getOwnerEquipmentDetails(equipmentId);

        console.log("[EQUIPMENT DETAILS] API response:", response);

        if (!response.success || !response.data) {
          throw new Error(
            response.message || "Equipment not found."
          );
        }

        if (!cancelled) {
          setEquipment(response.data);
        }
      } catch (err) {
        console.error("[EQUIPMENT DETAILS] Error:", err);

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load equipment details."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchDetails();

    return () => {
      cancelled = true;
    };
  }, [
    ownerId,
    sessionLoading,
    session?.user?.role,
    equipmentId,
    router,
  ]);

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto h-9 w-9 animate-spin text-[#14532D]" />

          <p className="mt-3 text-sm text-slate-500">
            Loading equipment details...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error || !equipment) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <div className="rounded-2xl bg-red-50 p-4">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Equipment not found
        </h2>

        <p className="mt-2 max-w-md text-sm text-red-500">
          {error || "This equipment could not be found."}
        </p>

        <Link
          href="/owner/dashboard/my-equipment"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          <ArrowLeft size={16} />
          Back to My Equipment
        </Link>
      </div>
    );
  }

  // ==========================================
  // STATUS STYLES
  // ==========================================

  const statusStyles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  const status = equipment.status || "pending";

  const formattedDate = equipment.createdAt
    ? new Date(equipment.createdAt).toLocaleDateString("en-BD", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Not available";

  // ==========================================
  // DETAILS PAGE
  // ==========================================

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/owner/dashboard/my-equipment"
            className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-[#14532D]"
          >
            <ArrowLeft size={16} />
            Back to My Equipment
          </Link>

          <h1 className="text-2xl font-bold text-slate-900">
            Equipment Details
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View the complete information about your equipment.
          </p>
        </div>

        <Link
          href={`/owner/dashboard/my-equipment?edit=${equipment._id}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          <Pencil size={16} />
          Edit Equipment
        </Link>
      </div>

      {/* MAIN DETAILS */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* EQUIPMENT IMAGE */}
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-white sm:min-h-[420px]">
          {equipment.image ? (
            <Image
              src={equipment.image}
              alt={equipment.name}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[320px] items-center justify-center bg-slate-100">
              <Package className="h-16 w-16 text-slate-400" />
            </div>
          )}
        </div>

        {/* EQUIPMENT SUMMARY */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#14532D]">
                {equipment.category}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                {equipment.name}
              </h2>
            </div>

            <span
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                statusStyles[status] ||
                "bg-slate-100 text-slate-700"
              }`}
            >
              {status}
            </span>
          </div>

          <p className="text-sm leading-7 text-slate-600">
            {equipment.description || "No description available."}
          </p>

          <div className="my-6 border-t border-slate-100" />

          <div className="space-y-5">
            <DetailRow
              icon={<Tag size={18} />}
              label="Rental Price"
              value={`৳${Number(equipment.price).toLocaleString("en-BD")} / ${equipment.rentalType}`}
            />

            <DetailRow
              icon={<Package size={18} />}
              label="Available Quantity"
              value={String(equipment.quantity)}
            />

            <DetailRow
              icon={<MapPin size={18} />}
              label="Location"
              value={equipment.location || "Not specified"}
            />

            <DetailRow
              icon={<CalendarDays size={18} />}
              label="Listed On"
              value={formattedDate}
            />
          </div>
        </div>
      </div>

      {/* ADDITIONAL INFORMATION */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* EQUIPMENT INFORMATION */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-5 text-lg font-bold text-slate-900">
            Equipment Information
          </h3>

          <div className="space-y-5">
            <DetailRow
              label="Brand"
              value={equipment.brand || "Not specified"}
            />

            <DetailRow
              label="Model"
              value={equipment.model || "Not specified"}
            />

            <DetailRow
              label="Condition"
              value={equipment.condition}
            />

            <DetailRow
              label="Rental Type"
              value={equipment.rentalType}
            />

            <DetailRow
              label="Category"
              value={equipment.category}
            />
          </div>
        </section>

        {/* RENTAL TERMS */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-5 text-lg font-bold text-slate-900">
            Rental Terms
          </h3>

          <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
            {equipment.terms ||
              "No additional rental terms provided."}
          </p>
        </section>
      </div>

    </div>
  );
}

// ==========================================
// DETAIL ROW COMPONENT
// ==========================================

function DetailRow({
  icon,
  label,
  value,
}: {
  icon?: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {icon && (
        <span className="mt-0.5 text-[#14532D]">
          {icon}
        </span>
      )}

      <div className="flex-1">
        <p className="text-xs text-slate-500">
          {label}
        </p>

        <p className="mt-1 text-sm font-medium capitalize text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}
