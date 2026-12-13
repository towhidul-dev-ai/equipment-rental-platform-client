

// "use client";

// import { useCallback, useEffect, useState } from "react";
// import type { FormEvent, ElementType, ReactNode } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Package,
//   MapPin,
//   CalendarDays,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   Pencil,
//   Trash2,
//   RefreshCw,
//   AlertCircle,
//   Tag,
//   Layers,
//   ShieldCheck,
//   Info,
//   X,
//   Save,
// } from "lucide-react";
// import { toast } from "sonner";

// import { authClient } from "@/lib/auth-client";
// import { apiFetch } from "@/lib/api/apiFetch";
// import type { Equipment, EquipmentInput } from "@/lib/api/owner";

// function formatPrice(price: number) {
//   return new Intl.NumberFormat("en-BD", {
//     style: "currency",
//     currency: "BDT",
//     maximumFractionDigits: 0,
//   }).format(price);
// }

// function formatDate(date?: string) {
//   if (!date) return "Not available";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) {
//     return "Not available";
//   }

//   return parsed.toLocaleDateString("en-BD", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   });
// }

// function StatusBadge({ status }: { status?: string }) {
//   const current = status || "pending";

//   const styles: Record<string, string> = {
//     pending: "bg-amber-50 text-amber-700 ring-amber-200",
//     approved: "bg-green-50 text-green-700 ring-green-200",
//     rejected: "bg-red-50 text-red-700 ring-red-200",
//   };

//   const icons: Record<string, ElementType> = {
//     pending: Clock,
//     approved: CheckCircle2,
//     rejected: XCircle,
//   };

//   const Icon = icons[current] || Clock;

//   return (
//     <span
//       className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${
//         styles[current] ||
//         "bg-slate-100 text-slate-600 ring-slate-200"
//       }`}
//     >
//       <Icon size={14} />
//       {current}
//     </span>
//   );
// }

// function InfoCard({
//   icon: Icon,
//   label,
//   value,
// }: {
//   icon: ElementType;
//   label: string;
//   value: string | number;
// }) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white p-4">
//       <div className="flex items-center gap-2 text-slate-400">
//         <Icon size={17} />
//         <span className="text-xs font-medium uppercase tracking-wide">
//           {label}
//         </span>
//       </div>

//       <p className="mt-2 break-words text-base font-semibold capitalize text-slate-900">
//         {value}
//       </p>
//     </div>
//   );
// }

// function FormField({
//   label,
//   children,
// }: {
//   label: string;
//   children: ReactNode;
// }) {
//   return (
//     <div>
//       <label className="mb-2 block text-sm font-semibold text-slate-700">
//         {label}
//       </label>
//       {children}
//     </div>
//   );
// }

// const inputClass =
//   "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#14532D] focus:ring-2 focus:ring-green-100";

// export default function EquipmentDetailsClient() {
//   const params = useParams<{ id: string }>();
//   const router = useRouter();

//   const equipmentId = params.id;

//   const { data: session, isPending } = authClient.useSession();

//   const ownerId = session?.user?.id;
//   const userRole = session?.user?.role;

//   const [equipment, setEquipment] = useState<Equipment | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [deleting, setDeleting] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);

//   const [form, setForm] = useState<EquipmentInput | null>(null);
//   const [additionalImagesText, setAdditionalImagesText] = useState("");

//   const isOwner =
//     !!equipment &&
//     !!ownerId &&
//     String(equipment.ownerId) === String(ownerId);

//   // LOAD EQUIPMENT
//   const loadEquipment = useCallback(async () => {
//     if (!equipmentId) {
//       setError("Equipment ID is missing.");
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");

//       // Uses apiFetch to attach the JWT Bearer token.
//       const response = await apiFetch<{
//         success: boolean;
//         message?: string;
//         data?: Equipment;
//       }>(
//         `/owner/equipment/${encodeURIComponent(equipmentId)}`,
//         {
//           method: "GET",
//           cache: "no-store",
//         }
//       );

//       if (!response.success || !response.data) {
//         throw new Error(
//           response.message || "Equipment information was not found."
//         );
//       }

//       setEquipment(response.data);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Failed to load equipment details."
//       );
//       setEquipment(null);
//     } finally {
//       setLoading(false);
//     }
//   }, [equipmentId]);

