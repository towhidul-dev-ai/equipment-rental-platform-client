
// // "use client";

// // import Link from "next/link";
// // import { ArrowLeft, PackagePlus, Package } from "lucide-react";

// // const MyEquipmentPage = () => {
// //   return (
// //     <div className="mx-auto max-w-6xl space-y-6 pb-10">
// //       <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
// //         <Link
// //           href="/owner/dashboard"
// //           className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
// //           aria-label="Back to dashboard"
// //         >
// //           <ArrowLeft size={20} />
// //         </Link>

// //         <div>
// //           <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
// //             My Equipment
// //           </h1>
// //           <p className="mt-1 text-sm text-gray-500">
// //             Manage your equipment listings.
// //           </p>
// //         </div>
// //       </div>

// //       <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
// //         <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
// //           <Package size={32} />
// //         </div>

// //         <h2 className="mt-5 text-xl font-semibold text-gray-900">
// //           Your Equipment Listings
// //         </h2>

// //         <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
// //           Your equipment management page is ready. You can add equipment
// //           listings and manage them from here.
// //         </p>

// //         <Link
// //           href="/owner/dashboard/add-equipment"
// //           className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
// //         >
// //           <PackagePlus size={18} />
// //           Add Equipment
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // };

// // export default MyEquipmentPage;




// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   Search,
//   Plus,
//   Package,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   Eye,
//   Pencil,
//   Trash2,
//   RefreshCw,
//   X,
//   MapPin,
//   CalendarDays,
//   SlidersHorizontal,
// } from "lucide-react";
// import { toast } from "sonner";

// import { authClient } from "@/lib/auth-client";
// import {
//   getMyEquipment,
//   updateEquipment,
//   deleteEquipment,
//   type Equipment,
//   type EquipmentInput,
// } from "@/lib/api/owner";

// const PAGE_SIZE = 8;

// const categories = [
//   "Construction",
//   "Agriculture",
//   "Transportation",
//   "Industrial",
//   "Tools",
//   "Electronics",
//   "Event Equipment",
//   "Cleaning Equipment",
//   "Other",
// ];

// const rentalTypes = ["daily", "weekly", "monthly"] as const;
// const conditions = ["new", "like-new", "good", "fair"] as const;

// type StatusFilter = "all" | "pending" | "approved" | "rejected";

// const emptyForm: EquipmentInput = {
//   name: "",
//   description: "",
//   category: "",
//   location: "",
//   price: 0,
//   rentalType: "daily",
//   quantity: 1,
//   condition: "good",
//   brand: "",
//   model: "",
//   image: "",
//   additionalImages: [],
//   terms: "",
// };

// function formatPrice(price: number) {
//   return new Intl.NumberFormat("en-BD", {
//     style: "currency",
//     currency: "BDT",
//     maximumFractionDigits: 0,
//   }).format(price);
// }

// function formatDate(date?: string) {
//   if (!date) return "—";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) return "—";

//   return parsed.toLocaleDateString("en-BD", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function StatusBadge({ status }: { status?: string }) {
//   const styles: Record<string, string> = {
//     pending: "bg-amber-50 text-amber-700 ring-amber-200",
//     approved: "bg-green-50 text-green-700 ring-green-200",
//     rejected: "bg-red-50 text-red-700 ring-red-200",
//   };

//   const current = status || "pending";

//   return (
//     <span
//       className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
//         styles[current] || "bg-slate-100 text-slate-600 ring-slate-200"
//       }`}
//     >
//       {current}
//     </span>
//   );
// }

// function StatCard({
//   title,
//   value,
//   description,
//   icon: Icon,
// }: {
//   title: string;
//   value: number;
//   description: string;
//   icon: React.ElementType;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm font-medium text-slate-500">{title}</p>
//           <p className="mt-2 text-3xl font-bold text-slate-900">
//             {value}
//           </p>
//           <p className="mt-1 text-xs text-slate-500">{description}</p>
//         </div>

//         <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
//           <Icon size={23} />
//         </div>
//       </div>
//     </div>
//   );
// }

// function EquipmentDetailsModal({
//   equipment,
//   onClose,
// }: {
//   equipment: Equipment;
//   onClose: () => void;
// }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
//       <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
//         <div className="flex items-center justify-between border-b p-5">
//           <div>
//             <h2 className="text-xl font-bold text-slate-900">
//               Equipment Details
//             </h2>
//             <p className="text-sm text-slate-500">
//               Review your equipment listing
//             </p>
//           </div>

