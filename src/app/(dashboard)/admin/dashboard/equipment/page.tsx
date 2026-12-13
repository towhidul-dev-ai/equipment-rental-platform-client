
// "use client";

// import { useCallback, useEffect, useState, type FormEvent } from "react";
// import {
//   Search,
//   Package,
//   CheckCircle2,
//   Clock,
//   XCircle,
//   RefreshCw,
//   Pencil,
//   Trash2,
//   Check,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   SlidersHorizontal,
//   MapPin,
//   ImageIcon,
// } from "lucide-react";

// import {
//   getAdminEquipment,
//   updateAdminEquipment,
//   updateAdminEquipmentStatus,
//   deleteAdminEquipment,
//   type Equipment,
//   type EquipmentStatus,
//   type EquipmentStats,
// } from "@/lib/api/admin-equipment";



// const EMPTY_STATS: EquipmentStats = {
//   total: 0,
//   pending: 0,
//   approved: 0,
//   rejected: 0,
// };

// function StatusBadge({ status }: { status: EquipmentStatus }) {
//   const styles = {
//     pending: "bg-amber-50 text-amber-700 ring-amber-200",
//     approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//     rejected: "bg-red-50 text-red-700 ring-red-200",
//   };

//   return (
//     <span
//       className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${styles[status]}`}
//     >
//       {status}
//     </span>
//   );
// }

// function StatCard({
//   title,
//   value,
//   icon: Icon,
//   color,
//   bg,
// }: {
//   title: string;
//   value: number;
//   icon: typeof Package;
//   color: string;
//   bg: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm font-medium text-slate-500">{title}</p>
//           <h3 className="mt-2 text-2xl font-bold text-slate-900">
//             {value.toLocaleString()}
//           </h3>
//         </div>
//         <div className={`rounded-xl p-3 ${bg} ${color}`}>
//           <Icon size={22} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function AdminEquipmentPage() {
//   const [equipment, setEquipment] = useState<Equipment[]>([]);
//   const [stats, setStats] = useState(EMPTY_STATS);

//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("all");
//   const [page, setPage] = useState(1);

//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [actionId, setActionId] = useState<string | null>(null);
//   const [success, setSuccess] = useState("");

//   const [editing, setEditing] = useState<Equipment | null>(null);

//   const loadEquipment = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const result = await getAdminEquipment({
//         page,
//         limit: 10,
//         search,
//         status,
//       });

//       setEquipment(result.data);
//       setStats(result.stats);
//       setTotalPages(Math.max(1, result.pagination.totalPages));
//       setTotalItems(result.pagination.total);
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Unable to load equipment."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [page, search, status]);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       loadEquipment();
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [loadEquipment]);

//   async function handleStatusChange(
//     id: string,
//     nextStatus: EquipmentStatus
//   ) {
//     const confirmed = window.confirm(
//       `Are you sure you want to ${nextStatus} this equipment?`
//     );

//     if (!confirmed) return;

//     try {
//       setActionId(id);
//       setError("");
//       setSuccess("");

//       await updateAdminEquipmentStatus(id, nextStatus);

//       setSuccess(`Equipment ${nextStatus} successfully.`);
//       await loadEquipment();
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Unable to update status."
//       );
//     } finally {
//       setActionId(null);
//     }
//   }

//   async function handleDelete(item: Equipment) {
//     const confirmed = window.confirm(
//       `Delete "${item.name}" permanently? This action cannot be undone.`
//     );

//     if (!confirmed) return;

//     try {
//       setActionId(item._id);
//       setError("");
//       setSuccess("");

//       await deleteAdminEquipment(item._id);

//       setSuccess("Equipment deleted successfully.");

//       if (equipment.length === 1 && page > 1) {
//         setPage((current) => current - 1);
//       } else {
//         await loadEquipment();
//       }
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Unable to delete equipment."
//       );
//     } finally {
//       setActionId(null);
//     }
//   }

//   async function handleUpdate(
//     event: FormEvent<HTMLFormElement>
//   ) {
//     event.preventDefault();

//     if (!editing) return;

//     const formData = new FormData(event.currentTarget);

//     const data = {
//       name: String(formData.get("name") || ""),
//       category: String(formData.get("category") || ""),
//       location: String(formData.get("location") || ""),
//       description: String(formData.get("description") || ""),
//       rentalPrice: Number(formData.get("rentalPrice")),
//       rentalType: String(formData.get("rentalType") || ""),
//       availableQuantity: Number(formData.get("availableQuantity")),
//       condition: String(formData.get("condition") || ""),
//       brand: String(formData.get("brand") || ""),
//       model: String(formData.get("model") || ""),
//       image: String(formData.get("image") || ""),
//       rentalTerms: String(formData.get("rentalTerms") || ""),
//     };

