
// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";
// // import {
// //   ArrowRight,
// //   MapPin,
// //   Package,
// //   Search,
// //   RefreshCw,
// //   ShieldCheck,
// //   Truck,
// // } from "lucide-react";

// // import { authClient } from "@/lib/auth-client";

// // import {
// //   getFeaturedEquipment,
// //   type FeaturedEquipment as Equipment,
// // } from "@/lib/api/featured-equipment";

// // function formatPrice(price: number) {
// //   return `৳${Number(price || 0).toLocaleString("en-BD")}`;
// // }

// // export default function FeaturedEquipment() {
// //   const router = useRouter();

// //   const { data: session, isPending: sessionLoading } =
// //     authClient.useSession();

// //   const [equipment, setEquipment] = useState<Equipment[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     let active = true;

// //     const loadEquipment = async () => {
// //       try {
// //         setLoading(true);
// //         setError("");

// //         const result = await getFeaturedEquipment();

// //         if (active) {
// //           setEquipment(result.data.slice(0, 6));
// //         }
// //       } catch (err) {
// //         if (active) {
// //           setError(
// //             err instanceof Error
// //               ? err.message
// //               : "Unable to load featured equipment."
// //           );
// //         }
// //       } finally {
// //         if (active) {
// //           setLoading(false);
// //         }
// //       }
// //     };

// //     loadEquipment();

// //     return () => {
// //       active = false;
// //     };
// //   }, []);

// //   const handleViewDetails = (equipmentId: string) => {
// //     const detailsUrl = `/equipment/${equipmentId}`;

// //     if (!session?.user?.id) {
// //       router.push(
// //         `/login?callbackURL=${encodeURIComponent(detailsUrl)}`
// //       );
// //       return;
// //     }

// //     router.push(detailsUrl);
// //   };

// //   return (
// //     <section className="bg-slate-50 py-20 sm:py-24">
// //       <div className="mx-auto max-w-7xl px-5 sm:px-8">

// //         {/* Section Heading */}
// //         <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
// //           <div className="max-w-2xl">
// //             <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
// //               <ShieldCheck size={16} />
// //               Quality Equipment for Every Project
// //             </div>

// //             <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
// //               Featured{" "}
// //               <span className="text-green-600">
// //                 Equipment
// //               </span>
// //             </h2>

// //             <p className="mt-4 leading-7 text-slate-600">
// //               Explore our latest approved equipment listings.
// //               Find the right tools and machinery for your next
// //               project at competitive rental prices.
// //             </p>
// //           </div>

// //           <Link
// //             href="/customer/dashboard/my-rentals"
// //             className="inline-flex shrink-0 items-center gap-2 font-semibold text-green-700 transition hover:gap-3 hover:text-green-800"
// //           >
// //             View All Equipment
// //             <ArrowRight size={19} />
// //           </Link>
// //         </div>

// //         {/* Loading State */}
// //         {loading && (
// //           <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white">
// //             <RefreshCw className="h-8 w-8 animate-spin text-green-600" />
// //             <p className="mt-4 text-sm font-medium text-slate-500">
// //               Loading featured equipment...
// //             </p>
// //           </div>
// //         )}

// //         {/* Error State */}
// //         {!loading && error && (
// //           <div className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center">
// //             <Package className="mx-auto h-10 w-10 text-red-400" />
// //             <h3 className="mt-4 text-lg font-bold text-slate-900">
// //               Unable to load equipment
// //             </h3>
// //             <p className="mt-2 text-sm text-slate-500">
// //               {error}
// //             </p>
// //             <button
// //               onClick={() => window.location.reload()}
// //               className="mt-5 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
// //             >
// //               Try Again
// //             </button>
// //           </div>
// //         )}