//           <button
//             onClick={onClose}
//             className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
//             aria-label="Close details"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="space-y-5 p-5">
//           <div className="overflow-hidden rounded-xl bg-slate-100">
//             {equipment.image ? (
//               <img
//                 src={equipment.image}
//                 alt={equipment.name}
//                 className="h-64 w-full object-cover"
//               />
//             ) : (
//               <div className="flex h-64 items-center justify-center text-slate-400">
//                 <Package size={48} />
//               </div>
//             )}
//           </div>

//           <div className="flex flex-wrap items-start justify-between gap-3">
//             <div>
//               <h3 className="text-xl font-bold text-slate-900">
//                 {equipment.name}
//               </h3>
//               <p className="mt-1 text-sm text-slate-500">
//                 {equipment.category}
//               </p>
//             </div>
//             <StatusBadge status={equipment.status} />
//           </div>

//           <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">
//             {equipment.description}
//           </p>

//           <div className="grid gap-4 sm:grid-cols-2">
//             <Detail label="Rental Price">
//               {formatPrice(equipment.price)} / {equipment.rentalType}
//             </Detail>
//             <Detail label="Available Quantity">
//               {equipment.quantity}
//             </Detail>
//             <Detail label="Condition">
//               {equipment.condition}
//             </Detail>
//             <Detail label="Location">
//               {equipment.location}
//             </Detail>
//             <Detail label="Brand">
//               {equipment.brand || "Not provided"}
//             </Detail>
//             <Detail label="Model">
//               {equipment.model || "Not provided"}
//             </Detail>
//             <Detail label="Date Added">
//               {formatDate(equipment.createdAt)}
//             </Detail>
//             <Detail label="Last Updated">
//               {formatDate(equipment.updatedAt)}
//             </Detail>
//           </div>

//           {equipment.terms && (
//             <div>
//               <h4 className="mb-2 font-semibold text-slate-800">
//                 Rental Terms
//               </h4>
//               <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
//                 {equipment.terms}
//               </p>
//             </div>
//           )}

//           {equipment.additionalImages?.length ? (
//             <div>
//               <h4 className="mb-3 font-semibold text-slate-800">
//                 Additional Images
//               </h4>
//               <div className="grid grid-cols-3 gap-3">
//                 {equipment.additionalImages.map((image, index) => (
//                   <img
//                     key={`${image}-${index}`}
//                     src={image}
//                     alt={`${equipment.name} ${index + 1}`}
//                     className="h-24 w-full rounded-lg object-cover"
//                   />
//                 ))}
//               </div>
//             </div>
//           ) : null}
//         </div>
//       </div>
//     </div>
//   );
// }

// function Detail({
//   label,
//   children,
// }: {
//   label: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div>
//       <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//         {label}
//       </p>
//       <p className="mt-1 text-sm font-medium capitalize text-slate-800">
//         {children}
//       </p>
//     </div>
//   );
// }

// function EquipmentEditModal({
//   equipment,
//   ownerId,
//   onClose,
//   onUpdated,
// }: {
//   equipment: Equipment;
//   ownerId: string;
//   onClose: () => void;
//   onUpdated: (updated: Equipment) => void;
// }) {
//   const [form, setForm] = useState<EquipmentInput>({
//     name: equipment.name,
//     description: equipment.description,
//     category: equipment.category,
//     location: equipment.location,
//     price: equipment.price,
//     rentalType: equipment.rentalType,
//     quantity: equipment.quantity,
//     condition: equipment.condition,
//     brand: equipment.brand || "",
//     model: equipment.model || "",
//     image: equipment.image,
//     additionalImages: equipment.additionalImages || [],
//     terms: equipment.terms || "",
//   });

//   const [saving, setSaving] = useState(false);

//   function updateField<K extends keyof EquipmentInput>(
//     key: K,
//     value: EquipmentInput[K]
//   ) {
//     setForm((previous) => ({ ...previous, [key]: value }));
//   }

//   async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     if (!equipment._id) return;

//     try {
//       setSaving(true);

//       const response = await updateEquipment(
//         equipment._id,
//         ownerId,
//         form
//       );

//       onUpdated(response.data);
//       toast.success("Equipment updated successfully");
//       onClose();
//     } catch (error) {
//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Could not update equipment"
//       );
//     } finally {
//       setSaving(false);
//     }
//   }