//     try {
//       setActionId(editing._id);
//       setError("");
//       setSuccess("");

//       await updateAdminEquipment(editing._id, data);

//       setEditing(null);
//       setSuccess("Equipment updated successfully.");

//       await loadEquipment();
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Unable to update equipment."
//       );
//     } finally {
//       setActionId(null);
//     }
//   }

//   function handleSearch(value: string) {
//     setSearch(value);
//     setPage(1);
//   }

//   function handleFilter(value: string) {
//     setStatus(value);
//     setPage(1);
//   }

//   return (
//     <main className="min-h-screen bg-slate-50/80 p-4 sm:p-6 lg:p-8">
//       <div className="mx-auto max-w-7xl space-y-6">

//         {/* Header */}
//         <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600">
//               <Package size={15} />
//               Admin Management
//             </div>

//             <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//               All Equipment
//             </h1>

//             <p className="mt-2 text-sm text-slate-500">
//               Review, approve, update, and manage equipment listings
//               submitted by owners.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={loadEquipment}
//             disabled={loading}
//             className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
//           >
//             <RefreshCw
//               size={16}
//               className={loading ? "animate-spin" : ""}
//             />
//             Refresh
//           </button>
//         </section>

//         {/* Notifications */}
//         {error && (
//           <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//             <XCircle size={18} className="mt-0.5 shrink-0" />
//             {error}
//           </div>
//         )}

//         {success && (
//           <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
//             <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
//             {success}
//           </div>
//         )}

//         {/* Statistics */}
//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <StatCard
//             title="Total Equipment"
//             value={stats.total}
//             icon={Package}
//             color="text-blue-600"
//             bg="bg-blue-50"
//           />
//           <StatCard
//             title="Pending Review"
//             value={stats.pending}
//             icon={Clock}
//             color="text-amber-600"
//             bg="bg-amber-50"
//           />
//           <StatCard
//             title="Approved"
//             value={stats.approved}
//             icon={CheckCircle2}
//             color="text-emerald-600"
//             bg="bg-emerald-50"
//           />
//           <StatCard
//             title="Rejected"
//             value={stats.rejected}
//             icon={XCircle}
//             color="text-red-600"
//             bg="bg-red-50"
//           />
//         </section>

//         {/* Filters */}
//         <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//           <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
//             <div className="relative w-full lg:max-w-md">
//               <Search
//                 size={18}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 value={search}
//                 onChange={(event) => handleSearch(event.target.value)}
//                 placeholder="Search equipment, category, or owner..."
//                 className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             <div className="flex flex-col gap-2 sm:flex-row">
//               <div className="relative">
//                 <SlidersHorizontal
//                   size={16}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <select
//                   value={status}
//                   onChange={(event) => handleFilter(event.target.value)}
//                   className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-8 text-sm text-slate-700 outline-none focus:border-orange-400 sm:w-48"
//                 >
//                   <option value="all">All Statuses</option>
//                   <option value="pending">Pending</option>
//                   <option value="approved">Approved</option>
//                   <option value="rejected">Rejected</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Table */}
//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h2 className="font-bold text-slate-900">
//                 Equipment Listings
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 {totalItems} equipment records found
//               </p>
//             </div>