//   useEffect(() => {
//     if (isPending) return;

//     if (!ownerId) {
//       setLoading(false);
//       setError("Please log in to view your equipment.");
//       router.replace("/signin");
//       return;
//     }

//     if (userRole && userRole !== "owner") {
//       setLoading(false);
//       setError("Only owner accounts can access this page.");
//       return;
//     }

//     loadEquipment();
//   }, [isPending, ownerId, userRole, loadEquipment, router]);

//   // OPEN EDIT MODAL
//   function openEditModal() {
//     if (!equipment || !isOwner) {
//       toast.error("You cannot edit this equipment.");
//       return;
//     }

//     setForm({
//       name: equipment.name || "",
//       description: equipment.description || "",
//       category: equipment.category || "",
//       location: equipment.location || "",
//       price: equipment.price || 0,
//       rentalType: equipment.rentalType || "daily",
//       quantity: equipment.quantity || 1,
//       condition: equipment.condition || "good",
//       brand: equipment.brand || "",
//       model: equipment.model || "",
//       image: equipment.image || "",
//       additionalImages: equipment.additionalImages || [],
//       terms: equipment.terms || "",
//     });

//     setAdditionalImagesText(
//       (equipment.additionalImages || []).join("\n")
//     );

//     setShowEditModal(true);
//   }

//   // UPDATE FORM
//   function updateForm<K extends keyof EquipmentInput>(
//     field: K,
//     value: EquipmentInput[K]
//   ) {
//     setForm((previous) =>
//       previous ? { ...previous, [field]: value } : previous
//     );
//   }

//   // UPDATE EQUIPMENT
//   async function handleUpdate(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     if (!equipment?._id || !ownerId || !form) {
//       toast.error("Equipment or owner information is missing.");
//       return;
//     }

//     if (!isOwner) {
//       toast.error("You are not authorized to update this equipment.");
//       return;
//     }

//     if (
//       !form.name.trim() ||
//       !form.description.trim() ||
//       !form.category.trim() ||
//       !form.location.trim() ||
//       !form.image.trim()
//     ) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }

//     if (
//       !Number.isFinite(Number(form.price)) ||
//       Number(form.price) <= 0 ||
//       !Number.isInteger(Number(form.quantity)) ||
//       Number(form.quantity) < 1
//     ) {
//       toast.error("Enter a valid price and quantity.");
//       return;
//     }

//     const additionalImages = additionalImagesText
//       .split(/[\n,]+/)
//       .map((image) => image.trim())
//       .filter(Boolean);

//     const updatedData: EquipmentInput = {
//       ...form,
//       name: form.name.trim(),
//       description: form.description.trim(),
//       category: form.category.trim(),
//       location: form.location.trim(),
//       image: form.image.trim(),
//       price: Number(form.price),
//       quantity: Number(form.quantity),
//       additionalImages,
//     };

//     try {
//       setSaving(true);

//       await apiFetch(`/equipment/${equipment._id}`, {
//         method: "PATCH",
//         body: JSON.stringify(updatedData),
//       });

//       toast.success("Equipment updated successfully!");

//       setShowEditModal(false);

//       await loadEquipment();
//       router.refresh();
//     } catch (err) {
//       toast.error(
//         err instanceof Error
//           ? err.message
//           : "Failed to update equipment."
//       );
//     } finally {
//       setSaving(false);
//     }
//   }

//   // DELETE EQUIPMENT
//   async function handleDelete() {
//     if (!equipment?._id || !ownerId) {
//       toast.error("Equipment or owner information is missing.");
//       return;
//     }

//     if (!isOwner) {
//       toast.error("You are not authorized to delete this equipment.");
//       return;
//     }

//     try {
//       setDeleting(true);

//       await apiFetch(`/equipment/${equipment._id}`, {
//         method: "DELETE",
//       });

//       toast.success("Equipment deleted successfully!");

//       router.push("/owner/dashboard/my-equipment");
//       router.refresh();
//     } catch (err) {
//       toast.error(
//         err instanceof Error
//           ? err.message
//           : "Failed to delete equipment."
//       );
//     } finally {
//       setDeleting(false);
//       setShowDeleteConfirm(false);
//     }
//   }