//   const inputClass =
//     "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
//       <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
//         <div className="flex items-center justify-between border-b p-5">
//           <div>
//             <h2 className="text-xl font-bold text-slate-900">
//               Update Equipment
//             </h2>
//             <p className="text-sm text-slate-500">
//               Edit your equipment information
//             </p>
//           </div>

//           <button
//             onClick={onClose}
//             className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
//             aria-label="Close update form"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4 p-5">
//           <div>
//             <label className="text-sm font-medium text-slate-700">
//               Equipment Name *
//             </label>
//             <input
//               required
//               className={inputClass}
//               value={form.name}
//               onChange={(e) => updateField("name", e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-slate-700">
//               Description *
//             </label>
//             <textarea
//               required
//               rows={4}
//               className={inputClass}
//               value={form.description}
//               onChange={(e) =>
//                 updateField("description", e.target.value)
//               }
//             />
//           </div>

//           <div className="grid gap-4 sm:grid-cols-2">
//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Category *
//               </label>
//               <select
//                 required
//                 className={inputClass}
//                 value={form.category}
//                 onChange={(e) =>
//                   updateField("category", e.target.value)
//                 }
//               >
//                 <option value="">Select category</option>
//                 {categories.map((category) => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Location *
//               </label>
//               <input
//                 required
//                 className={inputClass}
//                 value={form.location}
//                 onChange={(e) =>
//                   updateField("location", e.target.value)
//                 }
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Rental Price (৳) *
//               </label>
//               <input
//                 required
//                 min="1"
//                 type="number"
//                 className={inputClass}
//                 value={form.price}
//                 onChange={(e) =>
//                   updateField("price", Number(e.target.value))
//                 }
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Rental Type *
//               </label>
//               <select
//                 className={inputClass}
//                 value={form.rentalType}
//                 onChange={(e) =>
//                   updateField(
//                     "rentalType",
//                     e.target.value as EquipmentInput["rentalType"]
//                   )
//                 }
//               >
//                 {rentalTypes.map((type) => (
//                   <option key={type} value={type}>
//                     {type}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Available Quantity *
//               </label>
//               <input
//                 required
//                 min="1"
//                 step="1"
//                 type="number"
//                 className={inputClass}
//                 value={form.quantity}
//                 onChange={(e) =>
//                   updateField("quantity", Number(e.target.value))
//                 }
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Condition *
//               </label>
//               <select
//                 className={inputClass}
//                 value={form.condition}
//                 onChange={(e) =>
//                   updateField(
//                     "condition",
//                     e.target.value as EquipmentInput["condition"]
//                   )
//                 }
//               >
//                 {conditions.map((condition) => (
//                   <option key={condition} value={condition}>
//                     {condition}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Brand
//               </label>
//               <input
//                 className={inputClass}
//                 value={form.brand || ""}
//                 onChange={(e) => updateField("brand", e.target.value)}
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Model
//               </label>
//               <input
//                 className={inputClass}
//                 value={form.model || ""}
//                 onChange={(e) => updateField("model", e.target.value)}
//               />
//             </div>
//           </div>

//           <div>
//             <label className="text-sm font-medium text-slate-700">
//               Main Image URL *
//             </label>
//             <input
//               required
//               type="url"
//               className={inputClass}
//               value={form.image}
//               onChange={(e) => updateField("image", e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-slate-700">
//               Rental Terms
//             </label>
//             <textarea
//               rows={3}
//               className={inputClass}
//               value={form.terms || ""}
//               onChange={(e) => updateField("terms", e.target.value)}
//             />
//           </div>

//           <div className="flex justify-end gap-3 border-t pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={saving}
//               className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {saving ? "Saving..." : "Save Changes"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default function MyEquipmentPage() {
//   const { data: session, isPending } = authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [equipment, setEquipment] = useState<Equipment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const [search, setSearch] = useState("");
//   const [categoryFilter, setCategoryFilter] = useState("all");
//   const [statusFilter, setStatusFilter] =
//     useState<StatusFilter>("all");

//   const [currentPage, setCurrentPage] = useState(1);

//   const [selectedEquipment, setSelectedEquipment] =
//     useState<Equipment | null>(null);

//   const [editingEquipment, setEditingEquipment] =
//     useState<Equipment | null>(null);

//   const [deletingId, setDeletingId] = useState<string | null>(null);