//             <span className="text-xs text-slate-400">
//               Showing page {page} of {totalPages}
//             </span>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[1000px] text-left">
//               <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
//                 <tr>
//                   <th className="px-5 py-4 font-semibold">Equipment</th>
//                   <th className="px-5 py-4 font-semibold">Owner</th>
//                   <th className="px-5 py-4 font-semibold">Rental Price</th>
//                   <th className="px-5 py-4 font-semibold">Quantity</th>
//                   <th className="px-5 py-4 font-semibold">Status</th>
//                   <th className="px-5 py-4 text-right font-semibold">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {loading ? (
//                   <tr>
//                     <td colSpan={6} className="px-5 py-16 text-center">
//                       <RefreshCw className="mx-auto animate-spin text-orange-500" size={24} />
//                       <p className="mt-3 text-sm text-slate-500">
//                         Loading equipment...
//                       </p>
//                     </td>
//                   </tr>
//                 ) : equipment.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="px-5 py-16 text-center">
//                       <Package className="mx-auto text-slate-300" size={35} />
//                       <p className="mt-3 font-semibold text-slate-700">
//                         No equipment found
//                       </p>
//                       <p className="mt-1 text-sm text-slate-400">
//                         Try changing your search or status filter.
//                       </p>
//                     </td>
//                   </tr>
//                 ) : (
//                   equipment.map((item) => (
//                     <tr
//                       key={item._id}
//                       className="transition hover:bg-slate-50/70"
//                     >
//                       <td className="px-5 py-4">
//                         <div className="flex items-center gap-3">
//                           <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
//                             {item.image ? (
//                               <img
//                                 src={item.image}
//                                 alt={item.name}
//                                 className="h-full w-full object-cover"
//                               />
//                             ) : (
//                               <div className="flex h-full items-center justify-center text-slate-400">
//                                 <ImageIcon size={20} />
//                               </div>
//                             )}
//                           </div>

//                           <div className="max-w-[230px]">
//                             <p className="truncate text-sm font-semibold text-slate-900">
//                               {item.name}
//                             </p>
//                             <p className="mt-1 text-xs text-slate-500">
//                               {item.category}
//                             </p>
//                             <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
//                               <MapPin size={12} />
//                               {item.location || "Location not provided"}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-5 py-4">
//                         <p className="text-sm font-medium text-slate-800">
//                           {item.ownerName || "Unknown owner"}
//                         </p>
//                         <p className="mt-1 text-xs text-slate-500">
//                           {item.ownerEmail || "No email"}
//                         </p>
//                       </td>

//                       <td className="px-5 py-4">
//                         <p className="text-sm font-semibold text-slate-900">
//                           ৳{Number(item.rentalPrice).toLocaleString()}
//                         </p>
//                         <p className="mt-1 text-xs text-slate-400">
//                           / {item.rentalType || "day"}
//                         </p>
//                       </td>

//                       <td className="px-5 py-4">
//                         <span className="text-sm font-medium text-slate-700">
//                           {item.availableQuantity}
//                         </span>
//                       </td>

//                       <td className="px-5 py-4">
//                         <StatusBadge status={item.status} />
//                       </td>

//                       <td className="px-5 py-4">
//                         <div className="flex items-center justify-end gap-2">
//                           {item.status === "pending" && (
//                             <>
//                               <button
//                                 type="button"
//                                 title="Approve equipment"
//                                 disabled={actionId === item._id}
//                                 onClick={() =>
//                                   handleStatusChange(item._id, "approved")
//                                 }
//                                 className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
//                               >
//                                 <Check size={16} />
//                               </button>

//                               <button
//                                 type="button"
//                                 title="Reject equipment"
//                                 disabled={actionId === item._id}
//                                 onClick={() =>
//                                   handleStatusChange(item._id, "rejected")
//                                 }
//                                 className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 disabled:opacity-50"
//                               >
//                                 <X size={16} />
//                               </button>
//                             </>
//                           )}

//                           <button
//                             type="button"
//                             title="Update equipment"
//                             disabled={actionId === item._id}
//                             onClick={() => setEditing(item)}
//                             className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-50"
//                           >
//                             <Pencil size={16} />
//                           </button>

//                           <button
//                             type="button"
//                             title="Delete equipment"
//                             disabled={actionId === item._id}
//                             onClick={() => handleDelete(item)}
//                             className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
//             <p className="text-sm text-slate-500">
//               Showing {equipment.length} of {totalItems} records
//             </p>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={page <= 1 || loading}
//                 onClick={() => setPage((current) => current - 1)}
//                 className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 <ChevronLeft size={16} />
//                 Previous
//               </button>

//               <span className="px-2 text-sm font-medium text-slate-700">
//                 {page} / {totalPages}
//               </span>

//               <button
//                 type="button"
//                 disabled={page >= totalPages || loading}
//                 onClick={() => setPage((current) => current + 1)}
//                 className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 Next
//                 <ChevronRight size={16} />
//               </button>
//             </div>
//           </div>
//         </section>
//       </div>

