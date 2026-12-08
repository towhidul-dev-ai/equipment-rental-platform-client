
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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

import { useSession } from "@/lib/auth-client";

import {
  getFeaturedEquipment,
  type FeaturedEquipment as Equipment,
} from "@/lib/api/featured-equipment";

export default function FeaturedEquipment() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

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
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchEquipment();

    return () => {
      active = false;
    };
  }, []);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-BD").format(price || 0);

  const handleViewDetails = (equipmentId: string) => {
    if (isPending) return;

    if (!session?.user) {
      router.push("/signin");
      return;
    }

    router.push(`/equipment/${equipmentId}`);
  };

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

                    <button
                      type="button"
                      onClick={() => handleViewDetails(item._id)}
                      disabled={isPending}
                      className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </button>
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


// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   MapPin,
//   Package,
//   RefreshCw,
//   ShieldCheck,
//   AlertCircle,
// } from "lucide-react";

// import {
//   getFeaturedEquipment,
//   type FeaturedEquipment as Equipment,
// } from "@/lib/api/featured-equipment";

// export default function FeaturedEquipment() {
//   const [equipment, setEquipment] = useState<Equipment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let active = true;

//     const fetchEquipment = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const data = await getFeaturedEquipment();

//         if (active) {
//           setEquipment(data.slice(0, 6));
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to load featured equipment."
//           );
//         }
//       } finally {
//         if (active) setLoading(false);
//       }
//     };

//     fetchEquipment();

//     return () => {
//       active = false;
//     };
//   }, []);

//   const formatPrice = (price: number) =>
//     new Intl.NumberFormat("en-BD").format(price || 0);

//   return (
//     <section
//       id="featured-equipment"
//       className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8"
//     >
//       <div className="mx-auto max-w-7xl">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.6 }}
//           className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
//         >
//           <div className="max-w-2xl">
//             <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
//               <ShieldCheck size={16} />
//               Trusted Equipment Marketplace
//             </div>

//             <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//               Featured <span className="text-green-600">Equipment</span>
//             </h2>

//             <p className="mt-4 leading-7 text-slate-600">
//               Explore quality equipment available for rent.
//               Find the right tools and machinery for your next project.
//             </p>
//           </div>

//           <Link
//             href="/equipment"
//             className="inline-flex items-center gap-2 text-sm font-bold text-green-700 transition hover:text-green-800"
//           >
//             Explore All Equipment
//             <ArrowRight size={18} />
//           </Link>
//         </motion.div>

//         {loading ? (
//           <div className="flex min-h-60 items-center justify-center">
//             <RefreshCw className="h-8 w-8 animate-spin text-green-600" />
//           </div>
//         ) : error ? (
//           <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
//             <AlertCircle className="mx-auto mb-3 h-8 w-8 text-red-500" />
//             <p className="font-medium text-red-700">{error}</p>
//           </div>
//         ) : equipment.length === 0 ? (
//           <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
//             <Package className="mx-auto mb-4 h-10 w-10 text-slate-400" />
//             <h3 className="text-lg font-bold text-slate-800">
//               No Featured Equipment Yet
//             </h3>
//             <p className="mt-2 text-sm text-slate-500">
//               Approved equipment listings will appear here.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {equipment.map((item, index) => (
//               <motion.article
//                 key={item._id}
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{
//                   duration: 0.5,
//                   delay: index * 0.1,
//                 }}
//                 whileHover={{ y: -6 }}
//                 className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
//               >
//                 <div className="relative h-56 bg-slate-100">
//                   {item.image ? (
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="h-full w-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center">
//                       <Package size={45} className="text-slate-400" />
//                     </div>
//                   )}

//                   <span className="absolute left-4 top-4 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white">
//                     Approved
//                   </span>
//                 </div>

//                 <div className="p-5">
//                   <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
//                     {item.category}
//                   </p>

//                   <h3 className="mt-2 line-clamp-1 text-lg font-bold text-slate-900">
//                     {item.name}
//                   </h3>

//                   <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
//                     <MapPin size={15} className="text-green-600" />
//                     {item.location}
//                   </p>

//                   <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
//                     {item.description}
//                   </p>

//                   <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
//                     <div>
//                       <p className="text-xs text-slate-500">
//                         Rental Price
//                       </p>
//                       <p className="text-lg font-bold text-green-700">
//                         ৳{formatPrice(item.price)}
//                         <span className="text-xs font-medium text-slate-500">
//                           /{item.rentalType}
//                         </span>
//                       </p>
//                     </div>

//                     <Link
//                       href={`/equipment/${item._id}`}
//                       className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700"
//                     >
//                       Details
//                       <ArrowRight size={15} />
//                     </Link>
//                   </div>
//                 </div>
//               </motion.article>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