//   const [deleteLoading, setDeleteLoading] = useState(false);

//   const loadEquipment = useCallback(
//     async (showRefresh = false) => {
//       if (!ownerId) return;

//       try {
//         if (showRefresh) {
//           setRefreshing(true);
//         } else {
//           setLoading(true);
//         }

//         const response = await getMyEquipment(ownerId);
//         setEquipment(response.data || []);
//       } catch (error) {
//         toast.error(
//           error instanceof Error
//             ? error.message
//             : "Failed to load equipment"
//         );
//       } finally {
//         setLoading(false);
//         setRefreshing(false);
//       }
//     },
//     [ownerId]
//   );

//   useEffect(() => {
//     if (isPending) return;

//     if (!ownerId) {
//       setLoading(false);
//       return;
//     }

//     loadEquipment();
//   }, [isPending, ownerId, loadEquipment]);

//   const stats = useMemo(
//     () => ({
//       total: equipment.length,
//       pending: equipment.filter(
//         (item) => item.status === "pending" || !item.status
//       ).length,
//       approved: equipment.filter(
//         (item) => item.status === "approved"
//       ).length,
//       rejected: equipment.filter(
//         (item) => item.status === "rejected"
//       ).length,
//     }),
//     [equipment]
//   );

//   const filteredEquipment = useMemo(() => {
//     const normalizedSearch = search.trim().toLowerCase();

//     return equipment.filter((item) => {
//       const matchesSearch =
//         !normalizedSearch ||
//         item.name.toLowerCase().includes(normalizedSearch) ||
//         (item.brand || "").toLowerCase().includes(normalizedSearch) ||
//         (item.model || "").toLowerCase().includes(normalizedSearch);

//       const matchesCategory =
//         categoryFilter === "all" ||
//         item.category === categoryFilter;

//       const matchesStatus =
//         statusFilter === "all" ||
//         (statusFilter === "pending"
//           ? !item.status || item.status === "pending"
//           : item.status === statusFilter);

//       return matchesSearch && matchesCategory && matchesStatus;
//     });
//   }, [equipment, search, categoryFilter, statusFilter]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredEquipment.length / PAGE_SIZE)
//   );

//   const safePage = Math.min(currentPage, totalPages);

//   const paginatedEquipment = filteredEquipment.slice(
//     (safePage - 1) * PAGE_SIZE,
//     safePage * PAGE_SIZE
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search, categoryFilter, statusFilter]);

//   async function handleDelete() {
//     if (!deletingId || !ownerId) return;

//     try {
//       setDeleteLoading(true);

//       await deleteEquipment(deletingId, ownerId);

//       setEquipment((previous) =>
//         previous.filter((item) => item._id !== deletingId)
//       );

//       toast.success("Equipment deleted successfully");
//       setDeletingId(null);
//     } catch (error) {
//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Failed to delete equipment"
//       );
//     } finally {
//       setDeleteLoading(false);
//     }
//   }

//   function handleUpdated(updated: Equipment) {
//     setEquipment((previous) =>
//       previous.map((item) =>
//         item._id === updated._id ? updated : item
//       )
//     );
//   }

//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <div className="text-center">
//           <RefreshCw className="mx-auto animate-spin text-blue-600" size={30} />
//           <p className="mt-3 text-sm text-slate-500">
//             Loading your equipment...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!ownerId) {
//     return (
//       <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
//         <Package className="mx-auto text-slate-400" size={40} />
//         <h2 className="mt-4 text-xl font-bold text-slate-900">
//           Login required
//         </h2>
//         <p className="mt-2 text-sm text-slate-500">
//           Please log in with your owner account to manage your equipment.
//         </p>
//         <Link
//           href="/login"
//           className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
//         >
//           Go to Login
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-7 pb-10">
//       {/* PAGE HEADER */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <p className="text-sm font-medium text-blue-600">
//             Owner Dashboard
//           </p>
//           <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
//             My Equipment
//           </h1>
//           <p className="mt-2 text-sm text-slate-500">
//             Manage, update, and monitor all your equipment listings.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={() => loadEquipment(true)}
//             disabled={refreshing}
//             className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-60"
//           >
//             <RefreshCw
//               size={16}
//               className={refreshing ? "animate-spin" : ""}
//             />
//             Refresh
//           </button>

//           <Link
//             href="/owner/dashboard/add-equipment"
//             className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
//           >
//             <Plus size={17} />
//             Add Equipment
//           </Link>
//         </div>
//       </div>