//       {/* Edit equipment modal */}
//       {editing && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
//           <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 p-5">
//               <div>
//                 <h2 className="text-lg font-bold text-slate-900">
//                   Update Equipment
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Edit equipment listing information.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setEditing(null)}
//                 className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form
//               key={editing._id}
//               onSubmit={handleUpdate}
//               className="max-h-[75vh] space-y-4 overflow-y-auto p-5"
//             >
//               <div className="grid gap-4 sm:grid-cols-2">
//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Equipment Name
//                   <input
//                     name="name"
//                     required
//                     defaultValue={editing.name}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Category
//                   <input
//                     name="category"
//                     required
//                     defaultValue={editing.category}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Rental Price (৳)
//                   <input
//                     name="rentalPrice"
//                     type="number"
//                     min="1"
//                     required
//                     defaultValue={editing.rentalPrice}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Rental Type
//                   <input
//                     name="rentalType"
//                     required
//                     defaultValue={editing.rentalType}
//                     placeholder="daily, hourly, weekly..."
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Available Quantity
//                   <input
//                     name="availableQuantity"
//                     type="number"
//                     min="0"
//                     required
//                     defaultValue={editing.availableQuantity}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Condition
//                   <input
//                     name="condition"
//                     defaultValue={editing.condition}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Brand
//                   <input
//                     name="brand"
//                     defaultValue={editing.brand || ""}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm font-medium text-slate-700">
//                   Model
//                   <input
//                     name="model"
//                     defaultValue={editing.model || ""}
//                     className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                   />
//                 </label>
//               </div>

//               <label className="block space-y-1.5 text-sm font-medium text-slate-700">
//                 Location
//                 <input
//                   name="location"
//                   defaultValue={editing.location}
//                   className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                 />
//               </label>

//               <label className="block space-y-1.5 text-sm font-medium text-slate-700">
//                 Image URL
//                 <input
//                   name="image"
//                   type="url"
//                   defaultValue={editing.image || ""}
//                   className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                 />
//               </label>

//               <label className="block space-y-1.5 text-sm font-medium text-slate-700">
//                 Description
//                 <textarea
//                   name="description"
//                   rows={3}
//                   defaultValue={editing.description || ""}
//                   className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                 />
//               </label>

//               <label className="block space-y-1.5 text-sm font-medium text-slate-700">
//                 Rental Terms
//                 <textarea
//                   name="rentalTerms"
//                   rows={3}
//                   defaultValue={editing.rentalTerms || ""}
//                   className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
//                 />
//               </label>

//               <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
//                 <button
//                   type="button"
//                   onClick={() => setEditing(null)}
//                   className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={actionId === editing._id}
//                   className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
//                 >
//                   {actionId === editing._id ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }



"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  Search,
  Package,
  CheckCircle2,
  Clock,
  XCircle,
  RefreshCw,
  Pencil,
  Trash2,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  MapPin,
  ImageIcon,
} from "lucide-react";

import {
  getAdminEquipment,
  updateAdminEquipment,
  updateAdminEquipmentStatus,
  deleteAdminEquipment,
  type Equipment,
  type EquipmentStatus,
  type EquipmentStats,
} from "@/lib/api/admin-equipment";

// ==========================================
// CONSTANTS
// ==========================================

const EMPTY_STATS: EquipmentStats = {
  total: 0,
  pending: 0,
  approved: 0,
  rejected: 0,
};

// ==========================================
// STATUS BADGE
// ==========================================