// //         {/* Empty State */}
// //         {!loading && !error && equipment.length === 0 && (
// //           <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
// //             <Package className="mx-auto h-12 w-12 text-slate-300" />
// //             <h3 className="mt-4 text-xl font-bold text-slate-900">
// //               No Featured Equipment Yet
// //             </h3>
// //             <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
// //               Approved equipment listings will appear here
// //               when they become available.
// //             </p>
// //             <Link
// //               href="/equipment"
// //               className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
// //             >
// //               Browse Equipment
// //               <ArrowRight size={18} />
// //             </Link>
// //           </div>
// //         )}

// //         {/* Equipment Grid */}
// //         {!loading && !error && equipment.length > 0 && (
// //           <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
// //             {equipment.map((item) => (
// //               <article
// //                 key={item._id}
// //                 className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
// //               >
// //                 {/* Image */}
// //                 <div className="relative h-56 overflow-hidden bg-slate-100">
// //                   {item.image ? (
// //                     <img
// //                       src={item.image}
// //                       alt={item.name}
// //                       className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
// //                     />
// //                   ) : (
// //                     <div className="flex h-full items-center justify-center">
// //                       <Package className="h-14 w-14 text-slate-300" />
// //                     </div>
// //                   )}

// //                   <div className="absolute left-4 top-4">
// //                     <span className="rounded-full border border-white/30 bg-[#0B1F16]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
// //                       {item.category}
// //                     </span>
// //                   </div>

// //                   <div className="absolute right-4 top-4">
// //                     <span className="rounded-full bg-green-500 px-3 py-1.5 text-xs font-bold text-white">
// //                       Approved
// //                     </span>
// //                   </div>
// //                 </div>

// //                 {/* Card Content */}
// //                 <div className="p-5">
// //                   <div className="flex items-start justify-between gap-3">
// //                     <div>
// //                       <h3 className="line-clamp-1 text-lg font-bold text-slate-900 transition group-hover:text-green-700">
// //                         {item.name}
// //                       </h3>

// //                       <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
// //                         <MapPin size={15} />
// //                         <span className="line-clamp-1">
// //                           {item.location || "Location not specified"}
// //                         </span>
// //                       </div>
// //                     </div>
// //                   </div>

// //                   <p className="mt-4 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
// //                     {item.description}
// //                   </p>

// //                   {/* Equipment Information */}
// //                   <div className="mt-5 flex items-center justify-between border-y border-slate-100 py-4">
// //                     <div>
// //                       <p className="text-xs text-slate-400">
// //                         Condition
// //                       </p>
// //                       <p className="mt-1 text-sm font-semibold capitalize text-slate-700">
// //                         {item.condition || "Not specified"}
// //                       </p>
// //                     </div>

// //                     <div className="text-right">
// //                       <p className="text-xs text-slate-400">
// //                         Availability
// //                       </p>
// //                       <p className="mt-1 flex items-center justify-end gap-1.5 text-sm font-semibold text-green-700">
// //                         <span className="h-2 w-2 rounded-full bg-green-500" />
// //                         {Number(item.availableQuantity || 0) > 0
// //                           ? `${item.availableQuantity} Available`
// //                           : "Currently Unavailable"}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   {/* Price and Details */}
// //                   <div className="mt-5 flex items-center justify-between gap-3">
// //                     <div>
// //                       <p className="text-xs text-slate-400">
// //                         Rental Price
// //                       </p>

// //                       <p className="mt-1 text-xl font-extrabold text-slate-900">
// //                         {formatPrice(item.rentalPrice)}
// //                         <span className="ml-1 text-xs font-medium text-slate-500">
// //                           / {item.rentalType || "day"}
// //                         </span>
// //                       </p>
// //                     </div>

// //                     <button
// //                       type="button"
// //                       disabled={sessionLoading}
// //                       onClick={() => handleViewDetails(item._id)}
// //                       className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F16] px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-wait disabled:opacity-60"
// //                     >
// //                       View Details
// //                       <ArrowRight size={16} />
// //                     </button>
// //                   </div>
// //                 </div>
// //               </article>
// //             ))}
// //           </div>
// //         )}