//       {/* STATISTICS */}
//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <StatCard
//           title="Total Equipment"
//           value={stats.total}
//           description="All your listings"
//           icon={Package}
//         />
//         <StatCard
//           title="Pending"
//           value={stats.pending}
//           description="Waiting for review"
//           icon={Clock}
//         />
//         <StatCard
//           title="Approved"
//           value={stats.approved}
//           description="Approved listings"
//           icon={CheckCircle2}
//         />
//         <StatCard
//           title="Rejected"
//           value={stats.rejected}
//           description="Needs attention"
//           icon={XCircle}
//         />
//       </div>

//       {/* TABLE AREA */}
//       <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//         <div className="border-b border-slate-200 p-5">
//           <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">
//                 Equipment Listings
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 {filteredEquipment.length} listing(s) found
//               </p>
//             </div>

//             <div className="flex flex-col gap-3 sm:flex-row">
//               <div className="relative">
//                 <Search
//                   size={17}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search equipment..."
//                   className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-56"
//                 />
//               </div>

//               <div className="relative">
//                 <SlidersHorizontal
//                   size={16}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <select
//                   value={categoryFilter}
//                   onChange={(e) => setCategoryFilter(e.target.value)}
//                   className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-48"
//                 >
//                   <option value="all">All Categories</option>
//                   {categories.map((category) => (
//                     <option key={category} value={category}>
//                       {category}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <select
//                 value={statusFilter}
//                 onChange={(e) =>
//                   setStatusFilter(e.target.value as StatusFilter)
//                 }
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
//               >
//                 <option value="all">All Statuses</option>
//                 <option value="pending">Pending</option>
//                 <option value="approved">Approved</option>
//                 <option value="rejected">Rejected</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {paginatedEquipment.length === 0 ? (
//           <div className="px-5 py-16 text-center">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//               <Package size={30} />
//             </div>

//             <h3 className="mt-4 text-lg font-bold text-slate-900">
//               {equipment.length === 0
//                 ? "No equipment added yet"
//                 : "No matching equipment"}
//             </h3>

//             <p className="mt-2 text-sm text-slate-500">
//               {equipment.length === 0
//                 ? "Start by adding your first equipment listing."
//                 : "Try changing your search or filter settings."}
//             </p>

//             {equipment.length === 0 && (
//               <Link
//                 href="/owner/dashboard/add-equipment"
//                 className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
//               >
//                 <Plus size={17} />
//                 Add Your First Equipment
//               </Link>
//             )}
//           </div>
//         ) : (
//           <>
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[850px] text-left">
//                 <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
//                   <tr>
//                     <th className="px-5 py-4 font-semibold">
//                       Equipment
//                     </th>
//                     <th className="px-5 py-4 font-semibold">
//                       Category
//                     </th>
//                     <th className="px-5 py-4 font-semibold">
//                       Rental Price
//                     </th>
//                     <th className="px-5 py-4 font-semibold">
//                       Available Qty.
//                     </th>
//                     <th className="px-5 py-4 font-semibold">
//                       Status
//                     </th>
//                     <th className="px-5 py-4 text-right font-semibold">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100">
//                   {paginatedEquipment.map((item) => (
//                     <tr
//                       key={item._id}
//                       className="transition hover:bg-slate-50/70"
//                     >
//                       <td className="px-5 py-4">
//                         <div className="flex items-center gap-3">
//                           <img
//                             src={item.image}
//                             alt={item.name}
//                             className="h-12 w-14 rounded-lg bg-slate-100 object-cover"
//                           />
//                           <div className="min-w-0">
//                             <p className="max-w-[220px] truncate text-sm font-semibold text-slate-900">
//                               {item.name}
//                             </p>
//                             <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
//                               <MapPin size={12} />
//                               {item.location}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-5 py-4 text-sm text-slate-600">
//                         {item.category}
//                       </td>

//                       <td className="px-5 py-4">
//                         <p className="text-sm font-semibold text-slate-900">
//                           {formatPrice(item.price)}
//                         </p>
//                         <p className="text-xs text-slate-400">
//                           per {item.rentalType}
//                         </p>
//                       </td>

//                       <td className="px-5 py-4 text-sm font-medium text-slate-700">
//                         {item.quantity}
//                       </td>

//                       <td className="px-5 py-4">
//                         <StatusBadge status={item.status} />
//                       </td>