//   // LOADING
//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-[65vh] items-center justify-center">
//         <div className="text-center">
//           <RefreshCw
//             size={32}
//             className="mx-auto animate-spin text-[#14532D]"
//           />
//           <p className="mt-4 text-sm font-medium text-slate-500">
//             Loading equipment details...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ERROR
//   if (error || !equipment) {
//     return (
//       <div className="mx-auto max-w-xl px-4 py-16">
//         <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
//           <AlertCircle size={42} className="mx-auto text-red-500" />

//           <h2 className="mt-4 text-xl font-bold text-slate-900">
//             Unable to load equipment
//           </h2>

//           <p className="mt-2 text-sm text-slate-500">
//             {error || "Equipment information could not be found."}
//           </p>

//           <div className="mt-6 flex justify-center gap-3">
//             <button
//               onClick={loadEquipment}
//               className="rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
//             >
//               Try Again
//             </button>

//             <Link
//               href="/owner/dashboard/my-equipment"
//               className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//             >
//               Go Back
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-7xl space-y-6 pb-12">
//       {/* HEADER */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div className="flex items-start gap-3">
//           <Link
//             href="/owner/dashboard/my-equipment"
//             className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
//             aria-label="Back to my equipment"
//           >
//             <ArrowLeft size={19} />
//           </Link>

//           <div>
//             <p className="text-sm font-medium text-[#14532D]">
//               Owner Dashboard / My Equipment
//             </p>

//             <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
//               Equipment Details
//             </h1>

//             <p className="mt-1 text-sm text-slate-500">
//               View and manage your equipment listing.
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={loadEquipment}
//             className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//           >
//             <RefreshCw size={16} />
//             Refresh
//           </button>

//           {isOwner && (
//             <button
//               onClick={openEditModal}
//               className="inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
//             >
//               <Pencil size={16} />
//               Update Equipment
//             </button>
//           )}
//         </div>
//       </div>

//       {!isOwner && (
//         <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
//           You can view this equipment, but only its owner can update or delete it.
//         </div>
//       )}

//       {/* MAIN CONTENT */}
//       <div className="grid items-start gap-6 lg:grid-cols-3">
//         <div className="space-y-6 lg:col-span-2">
//           {/* IMAGE AND DESCRIPTION */}
//           <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//             <div className="relative bg-slate-100">
//               {equipment.image ? (
//                 <img
//                   src={equipment.image}
//                   alt={equipment.name}
//                   className="h-[300px] w-full object-cover sm:h-[420px]"
//                 />
//               ) : (
//                 <div className="flex h-[300px] items-center justify-center text-slate-400">
//                   <Package size={64} />
//                 </div>
//               )}

//               <div className="absolute left-4 top-4">
//                 <StatusBadge status={equipment.status} />
//               </div>
//             </div>

//             <div className="space-y-4 p-5 sm:p-7">
//               <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
//                 <div>
//                   <p className="text-sm font-medium text-[#14532D]">
//                     {equipment.category}
//                   </p>

//                   <h2 className="mt-1 text-2xl font-bold text-slate-900">
//                     {equipment.name}
//                   </h2>

//                   <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
//                     <MapPin size={16} />
//                     {equipment.location}
//                   </p>
//                 </div>

//                 <div className="rounded-xl bg-green-50 px-4 py-3 sm:text-right">
//                   <p className="text-xs font-medium text-[#14532D]">
//                     Rental Price
//                   </p>

//                   <p className="mt-1 text-2xl font-bold text-[#14532D]">
//                     {formatPrice(equipment.price)}
//                   </p>

//                   <p className="text-xs text-green-700">
//                     Per {equipment.rentalType}
//                   </p>
//                 </div>
//               </div>

//               <div className="border-t border-slate-100 pt-5">
//                 <h3 className="flex items-center gap-2 font-bold text-slate-900">
//                   <Info size={18} className="text-[#14532D]" />
//                   Description
//                 </h3>

//                 <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
//                   {equipment.description || "No description provided."}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* SPECIFICATIONS */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//             <h3 className="text-lg font-bold text-slate-900">
//               Equipment Specifications
//             </h3>

