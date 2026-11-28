
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useParams, useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   MapPin,
//   Package,
//   CalendarDays,
//   Tag,
//   Pencil,
//   RefreshCw,
// } from "lucide-react";
// import { toast } from "sonner";

// import { authClient } from "@/lib/auth-client";
// // import { getOwnerEquipmentDetails } from "@/lib/api/owner";
// import { getOwnerEquipmentDetails, type Equipment } from "@/lib/api/owner";

// export default function EquipmentDetailsPage() {
//   const params = useParams();
//   const router = useRouter();

//   const equipmentId = params.id as string;
//   const { data: session, isPending: sessionLoading } =
//     authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [equipment, setEquipment] = useState<Equipment | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (sessionLoading) return;

//     if (!ownerId) {
//       router.replace("/login");
//       return;
//     }

//     const fetchDetails = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await getOwnerEquipmentDetails(
//           ownerId,
//           equipmentId
//         );

//         if (!response.success || !response.data) {
//           throw new Error(
//             response.message || "Equipment not found"
//           );
//         }

//         setEquipment(response.data);
//       } catch (err) {
//         const message =
//           err instanceof Error
//             ? err.message
//             : "Failed to load equipment";

//         setError(message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDetails();
//   }, [ownerId, equipmentId, sessionLoading, router]);

//   if (sessionLoading || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <RefreshCw className="h-6 w-6 animate-spin text-blue-600" />
//         <span className="ml-3 text-sm text-slate-600">
//           Loading equipment details...
//         </span>
//       </div>
//     );
//   }

//   if (error || !equipment) {
//     return (
//       <div className="mx-auto max-w-3xl py-16 text-center">
//         <Package className="mx-auto mb-4 h-12 w-12 text-slate-400" />

//         <h2 className="text-xl font-semibold text-slate-900">
//           Equipment not found
//         </h2>

//         <p className="mt-2 text-sm text-red-500">
//           {error || "This equipment could not be found."}
//         </p>

//         <Link
//           href="/owner/dashboard/my-equipment"
//           className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
//         >
//           <ArrowLeft size={16} />
//           Back to My Equipment
//         </Link>
//       </div>
//     );
//   }

//   const statusStyles: Record<string, string> = {
//     pending: "bg-amber-100 text-amber-700",
//     approved: "bg-green-100 text-green-700",
//     rejected: "bg-red-100 text-red-700",
//   };

//   const formattedDate = equipment.createdAt
//     ? new Date(equipment.createdAt).toLocaleDateString()
//     : "Not available";

//   return (
//     <div className="mx-auto max-w-6xl space-y-6 pb-10">
//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <Link
//             href="/owner/dashboard/my-equipment"
//             className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600"
//           >
//             <ArrowLeft size={16} />
//             Back to My Equipment
//           </Link>

//           <h1 className="text-2xl font-bold text-slate-900">
//             Equipment Details
//           </h1>

//           <p className="mt-1 text-sm text-slate-500">
//             View the complete information about your equipment.
//           </p>
//         </div>

//         <Link
//           href={`/owner/dashboard/my-equipment?edit=${equipment._id}`}
//           className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
//         >
//           <Pencil size={16} />
//           Edit Equipment
//         </Link>
//       </div>

//       {/* Main details */}
//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* Image */}
//         <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
//           {equipment.image ? (
//             <img
//               src={equipment.image}
//               alt={equipment.name}
//               className="h-[320px] w-full object-cover sm:h-[420px]"
//             />
//           ) : (
//             <div className="flex h-[320px] items-center justify-center bg-slate-100">
//               <Package className="h-16 w-16 text-slate-400" />
//             </div>
//           )}
//         </div>

//         {/* Summary */}
//         <div className="rounded-2xl border border-slate-200 bg-white p-6">
//           <div className="mb-4 flex items-start justify-between gap-3">
//             <div>
//               <p className="text-sm font-medium text-blue-600">
//                 {equipment.category}
//               </p>

//               <h2 className="mt-1 text-2xl font-bold text-slate-900">
//                 {equipment.name}
//               </h2>
//             </div>

//             <span
//               className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
//                 statusStyles[equipment.status || "pending"] ||
//                 "bg-slate-100 text-slate-700"
//               }`}
//             >
//               {equipment.status || "pending"}
//             </span>
//           </div>

//           <p className="text-sm leading-7 text-slate-600">
//             {equipment.description}
//           </p>

//           <div className="my-6 border-t border-slate-100" />

//           <div className="space-y-4">
//             <DetailRow
//               icon={<Tag size={18} />}
//               label="Rental Price"
//               value={`${equipment.price} / ${equipment.rentalType}`}
//             />

//             <DetailRow
//               icon={<Package size={18} />}
//               label="Available Quantity"
//               value={String(equipment.quantity)}
//             />

//             <DetailRow
//               icon={<MapPin size={18} />}
//               label="Location"
//               value={equipment.location}
//             />

//             <DetailRow
//               icon={<CalendarDays size={18} />}
//               label="Listed On"
//               value={formattedDate}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Additional information */}
//       <div className="grid gap-6 md:grid-cols-2">
//         <section className="rounded-2xl border border-slate-200 bg-white p-6">
//           <h3 className="mb-4 text-lg font-semibold text-slate-900">
//             Equipment Information
//           </h3>

//           <div className="space-y-4">
//             <DetailRow
//               label="Brand"
//               value={equipment.brand || "Not specified"}
//             />

//             <DetailRow
//               label="Model"
//               value={equipment.model || "Not specified"}
//             />

//             <DetailRow
//               label="Condition"
//               value={equipment.condition}
//             />

//             <DetailRow
//               label="Rental Type"
//               value={equipment.rentalType}
//             />
//           </div>
//         </section>

//         <section className="rounded-2xl border border-slate-200 bg-white p-6">
//           <h3 className="mb-4 text-lg font-semibold text-slate-900">
//             Rental Terms
//           </h3>

//           <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
//             {equipment.terms || "No additional rental terms provided."}
//           </p>
//         </section>
//       </div>
//     </div>
//   );
// }

// function DetailRow({
//   icon,
//   label,
//   value,
// }: {
//   icon?: React.ReactNode;
//   label: string;
//   value: string;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       {icon && (
//         <span className="mt-0.5 text-blue-600">
//           {icon}
//         </span>
//       )}

//       <div className="flex-1">
//         <p className="text-xs text-slate-500">{label}</p>
//         <p className="mt-1 text-sm font-medium capitalize text-slate-800">
//           {value}
//         </p>
//       </div>
//     </div>
//   );
// }



import { Suspense } from "react";
import EquipmentDetailsClient from "./EquipmentDetailsClient";
// import EquipmentDetailsClient from "./EquipmentDetailsClient";

export default function EquipmentDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            <p className="mt-3 text-sm text-gray-500">
              Loading equipment details...
            </p>
          </div>
        </div>
      }
    >
      <EquipmentDetailsClient />
    </Suspense>
  );
}