function StatusBadge({ status }: { status: EquipmentStatus }) {
  const styles: Record<EquipmentStatus, string> = {
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    rejected: "bg-red-50 text-red-700 ring-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// ==========================================
// STAT CARD
// ==========================================

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  bg,
}: {
  title: string;
  value: number;
  icon: typeof Package;
  color: string;
  bg: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {Number(value || 0).toLocaleString()}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${bg} ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function AdminEquipmentPage() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [stats, setStats] = useState<EquipmentStats>(EMPTY_STATS);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<EquipmentStatus | "all">("all");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [actionId, setActionId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Equipment | null>(null);

  // ==========================================
  // LOAD EQUIPMENT
  // ==========================================

  const loadEquipment = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getAdminEquipment({
        page,
        limit: 10,
        search,
        status,
      });

      // IMPORTANT:
      // API returns "equipment", not "data".
      const records = Array.isArray(result.equipment)
        ? result.equipment
        : [];

      setEquipment(records);

      setStats({
        total: Number(result.stats?.total ?? 0),
        pending: Number(result.stats?.pending ?? 0),
        approved: Number(result.stats?.approved ?? 0),
        rejected: Number(result.stats?.rejected ?? 0),
      });

      setTotalPages(
        Math.max(1, Number(result.pagination?.totalPages ?? 1))
      );

      setTotalItems(
        Number(result.pagination?.total ?? records.length)
      );

      console.log("Admin equipment loaded:", records);
      console.log("Equipment count:", records.length);
    } catch (err) {
      console.error("Admin equipment error:", err);

      setEquipment([]);
      setStats(EMPTY_STATS);
      setTotalPages(1);
      setTotalItems(0);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load equipment."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadEquipment();
    }, 300);

    return () => window.clearTimeout(timer);
  }, [loadEquipment]);

  // ==========================================
  // APPROVE / REJECT
  // ==========================================

  async function handleStatusChange(
    id: string,
    nextStatus: EquipmentStatus
  ) {
    const confirmed = window.confirm(
      `Are you sure you want to ${nextStatus} this equipment?`
    );

    if (!confirmed) return;

    try {
      setActionId(id);
      setError("");
      setSuccess("");

      await updateAdminEquipmentStatus(id, nextStatus);

      setSuccess(`Equipment ${nextStatus} successfully.`);

      await loadEquipment();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update equipment status."
      );
    } finally {
      setActionId(null);
    }
  }

  // ==========================================
  // DELETE
  // ==========================================

  async function handleDelete(item: Equipment) {
    const confirmed = window.confirm(
      `Delete "${item.name}" permanently? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setActionId(item._id);
      setError("");
      setSuccess("");

      await deleteAdminEquipment(item._id);

      setSuccess("Equipment deleted successfully.");

      if (equipment.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await loadEquipment();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete equipment."
      );
    } finally {
      setActionId(null);
    }
  }

  // ==========================================
  // EDIT EQUIPMENT
  // ==========================================

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editing) return;

    const formData = new FormData(event.currentTarget);

    // Use the actual MongoDB field names.
    const data = {
      name: String(formData.get("name") || ""),
      category: String(formData.get("category") || ""),
      location: String(formData.get("location") || ""),
      description: String(formData.get("description") || ""),
      price: Number(formData.get("price")),
      rentalType: String(formData.get("rentalType") || ""),
      quantity: Number(formData.get("quantity")),
      condition: String(formData.get("condition") || ""),
      brand: String(formData.get("brand") || ""),
      model: String(formData.get("model") || ""),
      image: String(formData.get("image") || ""),
      terms: String(formData.get("terms") || ""),
    };

    try {
      setActionId(editing._id);
      setError("");
      setSuccess("");

      await updateAdminEquipment(editing._id, data);

      setEditing(null);
      setSuccess("Equipment updated successfully.");

      await loadEquipment();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update equipment."
      );
    } finally {
      setActionId(null);
    }
  }

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleFilter(value: string) {
    setStatus(value as EquipmentStatus | "all");
    setPage(1);
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="min-h-screen bg-slate-50/80 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* HEADER */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Package size={15} />
              Admin Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              All Equipment
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Review, approve, update, and manage equipment listings
              submitted by owners.
            </p>
          </div>

          <button
            type="button"
            onClick={loadEquipment}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </section>

        {/* NOTIFICATIONS */}
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <XCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Equipment"
            value={stats.total}
            icon={Package}
            color="text-blue-600"
            bg="bg-blue-50"
          />

          <StatCard
            title="Pending Review"
            value={stats.pending}
            icon={Clock}
            color="text-amber-600"
            bg="bg-amber-50"
          />

          <StatCard
            title="Approved"
            value={stats.approved}
            icon={CheckCircle2}
            color="text-emerald-600"
            bg="bg-emerald-50"
          />

          <StatCard
            title="Rejected"
            value={stats.rejected}
            icon={XCircle}
            color="text-red-600"
            bg="bg-red-50"
          />
        </section>

        {/* SEARCH AND FILTER */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) =>
                  handleSearch(event.target.value)
                }
                placeholder="Search equipment, category, or owner..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <select
                value={status}
                onChange={(event) =>
                  handleFilter(event.target.value)
                }
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-8 text-sm text-slate-700 outline-none focus:border-orange-400 sm:w-48"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </section>

        {/* EQUIPMENT TABLE */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Equipment Listings
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {totalItems} equipment records found
              </p>
            </div>

            <span className="text-xs text-slate-400">
              Showing page {page} of {totalPages}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Equipment</th>
                  <th className="px-5 py-4 font-semibold">Owner</th>
                  <th className="px-5 py-4 font-semibold">Rental Price</th>
                  <th className="px-5 py-4 font-semibold">Quantity</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-16 text-center">
                      <RefreshCw
                        className="mx-auto animate-spin text-orange-500"
                        size={24}
                      />

                      <p className="mt-3 text-sm text-slate-500">
                        Loading equipment...
                      </p>
                    </td>
                  </tr>
                ) : equipment.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-16 text-center">
                      <Package
                        className="mx-auto text-slate-300"
                        size={35}
                      />

                      <p className="mt-3 font-semibold text-slate-700">
                        No equipment found
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        Try changing your search or status filter.
                      </p>
                    </td>
                  </tr>
                ) : (
                  equipment.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-slate-50/70"
                    >
                      {/* EQUIPMENT */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-slate-400">
                                <ImageIcon size={20} />
                              </div>
                            )}
                          </div>

                          <div className="max-w-[230px]">
                            <p className="truncate text-sm font-semibold text-slate-900">
                              {item.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {item.category}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                              <MapPin size={12} />
                              {item.location || "Location not provided"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* OWNER */}
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-800">
                          {item.ownerName || "Unknown owner"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {item.ownerEmail || "No email"}
                        </p>
                      </td>

                      {/* PRICE: MongoDB uses price */}
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-900">
                          ৳{Number(item.price || 0).toLocaleString()}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          / {item.rentalType || "daily"}
                        </p>
                      </td>

                      {/* QUANTITY: MongoDB uses quantity */}
                      <td className="px-5 py-4">
                        <span className="text-sm font-medium text-slate-700">
                          {item.quantity ?? 0}
                        </span>
                      </td>

                      {/* STATUS */}
                      <td className="px-5 py-4">
                        <StatusBadge
                          status={item.status || "pending"}
                        />
                      </td>

                      {/* ACTIONS */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {item.status === "pending" && (
                            <>
                              <button
                                type="button"
                                title="Approve equipment"
                                disabled={actionId === item._id}
                                onClick={() =>
                                  handleStatusChange(
                                    item._id,
                                    "approved"
                                  )
                                }
                                className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                              >
                                <Check size={16} />
                              </button>

                              <button
                                type="button"
                                title="Reject equipment"
                                disabled={actionId === item._id}
                                onClick={() =>
                                  handleStatusChange(
                                    item._id,
                                    "rejected"
                                  )
                                }
                                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                              >
                                <X size={16} />
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            title="Update equipment"
                            disabled={actionId === item._id}
                            onClick={() => setEditing(item)}
                            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-50"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete equipment"
                            disabled={actionId === item._id}
                            onClick={() => handleDelete(item)}
                            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Showing {equipment.length} of {totalItems} records
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() =>
                  setPage((current) => current - 1)
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="px-2 text-sm font-medium text-slate-700">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() =>
                  setPage((current) => current + 1)
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* EDIT MODAL */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Update Equipment
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Edit equipment listing information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form
              key={editing._id}
              onSubmit={handleUpdate}
              className="max-h-[75vh] space-y-4 overflow-y-auto p-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Equipment Name
                  <input
                    name="name"
                    required
                    defaultValue={editing.name}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Category
                  <input
                    name="category"
                    required
                    defaultValue={editing.category}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Rental Price (৳)
                  <input
                    name="price"
                    type="number"
                    min="1"
                    required
                    defaultValue={editing.price}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Rental Type
                  <input
                    name="rentalType"
                    required
                    defaultValue={editing.rentalType}
                    placeholder="daily, weekly, monthly..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Quantity
                  <input
                    name="quantity"
                    type="number"
                    min="0"
                    required
                    defaultValue={editing.quantity}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Condition
                  <input
                    name="condition"
                    defaultValue={editing.condition}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Brand
                  <input
                    name="brand"
                    defaultValue={editing.brand || ""}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>

                <label className="space-y-1.5 text-sm font-medium text-slate-700">
                  Model
                  <input
                    name="model"
                    defaultValue={editing.model || ""}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                  />
                </label>
              </div>

              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                Location
                <input
                  name="location"
                  defaultValue={editing.location}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                />
              </label>

              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                Image URL
                <input
                  name="image"
                  type="url"
                  defaultValue={editing.image || ""}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                />
              </label>

              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                Description
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={editing.description || ""}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                />
              </label>

              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                Rental Terms
                <textarea
                  name="terms"
                  rows={3}
                  defaultValue={editing.terms || ""}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange-400"
                />
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={actionId === editing._id}
                  className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
                >
                  {actionId === editing._id
                    ? "Saving..."
                    : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

