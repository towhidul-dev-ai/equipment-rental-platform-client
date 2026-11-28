



import { Suspense } from "react";
import CustomerEquipmentDetailsClient from "./CustomerEquipmentDetailsClient";

export default function CustomerEquipmentDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <p className="text-slate-500">
            Loading equipment details...
          </p>
        </div>
      }
    >
      <CustomerEquipmentDetailsClient />
    </Suspense>
  );
}





// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   MapPin,
//   Package,
//   CalendarDays,
//   Truck,
//   ShieldCheck,
// } from "lucide-react";

// import { authClient } from "@/lib/auth-client";

// import type {
//   FeaturedEquipment,
// } from "@/lib/api/featured-equipment";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export default function CustomerEquipmentDetailsPage() {
//   const params = useParams();
//   const router = useRouter();

//   const equipmentId = params.id as string;

//   const { data: session, isPending } = authClient.useSession();

//   const [equipment, setEquipment] =
//     useState<FeaturedEquipment | null>(null);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!equipmentId) return;

//     let active = true;

//     const fetchEquipment = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `${API_URL}/equipment/${equipmentId}`,
//           {
//             method: "GET",
//             cache: "no-store",
//           }
//         );

//         const result = await response.json();

//         if (!response.ok || !result.success) {
//           throw new Error(
//             result.message || "Failed to load equipment."
//           );
//         }

//         const item: FeaturedEquipment = result.data;

//         if (!item || item.status !== "approved") {
//           throw new Error(
//             "This equipment is not available."
//           );
//         }

//         if (active) {
//           setEquipment(item);
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Something went wrong."
//           );
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchEquipment();

//     return () => {
//       active = false;
//     };
//   }, [equipmentId]);

//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat("en-BD").format(price || 0);
//   };

//   const handleBooking = () => {
//     if (!session?.user?.id) {
//       router.push(
//         `/login?callbackURL=${encodeURIComponent(
//           `/equipment/${equipmentId}`
//         )}`
//       );
//       return;
//     }

//     // Booking workflow will be connected separately.
//     alert("Equipment details loaded. Booking will be available soon.");
//   };

//   if (loading || isPending) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-slate-50">
//         <p className="text-slate-500">
//           Loading equipment details...
//         </p>
//       </div>
//     );
//   }

//   if (error || !equipment) {
//     return (
//       <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
//         <Package
//           size={48}
//           className="mb-4 text-slate-300"
//         />

//         <h2 className="text-2xl font-bold text-slate-900">
//           Equipment Not Found
//         </h2>

//         <p className="mt-2 text-slate-500">
//           {error || "This equipment is unavailable."}
//         </p>

//         <Link
//           href="/equipment"
//           className="mt-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
//         >
//           Browse Equipment
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-6xl">

//         {/* Back Button */}
//         <button
//           onClick={() => router.back()}
//           className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-green-700"
//         >
//           <ArrowLeft size={18} />
//           Go Back
//         </button>

//         <div className="grid gap-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">

//           {/* Images */}
//           <div>
//             <div className="overflow-hidden rounded-xl bg-slate-100">
//               {equipment.image ? (
//                 <img
//                   src={equipment.image}
//                   alt={equipment.name}
//                   className="h-[350px] w-full object-cover"
//                 />
//               ) : (
//                 <div className="flex h-[350px] items-center justify-center">
//                   <Package
//                     size={60}
//                     className="text-slate-300"
//                   />
//                 </div>
//               )}
//             </div>

//             {equipment.additionalImages?.length ? (
//               <div className="mt-4 grid grid-cols-3 gap-3">
//                 {equipment.additionalImages.map((image, index) => (
//                   <img
//                     key={`${image}-${index}`}
//                     src={image}
//                     alt={`${equipment.name} ${index + 1}`}
//                     className="h-24 w-full rounded-lg object-cover"
//                   />
//                 ))}
//               </div>
//             ) : null}
//           </div>

//           {/* Equipment Information */}
//           <div>
//             <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
//               <ShieldCheck size={14} />
//               Approved Equipment
//             </span>

//             <h1 className="mt-4 text-3xl font-bold text-slate-900">
//               {equipment.name}
//             </h1>

//             <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
//               <MapPin
//                 size={17}
//                 className="text-green-600"
//               />
//               {equipment.location}
//             </p>

//             {/* Price */}
//             <div className="my-6 border-y border-slate-100 py-5">
//               <p className="text-sm text-slate-500">
//                 Rental Price
//               </p>

//               <p className="mt-1 text-3xl font-bold text-green-700">
//                 ৳{formatPrice(equipment.price)}
//                 <span className="text-sm font-medium text-slate-500">
//                   /{equipment.rentalType}
//                 </span>
//               </p>
//             </div>

//             {/* Equipment Specifications */}
//             <div className="grid grid-cols-2 gap-4">
//               <div className="rounded-xl bg-slate-50 p-4">
//                 <Package
//                   className="mb-2 text-green-600"
//                   size={20}
//                 />
//                 <p className="text-xs text-slate-500">
//                   Category
//                 </p>
//                 <p className="mt-1 font-semibold text-slate-800">
//                   {equipment.category}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-slate-50 p-4">
//                 <Truck
//                   className="mb-2 text-green-600"
//                   size={20}
//                 />
//                 <p className="text-xs text-slate-500">
//                   Quantity
//                 </p>
//                 <p className="mt-1 font-semibold text-slate-800">
//                   {equipment.quantity}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-slate-50 p-4">
//                 <CalendarDays
//                   className="mb-2 text-green-600"
//                   size={20}
//                 />
//                 <p className="text-xs text-slate-500">
//                   Rental Type
//                 </p>
//                 <p className="mt-1 font-semibold capitalize text-slate-800">
//                   {equipment.rentalType}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-slate-50 p-4">
//                 <Package
//                   className="mb-2 text-green-600"
//                   size={20}
//                 />
//                 <p className="text-xs text-slate-500">
//                   Condition
//                 </p>
//                 <p className="mt-1 font-semibold capitalize text-slate-800">
//                   {equipment.condition}
//                 </p>
//               </div>
//             </div>

//             {/* Description */}
//             <h2 className="mt-7 text-lg font-bold text-slate-900">
//               Description
//             </h2>

//             <p className="mt-2 whitespace-pre-line leading-7 text-slate-600">
//               {equipment.description}
//             </p>

//             {/* Brand */}
//             {equipment.brand && (
//               <p className="mt-4 text-sm text-slate-600">
//                 <strong>Brand:</strong> {equipment.brand}
//               </p>
//             )}

//             {/* Model */}
//             {equipment.model && (
//               <p className="mt-2 text-sm text-slate-600">
//                 <strong>Model:</strong> {equipment.model}
//               </p>
//             )}

//             {/* Terms */}
//             {equipment.terms && (
//               <>
//                 <h2 className="mt-6 text-lg font-bold text-slate-900">
//                   Rental Terms
//                 </h2>

//                 <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
//                   {equipment.terms}
//                 </p>
//               </>
//             )}

//             {/* Booking Button */}
//             <button
//               disabled={equipment.quantity <= 0}
//               onClick={handleBooking}
//               className="mt-8 w-full rounded-xl bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-400"
//             >
//               {equipment.quantity <= 0
//                 ? "Currently Unavailable"
//                 : session?.user?.id
//                   ? "Continue to Booking"
//                   : "Login to Book Equipment"}
//             </button>

//             <p className="mt-3 text-center text-xs text-slate-400">
//               Only approved and available equipment can be booked.
//             </p>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