//             <p className="mt-1 text-sm text-slate-500">
//               Important information about your equipment.
//             </p>

//             <div className="mt-5 grid gap-4 sm:grid-cols-2">
//               <InfoCard icon={Tag} label="Category" value={equipment.category} />
//               <InfoCard icon={Package} label="Condition" value={equipment.condition} />
//               <InfoCard icon={Layers} label="Available Quantity" value={equipment.quantity} />
//               <InfoCard icon={Clock} label="Rental Type" value={equipment.rentalType} />
//               <InfoCard icon={Info} label="Brand" value={equipment.brand || "Not provided"} />
//               <InfoCard icon={Package} label="Model" value={equipment.model || "Not provided"} />
//             </div>
//           </div>

//           {/* ADDITIONAL IMAGES */}
//           {equipment.additionalImages?.length ? (
//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//               <h3 className="text-lg font-bold text-slate-900">
//                 Additional Images
//               </h3>

//               <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
//                 {equipment.additionalImages.map((image, index) => (
//                   <img
//                     key={`${image}-${index}`}
//                     src={image}
//                     alt={`${equipment.name} image ${index + 1}`}
//                     className="h-36 w-full rounded-xl border border-slate-100 object-cover"
//                   />
//                 ))}
//               </div>
//             </div>
//           ) : null}

//           {/* RENTAL TERMS */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//             <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
//               <ShieldCheck size={20} className="text-[#14532D]" />
//               Rental Terms and Conditions
//             </h3>

//             <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
//               {equipment.terms || "No rental terms have been added."}
//             </p>
//           </div>
//         </div>

//         {/* RIGHT SIDEBAR */}
//         <div className="space-y-5">
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//             <h3 className="font-bold text-slate-900">
//               Listing Information
//             </h3>

//             <div className="mt-5 space-y-5">
//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                   Listing Status
//                 </p>
//                 <div className="mt-2">
//                   <StatusBadge status={equipment.status} />
//                 </div>
//               </div>

//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                   Date Added
//                 </p>
//                 <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
//                   <CalendarDays size={16} className="text-slate-400" />
//                   {formatDate(equipment.createdAt)}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                   Last Updated
//                 </p>
//                 <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
//                   <CalendarDays size={16} className="text-slate-400" />
//                   {formatDate(equipment.updatedAt)}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
//             <div className="flex items-center gap-2 text-[#14532D]">
//               <Info size={19} />
//               <h3 className="font-bold">Approval Information</h3>
//             </div>

//             <p className="mt-3 text-sm leading-6 text-green-900">
//               {equipment.status === "approved"
//                 ? "Your equipment listing has been approved."
//                 : equipment.status === "rejected"
//                   ? "Your equipment listing was rejected. Review the information and contact the administrator if needed."
//                   : "Your equipment listing is waiting for administrator review. It will become available according to the platform's approval process."}
//             </p>
//           </div>

//           <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
//             <h3 className="font-bold text-slate-900">
//               Manage Listing
//             </h3>

//             <p className="mt-2 text-sm leading-6 text-slate-500">
//               Update your equipment information or remove this listing.
//             </p>

//             {isOwner && (
//               <div className="mt-5 space-y-3">
//                 <button
//                   onClick={openEditModal}
//                   className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//                 >
//                   <Pencil size={16} />
//                   Update Equipment
//                 </button>

//                 <button
//                   onClick={() => setShowDeleteConfirm(true)}
//                   className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
//                 >
//                   <Trash2 size={16} />
//                   Delete Equipment
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* EDIT EQUIPMENT MODAL */}
//       {showEditModal && form && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
//           <div className="my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
//             <div className="sticky top-0 flex items-center justify-between rounded-t-2xl border-b border-slate-100 bg-white p-5">
//               <div>
//                 <h2 className="text-xl font-bold text-slate-900">
//                   Update Equipment
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Edit your equipment listing information.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowEditModal(false)}
//                 disabled={saving}
//                 className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
//                 aria-label="Close edit form"
//               >
//                 <X size={21} />
//               </button>
//             </div>