//                       <td className="px-5 py-4">
//                         <div className="flex justify-end gap-1">
//                           <button
//                             onClick={() => setSelectedEquipment(item)}
//                             title="View details"
//                             className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
//                           >
//                             <Eye size={17} />
//                           </button>

//                           <button
//                             onClick={() => setEditingEquipment(item)}
//                             title="Update equipment"
//                             className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
//                           >
//                             <Pencil size={17} />
//                           </button>

//                           <button
//                             onClick={() => setDeletingId(item._id)}
//                             title="Delete equipment"
//                             className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
//                           >
//                             <Trash2 size={17} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* PAGINATION */}
//             <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row">
//               <p className="text-sm text-slate-500">
//                 Showing{" "}
//                 {filteredEquipment.length === 0
//                   ? 0
//                   : (safePage - 1) * PAGE_SIZE + 1}
//                 {"–"}
//                 {Math.min(safePage * PAGE_SIZE, filteredEquipment.length)}
//                 {" "}of {filteredEquipment.length}
//               </p>

//               <div className="flex items-center gap-2">
//                 <button
//                   disabled={safePage <= 1}
//                   onClick={() => setCurrentPage((page) => page - 1)}
//                   className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Previous
//                 </button>

//                 <span className="px-2 text-sm text-slate-600">
//                   Page {safePage} of {totalPages}
//                 </span>

//                 <button
//                   disabled={safePage >= totalPages}
//                   onClick={() => setCurrentPage((page) => page + 1)}
//                   className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           </>
//         )}
//       </div>

//       {/* DETAILS MODAL */}
//       {selectedEquipment && (
//         <EquipmentDetailsModal
//           equipment={selectedEquipment}
//           onClose={() => setSelectedEquipment(null)}
//         />
//       )}

//       {/* UPDATE MODAL */}
//       {editingEquipment && (
//         <EquipmentEditModal
//           equipment={editingEquipment}
//           ownerId={ownerId}
//           onClose={() => setEditingEquipment(null)}
//           onUpdated={handleUpdated}
//         />
//       )}

//       {/* DELETE CONFIRMATION */}
//       {deletingId && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
//           <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
//             <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
//               <Trash2 size={22} />
//             </div>

//             <h2 className="mt-4 text-center text-lg font-bold text-slate-900">
//               Delete Equipment?
//             </h2>

//             <p className="mt-2 text-center text-sm leading-6 text-slate-500">
//               Are you sure you want to delete this equipment listing?
//               This action cannot be undone.
//             </p>

//             <div className="mt-6 flex justify-center gap-3">
//               <button
//                 disabled={deleteLoading}
//                 onClick={() => setDeletingId(null)}
//                 className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 disabled={deleteLoading}
//                 onClick={handleDelete}
//                 className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
//               >
//                 {deleteLoading ? "Deleting..." : "Yes, Delete"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  MapPin,
  SlidersHorizontal,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import {
  getMyEquipment,
  updateEquipment,
  deleteEquipment,
  type Equipment,
  type EquipmentInput,
} from "@/lib/api/owner";

const PAGE_SIZE = 8;

const categories = [
  "Construction",
  "Agriculture",
  "Transportation",
  "Industrial",
  "Tools",
  "Electronics",
  "Event Equipment",
  "Cleaning Equipment",
  "Other",
];

const rentalTypes = ["daily", "weekly", "monthly"] as const;
const conditions = ["new", "like-new", "good", "fair"] as const;