// //         {/* Bottom CTA */}
// //         {!loading && !error && equipment.length > 0 && (
// //           <div className="mt-12 text-center">
// //             <Link
// //               href="/customer/dashboard/my-rentals"
// //               className="inline-flex items-center gap-2 rounded-xl border border-green-700 px-7 py-3.5 font-semibold text-green-800 transition hover:bg-green-700 hover:text-white"
// //             >
// //               <Truck size={19} />
// //               Explore All Equipment
// //               <ArrowRight size={18} />
// //             </Link>
// //           </div>
// //         )}
// //       </div>
// //     </section>
// //   );
// // }





// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowRight,
//   MapPin,
//   Package,
//   RefreshCw,
//   ShieldCheck,
//   Truck,
// } from "lucide-react";

// import {
//   getFeaturedEquipment,
//   type FeaturedEquipment as Equipment,
// } from "@/lib/api/featured-equipment";

// export default function FeaturedEquipment() {
//   const router = useRouter();

//   const [equipment, setEquipment] = useState<Equipment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchEquipment = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const data = await getFeaturedEquipment();

//       setEquipment(data.slice(0, 6));
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to load featured equipment."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEquipment();
//   }, []);

//   const handleViewDetails = (id: string) => {
//     router.push(`/equipment/${id}`);
//   };

//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat("en-BD").format(price || 0);
//   };

//   return (
//     <section
//       id="featured-equipment"
//       className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Heading */}
//         <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
//           <div className="max-w-2xl">
//             <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
//               <ShieldCheck size={16} />
//               Trusted Equipment Marketplace
//             </div>

//             <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//               Featured{" "}
//               <span className="text-green-600">
//                 Equipment
//               </span>
//             </h2>

//             <p className="mt-4 leading-7 text-slate-600">
//               Explore quality equipment available for rent.
//               Find the right tools and machinery for your next project.
//             </p>
//           </div>

//           <Link
//             href="/equipment"
//             className="inline-flex w-fit items-center gap-2 rounded-lg border border-green-600 px-5 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-600 hover:text-white"
//           >
//             Explore All Equipment
//             <ArrowRight size={17} />
//           </Link>
//         </div>