//             <form onSubmit={handleUpdate}>
//               <div className="grid max-h-[65vh] gap-5 overflow-y-auto p-5 sm:grid-cols-2">
//                 <FormField label="Equipment Name *">
//                   <input
//                     className={inputClass}
//                     value={form.name}
//                     onChange={(e) => updateForm("name", e.target.value)}
//                     required
//                   />
//                 </FormField>

//                 <FormField label="Category *">
//                   <input
//                     className={inputClass}
//                     value={form.category}
//                     onChange={(e) => updateForm("category", e.target.value)}
//                     required
//                   />
//                 </FormField>

//                 <FormField label="Location *">
//                   <input
//                     className={inputClass}
//                     value={form.location}
//                     onChange={(e) => updateForm("location", e.target.value)}
//                     required
//                   />
//                 </FormField>

//                 <FormField label="Rental Price (৳) *">
//                   <input
//                     type="number"
//                     min="1"
//                     className={inputClass}
//                     value={form.price}
//                     onChange={(e) =>
//                       updateForm("price", Number(e.target.value))
//                     }
//                     required
//                   />
//                 </FormField>

//                 <FormField label="Rental Type *">
//                   <select
//                     className={inputClass}
//                     value={form.rentalType}
//                     onChange={(e) =>
//                       updateForm(
//                         "rentalType",
//                         e.target.value as EquipmentInput["rentalType"]
//                       )
//                     }
//                   >
//                     <option value="daily">Daily</option>
//                     <option value="weekly">Weekly</option>
//                     <option value="monthly">Monthly</option>
//                   </select>
//                 </FormField>

//                 <FormField label="Available Quantity *">
//                   <input
//                     type="number"
//                     min="1"
//                     step="1"
//                     className={inputClass}
//                     value={form.quantity}
//                     onChange={(e) =>
//                       updateForm("quantity", Number(e.target.value))
//                     }
//                     required
//                   />
//                 </FormField>

//                 <FormField label="Condition *">
//                   <select
//                     className={inputClass}
//                     value={form.condition}
//                     onChange={(e) =>
//                       updateForm(
//                         "condition",
//                         e.target.value as EquipmentInput["condition"]
//                       )
//                     }
//                   >
//                     <option value="new">New</option>
//                     <option value="like-new">Like New</option>
//                     <option value="good">Good</option>
//                     <option value="fair">Fair</option>
//                   </select>
//                 </FormField>

//                 <FormField label="Brand">
//                   <input
//                     className={inputClass}
//                     value={form.brand || ""}
//                     onChange={(e) => updateForm("brand", e.target.value)}
//                   />
//                 </FormField>

//                 <FormField label="Model">
//                   <input
//                     className={inputClass}
//                     value={form.model || ""}
//                     onChange={(e) => updateForm("model", e.target.value)}
//                   />
//                 </FormField>

//                 <FormField label="Main Image URL *">
//                   <input
//                     type="url"
//                     className={inputClass}
//                     value={form.image}
//                     onChange={(e) => updateForm("image", e.target.value)}
//                     required
//                   />
//                 </FormField>

//                 <div className="sm:col-span-2">
//                   <FormField label="Description *">
//                     <textarea
//                       rows={4}
//                       className={inputClass}
//                       value={form.description}
//                       onChange={(e) =>
//                         updateForm("description", e.target.value)
//                       }
//                       required
//                     />
//                   </FormField>
//                 </div>

//                 <div className="sm:col-span-2">
//                   <FormField label="Additional Image URLs">
//                     <textarea
//                       rows={3}
//                       className={inputClass}
//                       placeholder="Enter one image URL per line"
//                       value={additionalImagesText}
//                       onChange={(e) =>
//                         setAdditionalImagesText(e.target.value)
//                       }
//                     />
//                     <p className="mt-1 text-xs text-slate-400">
//                       Enter one URL per line, or separate URLs with commas.
//                     </p>
//                   </FormField>
//                 </div>

//                 <div className="sm:col-span-2">
//                   <FormField label="Rental Terms and Conditions">
//                     <textarea
//                       rows={4}
//                       className={inputClass}
//                       value={form.terms || ""}
//                       onChange={(e) => updateForm("terms", e.target.value)}
//                     />
//                   </FormField>
//                 </div>
//               </div>