type StatusFilter = "all" | "pending" | "approved" | "rejected";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date?: string) {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status?: string }) {
  const current = status || "pending";

  const styles: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    rejected: "bg-red-50 text-red-700 ring-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
        styles[current] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      {current}
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>

        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function EquipmentEditModal({
  equipment,
  ownerId,
  onClose,
  onUpdated,
}: {
  equipment: Equipment;
  ownerId: string;
  onClose: () => void;
  onUpdated: (updated: Equipment) => void;
}) {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<EquipmentInput>({
    name: equipment.name,
    description: equipment.description,
    category: equipment.category,
    location: equipment.location,
    price: equipment.price,
    rentalType: equipment.rentalType,
    quantity: equipment.quantity,
    condition: equipment.condition,
    brand: equipment.brand || "",
    model: equipment.model || "",
    image: equipment.image,
    additionalImages: equipment.additionalImages || [],
    terms: equipment.terms || "",
  });

  function updateField<K extends keyof EquipmentInput>(
    key: K,
    value: EquipmentInput[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!equipment._id) {
      toast.error("Equipment ID is missing");
      return;
    }

    try {
      setSaving(true);

      // PATCH API
      const response = await updateEquipment(
        equipment._id,
        ownerId,
        form
      );

      onUpdated(response.data);

      toast.success("Equipment updated successfully");
      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update equipment"
      );
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Update Equipment
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update your equipment listing information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Equipment Name *
            </label>
            <input
              required
              className={inputClass}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Description *
            </label>
            <textarea
              required
              rows={4}
              className={inputClass}
              value={form.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Category *
              </label>
              <select
                required
                className={inputClass}
                value={form.category}
                onChange={(e) =>
                  updateField("category", e.target.value)
                }
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Location *
              </label>
              <input
                required
                className={inputClass}
                value={form.location}
                onChange={(e) =>
                  updateField("location", e.target.value)
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Rental Price (৳) *
              </label>
              <input
                required
                min="1"
                type="number"
                className={inputClass}
                value={form.price}
                onChange={(e) =>
                  updateField("price", Number(e.target.value))
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Rental Type *
              </label>
              <select
                required
                className={inputClass}
                value={form.rentalType}
                onChange={(e) =>
                  updateField(
                    "rentalType",
                    e.target.value as EquipmentInput["rentalType"]
                  )
                }
              >
                {rentalTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Available Quantity *
              </label>
              <input
                required
                min="1"
                step="1"
                type="number"
                className={inputClass}
                value={form.quantity}
                onChange={(e) =>
                  updateField("quantity", Number(e.target.value))
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Condition *
              </label>
              <select
                required
                className={inputClass}
                value={form.condition}
                onChange={(e) =>
                  updateField(
                    "condition",
                    e.target.value as EquipmentInput["condition"]
                  )
                }
              >
                {conditions.map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Brand
              </label>
              <input
                className={inputClass}
                value={form.brand || ""}
                onChange={(e) =>
                  updateField("brand", e.target.value)
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Model
              </label>
              <input
                className={inputClass}
                value={form.model || ""}
                onChange={(e) =>
                  updateField("model", e.target.value)
                }
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Main Image URL *
            </label>
            <input
              required
              type="url"
              className={inputClass}
              value={form.image}
              onChange={(e) =>
                updateField("image", e.target.value)
              }
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Additional Image URLs
            </label>
            <textarea
              rows={3}
              className={inputClass}
              value={(form.additionalImages || []).join("\n")}
              onChange={(e) =>
                updateField(
                  "additionalImages",
                  e.target.value
                    .split("\n")
                    .map((image) => image.trim())
                    .filter(Boolean)
                )
              }
              placeholder="Enter one image URL per line"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Rental Terms
            </label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.terms || ""}
              onChange={(e) =>
                updateField("terms", e.target.value)
              }
            />
          </div>

          <div className="flex justify-end gap-3 border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function MyEquipmentPage() {
  const { data: session, isPending } = authClient.useSession();

  const ownerId = session?.user?.id;

  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const [currentPage, setCurrentPage] = useState(1);

  const [editingEquipment, setEditingEquipment] =
    useState<Equipment | null>(null);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadEquipment = useCallback(
    async (showRefresh = false) => {
      if (!ownerId) return;

      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await getMyEquipment(ownerId);
        setEquipment(response.data || []);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load equipment"
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [ownerId]
  );

  useEffect(() => {
    if (isPending) return;

    if (!ownerId) {
      setLoading(false);
      return;
    }

    loadEquipment();
  }, [isPending, ownerId, loadEquipment]);

  const stats = useMemo(
    () => ({
      total: equipment.length,
      pending: equipment.filter(
        (item) => !item.status || item.status === "pending"
      ).length,
      approved: equipment.filter(
        (item) => item.status === "approved"
      ).length,
      rejected: equipment.filter(
        (item) => item.status === "rejected"
      ).length,
    }),
    [equipment]
  );

  const filteredEquipment = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return equipment.filter((item) => {
      const matchesSearch =
        !normalizedSearch ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        (item.brand || "").toLowerCase().includes(normalizedSearch) ||
        (item.model || "").toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        categoryFilter === "all" ||
        item.category === categoryFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "pending"
          ? !item.status || item.status === "pending"
          : item.status === statusFilter);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [equipment, search, categoryFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEquipment.length / PAGE_SIZE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedEquipment = filteredEquipment.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, categoryFilter, statusFilter]);

  async function handleDelete() {
    if (!deletingId || !ownerId) return;

    try {
      setDeleteLoading(true);

      // DELETE API
      await deleteEquipment(deletingId, ownerId);

      setEquipment((previous) =>
        previous.filter((item) => item._id !== deletingId)
      );

      toast.success("Equipment deleted successfully");
      setDeletingId(null);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete equipment"
      );
    } finally {
      setDeleteLoading(false);
    }
  }

  function handleUpdated(updated: Equipment) {
    setEquipment((previous) =>
      previous.map((item) =>
        item._id === updated._id ? updated : item
      )
    );
  }

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            className="mx-auto animate-spin text-blue-600"
            size={30}
          />
          <p className="mt-3 text-sm text-slate-500">
            Loading your equipment...
          </p>
        </div>
      </div>
    );
  }

  if (!ownerId) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <Package className="mx-auto text-slate-400" size={40} />
        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Login required
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Please log in with your owner account to manage your equipment.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/owner/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <p className="text-sm font-medium text-blue-600">
            Owner Dashboard
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            My Equipment
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage, update, and monitor all your equipment listings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => loadEquipment(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link
            href="/owner/dashboard/add-equipment"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus size={17} />
            Add Equipment
          </Link>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Equipment"
          value={stats.total}
          description="All your listings"
          icon={Package}
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          description="Waiting for review"
          icon={Clock}
        />

        <StatCard
          title="Approved"
          value={stats.approved}
          description="Approved listings"
          icon={CheckCircle2}
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          description="Needs attention"
          icon={XCircle}
        />
      </div>

      {/* EQUIPMENT TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Equipment Listings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredEquipment.length} listing(s) found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search equipment..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-56"
                />
              </div>

              <div className="relative">
                <SlidersHorizontal
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value)
                  }
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-48"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as StatusFilter)
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {paginatedEquipment.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Package size={30} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {equipment.length === 0
                ? "No equipment added yet"
                : "No matching equipment"}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {equipment.length === 0
                ? "Start by adding your first equipment listing."
                : "Try changing your search or filter settings."}
            </p>

            {equipment.length === 0 && (
              <Link
                href="/owner/dashboard/add-equipment"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={17} />
                Add Your First Equipment
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">
                      Equipment Name
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Category
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Rental Price
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Available Quantity
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Status
                    </th>
                    <th className="px-5 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {paginatedEquipment.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-12 w-14 rounded-lg bg-slate-100 object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-14 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                              <Package size={20} />
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="max-w-[220px] truncate text-sm font-semibold text-slate-900">
                              {item.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                              <MapPin size={12} />
                              {item.location}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.category}
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-900">
                          {formatPrice(item.price)}
                        </p>
                        <p className="text-xs text-slate-400">
                          per {item.rentalType}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-700">
                        {item.quantity}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/owner/dashboard/my-equipment/${item._id}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                          >
                            <Eye size={14} />
                            View Details
                          </Link>

                          <button
                            type="button"
                            onClick={() => setEditingEquipment(item)}
                            title="Update equipment"
                            className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeletingId(item._id || null)}
                            title="Delete equipment"
                            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row">
              <p className="text-sm text-slate-500">
                Showing {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(
                  safePage * PAGE_SIZE,
                  filteredEquipment.length
                )}{" "}
                of {filteredEquipment.length}
              </p>

              <div className="flex items-center gap-2">
                <button
                  disabled={safePage <= 1}
                  onClick={() =>
                    setCurrentPage((page) => page - 1)
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="px-2 text-sm text-slate-600">
                  Page {safePage} of {totalPages}
                </span>

                <button
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((page) => page + 1)
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* UPDATE MODAL */}
      {editingEquipment && (
        <EquipmentEditModal
          equipment={editingEquipment}
          ownerId={ownerId}
          onClose={() => setEditingEquipment(null)}
          onUpdated={handleUpdated}
        />
      )}

      {/* DELETE CONFIRMATION */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-center text-lg font-bold text-slate-900">
              Delete Equipment?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to delete this equipment listing?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                disabled={deleteLoading}
                onClick={() => setDeletingId(null)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                disabled={deleteLoading}
                onClick={handleDelete}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleteLoading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