//         {/* Loading */}
//         {loading && (
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {Array.from({ length: 6 }).map((_, index) => (
//               <div
//                 key={index}
//                 className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
//               >
//                 <div className="h-56 bg-slate-200" />

//                 <div className="space-y-3 p-5">
//                   <div className="h-4 w-1/3 rounded bg-slate-200" />
//                   <div className="h-6 w-3/4 rounded bg-slate-200" />
//                   <div className="h-4 w-full rounded bg-slate-200" />
//                   <div className="h-10 w-full rounded bg-slate-200" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Error */}
//         {!loading && error && (
//           <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
//             <p className="font-medium text-red-700">
//               {error}
//             </p>

//             <button
//               onClick={fetchEquipment}
//               className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
//             >
//               <RefreshCw size={16} />
//               Try Again
//             </button>
//           </div>
//         )}

//         {/* Empty */}
//         {!loading && !error && equipment.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
//             <Package
//               size={44}
//               className="mx-auto mb-4 text-slate-400"
//             />

//             <h3 className="text-xl font-bold text-slate-800">
//               No Equipment Available Yet
//             </h3>

//             <p className="mt-2 text-sm text-slate-500">
//               Approved equipment listings will appear here.
//             </p>
//           </div>
//         )}

//         {/* Equipment Cards */}
//         {!loading && !error && equipment.length > 0 && (
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {equipment.map((item) => (
//               <article
//                 key={item._id}
//                 className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
//               >
//                 {/* Image */}
//                 <div className="relative h-56 overflow-hidden bg-slate-100">
//                   {item.image ? (
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center">
//                       <Package
//                         size={48}
//                         className="text-slate-300"
//                       />
//                     </div>
//                   )}

//                   <span className="absolute left-4 top-4 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white">
//                     Approved
//                   </span>

//                   <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700">
//                     {item.category}
//                   </span>
//                 </div>

//                 {/* Information */}
//                 <div className="p-5">
//                   <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
//                     <MapPin
//                       size={15}
//                       className="shrink-0 text-green-600"
//                     />
//                     <span className="truncate">
//                       {item.location}
//                     </span>
//                   </div>

//                   <h3 className="line-clamp-1 text-xl font-bold text-slate-900 transition group-hover:text-green-700">
//                     {item.name}
//                   </h3>

//                   <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
//                     {item.description}
//                   </p>

//                   {/* Condition and Quantity */}
//                   <div className="my-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-4">
//                     <div>
//                       <p className="text-xs text-slate-400">
//                         Condition
//                       </p>
//                       <p className="mt-1 text-sm font-semibold capitalize text-slate-700">
//                         {item.condition || "Not specified"}
//                       </p>
//                     </div>

//                     <div>
//                       <p className="text-xs text-slate-400">
//                         Availability
//                       </p>
//                       <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-green-700">
//                         <Truck size={15} />
//                         {item.quantity > 0
//                           ? `${item.quantity} Available`
//                           : "Unavailable"}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Price and Button */}
//                   <div className="flex items-center justify-between gap-3">
//                     <div>
//                       <p className="text-xs text-slate-400">
//                         Rental Price
//                       </p>

//                       <p className="mt-1 text-xl font-bold text-green-700">
//                         ৳{formatPrice(item.price)}
//                         <span className="text-xs font-medium text-slate-500">
//                           /{item.rentalType}
//                         </span>
//                       </p>
//                     </div>

//                     <button
//                       onClick={() => handleViewDetails(item._id)}
//                       className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
//                     >
//                       View Details
//                       <ArrowRight size={15} />
//                     </button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}

//         {/* Bottom Button */}
//         {!loading && !error && equipment.length > 0 && (
//           <div className="mt-12 text-center">
//             <Link
//               href="/equipment"
//               className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F16] px-7 py-3.5 font-semibold text-white transition hover:bg-green-800"
//             >
//               Browse All Equipment
//               <ArrowRight size={18} />
//             </Link>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Package,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import {
  getFeaturedEquipment,
  type FeaturedEquipment as Equipment,
} from "@/lib/api/featured-equipment";

export default function FeaturedEquipment() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchEquipment = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getFeaturedEquipment();

        if (active) {
          setEquipment(data.slice(0, 6));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load featured equipment."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchEquipment();

    return () => {
      active = false;
    };
  }, []);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-BD").format(price || 0);

  return (
    <section
      id="featured-equipment"
      className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              <ShieldCheck size={16} />
              Trusted Equipment Marketplace
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured <span className="text-green-600">Equipment</span>
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore quality equipment available for rent.
              Find the right tools and machinery for your next project.
            </p>
          </div>

          <Link
            href="/equipment"
            className="inline-flex items-center gap-2 text-sm font-bold text-green-700 transition hover:text-green-800"
          >
            Explore All Equipment
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <RefreshCw className="h-8 w-8 animate-spin text-green-600" />
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <AlertCircle className="mx-auto mb-3 h-8 w-8 text-red-500" />
            <p className="font-medium text-red-700">{error}</p>
          </div>
        ) : equipment.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Package className="mx-auto mb-4 h-10 w-10 text-slate-400" />
            <h3 className="text-lg font-bold text-slate-800">
              No Featured Equipment Yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Approved equipment listings will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item, index) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative h-56 bg-slate-100">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Package size={45} className="text-slate-400" />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white">
                    Approved
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                    {item.category}
                  </p>

                  <h3 className="mt-2 line-clamp-1 text-lg font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin size={15} className="text-green-600" />
                    {item.location}
                  </p>

                  <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Rental Price
                      </p>
                      <p className="text-lg font-bold text-green-700">
                        ৳{formatPrice(item.price)}
                        <span className="text-xs font-medium text-slate-500">
                          /{item.rentalType}
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/equipment/${item._id}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700"
                    >
                      Details
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