//               <div className="flex flex-col-reverse justify-end gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50 p-5 sm:flex-row">
//                 <button
//                   type="button"
//                   disabled={saving}
//                   onClick={() => setShowEditModal(false)}
//                   className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving ? (
//                     <RefreshCw size={16} className="animate-spin" />
//                   ) : (
//                     <Save size={16} />
//                   )}
//                   {saving ? "Saving Changes..." : "Save Changes"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* DELETE CONFIRMATION */}
//       {showDeleteConfirm && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
//           <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
//             <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
//               <Trash2 size={23} />
//             </div>

//             <h3 className="mt-4 text-center text-lg font-bold text-slate-900">
//               Delete Equipment?
//             </h3>

//             <p className="mt-2 text-center text-sm leading-6 text-slate-500">
//               Are you sure you want to delete &quot;{equipment.name}&quot;?
//               This action cannot be undone.
//             </p>

//             <div className="mt-6 flex justify-center gap-3">
//               <button
//                 disabled={deleting}
//                 onClick={() => setShowDeleteConfirm(false)}
//                 className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 disabled={deleting}
//                 onClick={handleDelete}
//                 className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
//               >
//                 {deleting ? (
//                   <RefreshCw size={16} className="animate-spin" />
//                 ) : (
//                   <Trash2 size={16} />
//                 )}
//                 {deleting ? "Deleting..." : "Yes, Delete"}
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
import { useRouter } from "next/navigation";
import {
  Package,
  Plus,
  Search,
  RefreshCw,
  MapPin,
  CalendarDays,
  Pencil,
  Trash2,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Filter,
  Layers,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import {
  getMyEquipment,
  deleteEquipment,
  type Equipment,
  type EquipmentStatus,
} from "@/lib/api/owner";

// ==========================================
// HELPERS
// ==========================================

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(price || 0);
}

function formatDate(date?: string) {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Not available";
  }

  return parsed.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: EquipmentStatus }) {
  const styles = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    approved: "bg-green-50 text-green-700 border-green-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
  };

  const icons = {
    pending: Clock,
    approved: CheckCircle2,
    rejected: XCircle,
  };

  const Icon = icons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${styles[status]}`}
    >
      <Icon size={14} />
      {status}
    </span>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function MyEquipmentPage() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    EquipmentStatus | "all"
  >("all");

  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Equipment | null>(null);

  // ==========================================
  // LOAD OWNER EQUIPMENT
  // ==========================================

  const loadEquipment = useCallback(async () => {
    try {
      setError("");
      setRefreshing(true);

      const result = await getMyEquipment();

      if (!result.success) {
        throw new Error("Unable to load your equipment.");
      }

      // Includes pending, approved and rejected listings.
      setEquipment(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to load your equipment.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // ==========================================
  // AUTHENTICATION
  // ==========================================

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/signin");
      return;
    }

    if (session.user.role !== "owner") {
      toast.error("Only owner accounts can access this page.");
      router.replace("/");
      return;
    }

    loadEquipment();
  }, [isPending, session, router, loadEquipment]);

  // ==========================================
  // FILTER EQUIPMENT
  // ==========================================

  const filteredEquipment = useMemo(() => {
    return equipment.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [equipment, search, statusFilter]);

  // ==========================================
  // STATISTICS
  // ==========================================

  const stats = useMemo(() => {
    return {
      total: equipment.length,
      pending: equipment.filter((item) => item.status === "pending").length,
      approved: equipment.filter((item) => item.status === "approved").length,
      rejected: equipment.filter((item) => item.status === "rejected").length,
    };
  }, [equipment]);

  // ==========================================
  // DELETE EQUIPMENT
  // ==========================================

  async function handleDelete() {
    if (!deleteTarget?._id) return;

    try {
      setDeletingId(deleteTarget._id);

      await deleteEquipment(deleteTarget._id);

      setEquipment((previous) =>
        previous.filter((item) => item._id !== deleteTarget._id)
      );

      toast.success("Equipment deleted successfully.");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to delete equipment."
      );
    } finally {
      setDeletingId(null);
    }
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (isPending || loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={34}
            className="mx-auto animate-spin text-[#14532D]"
          />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your equipment...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-12">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#14532D]">
            Owner Dashboard
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            My Equipment
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your equipment listings and track their approval status.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={loadEquipment}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link
            href="/owner/dashboard/add-equipment"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800"
          >
            <Plus size={18} />
            Add Equipment
          </Link>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className="shrink-0 text-red-600" size={20} />
            <p className="text-sm text-red-700">{error}</p>
          </div>

          <button
            onClick={loadEquipment}
            className="text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* STATISTICS */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-green-50 p-3 text-[#14532D]">
              <Package size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              All listings
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold text-slate-900">
            {stats.total}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Total Equipment
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Clock size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Under review
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold text-slate-900">
            {stats.pending}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Pending
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Published
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold text-slate-900">
            {stats.approved}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Approved
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <XCircle size={21} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Not approved
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold text-slate-900">
            {stats.rejected}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Rejected
          </p>
        </div>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search equipment, category or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="relative md:w-56">
            <Filter
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as EquipmentStatus | "all")
              }
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none focus:border-[#14532D]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing {filteredEquipment.length} of {equipment.length} equipment
          </span>

          {(search || statusFilter !== "all") && (
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
              className="font-semibold text-[#14532D] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* EQUIPMENT LIST */}
      {filteredEquipment.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-[#14532D]">
            {equipment.length === 0 ? (
              <Package size={30} />
            ) : (
              <Search size={30} />
            )}
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            {equipment.length === 0
              ? "No equipment added yet"
              : "No matching equipment found"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {equipment.length === 0
              ? "Start listing your equipment on Rentora. Your new listings will appear here, including those waiting for approval."
              : "Try changing your search keyword or selecting another status."}
          </p>

          {equipment.length === 0 ? (
            <Link
              href="/owner/dashboard/add-equipment"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >
              <Plus size={18} />
              Add Your First Equipment
            </Link>
          ) : (
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
              className="mt-6 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredEquipment.map((item) => (
            <div
              key={item._id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* IMAGE */}
              <div className="relative h-52 overflow-hidden bg-slate-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">
                    <Package size={48} />
                  </div>
                )}

                <div className="absolute left-3 top-3">
                  <StatusBadge status={item.status || "pending"} />
                </div>

                <div className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-3 py-2 shadow-sm">
                  <p className="text-sm font-bold text-[#14532D]">
                    {formatPrice(item.price)}
                    <span className="ml-1 text-xs font-medium text-slate-500">
                      / {item.rentalType}
                    </span>
                  </p>
                </div>
              </div>

              {/* CONTENT */}
              <div className="space-y-4 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#14532D]">
                    {item.category}
                  </p>

                  <h3 className="mt-1 line-clamp-1 text-lg font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={15} />
                    <span className="line-clamp-1">{item.location}</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-xs text-slate-400">
                      Quantity
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                      <Layers size={15} className="text-slate-400" />
                      {item.quantity}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Date Added
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                      <CalendarDays size={15} className="text-slate-400" />
                      {formatDate(item.createdAt)}
                    </p>
                  </div>
                </div>

                {/* STATUS MESSAGE */}
                <p className="min-h-10 text-xs leading-5 text-slate-500">
                  {item.status === "pending"
                    ? "Your listing is waiting for administrator approval."
                    : item.status === "approved"
                      ? "Your equipment listing has been approved."
                      : "Your equipment listing has been rejected."}
                </p>

                {/* ACTIONS */}
                <div className="flex gap-2">
                  <Link
                    href={`/owner/dashboard/my-equipment/${item._id}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#14532D] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
                  >
                    <Eye size={16} />
                    View
                  </Link>

                  <Link
                    href={`/owner/dashboard/my-equipment/${item._id}`}
                    className="flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-slate-600 transition hover:bg-slate-50"
                    title="Edit equipment"
                  >
                    <Pencil size={17} />
                  </Link>

                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="flex items-center justify-center rounded-xl border border-red-200 px-3 py-2.5 text-red-600 transition hover:bg-red-50"
                    title="Delete equipment"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="mt-4 text-center text-xl font-bold text-slate-900">
              Delete Equipment?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to delete{" "}
              <strong className="text-slate-800">
                {deleteTarget.name}
              </strong>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={!!deletingId}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={!!deletingId}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingId ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                {deletingId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
