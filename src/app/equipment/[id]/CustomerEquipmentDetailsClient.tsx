
// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   MapPin,
//   Package,
//   CalendarDays,
//   CheckCircle2,
//   XCircle,
//   Heart,
//   Loader2,
//   ShieldCheck,
//   Tag,
//   Info,
//   RefreshCw,
// } from "lucide-react";
// import { toast } from "sonner";

// import { authClient } from "@/lib/auth-client";
// import FavoriteButton from "@/components/equipment/FavoriteButton";
// import RentEquipmentForm from "@/components/equipment/RentEquipmentForm";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// interface Equipment {
//   _id: string;
//   ownerId: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: number;
//   condition: string;
//   brand?: string;
//   model?: string;
//   image: string;
//   additionalImages?: string[];
//   terms?: string;
//   status: string;
//   createdAt?: string;
// }

// export default function CustomerEquipmentDetailsClient() {
//   const params = useParams();
//   const router = useRouter();

//   const equipmentId = params.id as string;

//   const { data: session, isPending: sessionPending } =
//     authClient.useSession();

//   const [equipment, setEquipment] = useState<Equipment | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [selectedImage, setSelectedImage] = useState("");

//   // Fetch equipment details
//   const fetchEquipment = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_URL}/equipment/${equipmentId}`,
//         {
//           cache: "no-store",
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Failed to load equipment."
//         );
//       }

//       const equipmentData = result.data || result.equipment || result;

//       setEquipment(equipmentData);
//       setSelectedImage(equipmentData.image || "");
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (equipmentId) {
//       fetchEquipment();
//     }
//   }, [equipmentId]);

//   // Booking action
//   const handleBooking = () => {
//     if (sessionPending) return;

//     if (!session?.user) {
//       toast.error("Please log in to rent equipment.");

//       router.push(
//         `/signin?callbackURL=${encodeURIComponent(
//           `/equipment/${equipmentId}`
//         )}`
//       );

//       return;
//     }

//     if (session.user.role !== "customer") {
//       toast.error("Only customers can rent equipment.");
//       return;
//     }

//     if (!equipment || equipment.quantity <= 0) {
//       toast.error("This equipment is currently unavailable.");
//       return;
//     }

//     router.push(`/equipment/${equipmentId}/book`);
//   };

//   if (loading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center">
//         <div className="text-center">
//           <Loader2 className="mx-auto h-10 w-10 animate-spin text-green-600" />
//           <p className="mt-4 text-sm text-slate-500">
//             Loading equipment details...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error || !equipment) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center px-4">
//         <div className="max-w-md text-center">
//           <Package className="mx-auto h-14 w-14 text-slate-300" />

//           <h2 className="mt-4 text-2xl font-bold text-slate-900">
//             Equipment not found
//           </h2>

//           <p className="mt-2 text-slate-500">
//             {error || "This equipment may have been removed or is no longer available."}
//           </p>

//           <div className="mt-6 flex justify-center gap-3">
//             <button
//               onClick={fetchEquipment}
//               className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
//             >
//               <RefreshCw className="h-4 w-4" />
//               Try Again
//             </button>

//             <Link
//               href="/equipment"
//               className="rounded-lg border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
//             >
//               Browse Equipment
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const images = [
//     equipment.image,
//     ...(equipment.additionalImages || []),
//   ].filter(Boolean);

//   const isAvailable = equipment.quantity > 0;

//   const rentalLabel = {
//     daily: "Per Day",
//     weekly: "Per Week",
//     monthly: "Per Month",
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

//         {/* Back Navigation */}
//         <Link
//           href="/equipment"
//           className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-green-600"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Equipment
//         </Link>

//         {/* Main Content */}
//         <div className="grid gap-10 lg:grid-cols-2">

//           {/* Equipment Images */}
//           <div>
//             <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm">
//               {selectedImage ? (
//                 <Image
//                   src={selectedImage}
//                   alt={equipment.name}
//                   fill
//                   priority
//                   unoptimized
//                   className="object-cover"
//                   sizes="(max-width: 1024px) 100vw, 50vw"
//                 />
//               ) : (
//                 <div className="flex h-full items-center justify-center">
//                   <Package className="h-20 w-20 text-slate-300" />
//                 </div>
//               )}

//               <div
//                 className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold ${
//                   isAvailable
//                     ? "bg-green-100 text-green-700"
//                     : "bg-red-100 text-red-700"
//                 }`}
//               >
//                 {isAvailable ? "Available" : "Unavailable"}
//               </div>
//             </div>

//             {/* Image Gallery */}
//             {images.length > 1 && (
//               <div className="mt-4 grid grid-cols-4 gap-3">
//                 {images.map((image, index) => (
//                   <button
//                     key={`${image}-${index}`}
//                     type="button"
//                     onClick={() => setSelectedImage(image)}
//                     className={`relative aspect-square overflow-hidden rounded-xl border-2 ${
//                       selectedImage === image
//                         ? "border-green-600"
//                         : "border-transparent"
//                     }`}
//                   >
//                     <Image
//                       src={image}
//                       alt={`${equipment.name} ${index + 1}`}
//                       fill
//                       unoptimized
//                       className="object-cover"
//                       sizes="120px"
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Equipment Information */}
//           <div>
//             <div className="mb-4 flex flex-wrap items-center gap-2">
//               <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
//                 {equipment.category}
//               </span>

//               <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
//                 {equipment.condition}
//               </span>
//             </div>

//             <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//               {equipment.name}
//             </h1>

//             <div className="mt-5 flex items-center gap-2 text-slate-500">
//               <MapPin className="h-5 w-5 text-green-600" />
//               <span>{equipment.location}</span>
//             </div>

//             {/* Price */}
//             <div className="mt-7 rounded-2xl border border-green-100 bg-green-50 p-6">
//               <p className="text-sm font-medium text-slate-600">
//                 Rental Price
//               </p>

//               <div className="mt-2 flex items-baseline gap-2">
//                 <span className="text-4xl font-bold text-green-700">
//                   ৳{equipment.price?.toLocaleString("en-BD")}
//                 </span>

//                 <span className="text-sm text-slate-500">
//                   {rentalLabel[equipment.rentalType]}
//                 </span>
//               </div>
//             </div>

//             {/* Equipment Information Grid */}
//             <div className="mt-7 grid grid-cols-2 gap-4">
//               <InfoCard
//                 icon={<Package className="h-5 w-5" />}
//                 label="Available Quantity"
//                 value={String(equipment.quantity)}
//               />

//               <InfoCard
//                 icon={<CalendarDays className="h-5 w-5" />}
//                 label="Rental Type"
//                 value={equipment.rentalType}
//               />

//               <InfoCard
//                 icon={<Tag className="h-5 w-5" />}
//                 label="Brand"
//                 value={equipment.brand || "Not specified"}
//               />

//               <InfoCard
//                 icon={<Info className="h-5 w-5" />}
//                 label="Model"
//                 value={equipment.model || "Not specified"}
//               />
//             </div>

//             {/* Availability */}
//             <div className="mt-7 flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
//               {isAvailable ? (
//                 <CheckCircle2 className="h-6 w-6 text-green-600" />
//               ) : (
//                 <XCircle className="h-6 w-6 text-red-500" />
//               )}

//               <div>
//                 <p className="font-semibold text-slate-900">
//                   {isAvailable
//                     ? "Currently Available"
//                     : "Currently Unavailable"}
//                 </p>

//                 <p className="text-sm text-slate-500">
//                   {isAvailable
//                     ? `${equipment.quantity} unit(s) available for rental.`
//                     : "Please check back later."}
//                 </p>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <button
//                 type="button"
//                 onClick={handleBooking}
//                 disabled={!isAvailable || sessionPending}
//                 className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-300"
//               >
//                 <CalendarDays className="h-5 w-5" />
//                 Rent Now
//               </button>

//               <RentEquipmentForm
//   equipmentId={equipment._id}
//   maxQuantity={equipment.quantity}
//   rentalType={equipment.rentalType}
// />

//               <FavoriteButton equipmentId={equipment._id} />
//             </div>

//             {/* Trust Information */}
//             <div className="mt-6 flex items-center gap-3 rounded-xl bg-white p-4">
//               <ShieldCheck className="h-7 w-7 text-green-600" />

//               <div>
//                 <p className="font-semibold text-slate-800">
//                   Rent with confidence
//                 </p>
//                 <p className="text-sm text-slate-500">
//                   Browse approved equipment listed on Rentora.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Description */}
//         <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
//           <h2 className="text-2xl font-bold text-slate-900">
//             Equipment Description
//           </h2>

//           <p className="mt-4 whitespace-pre-line leading-8 text-slate-600">
//             {equipment.description || "No description available."}
//           </p>
//         </section>

//         {/* Terms */}
//         {equipment.terms && (
//           <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
//             <h2 className="text-2xl font-bold text-slate-900">
//               Rental Terms & Conditions
//             </h2>

//             <p className="mt-4 whitespace-pre-line leading-8 text-slate-600">
//               {equipment.terms}
//             </p>
//           </section>
//         )}

//       </div>
//     </div>
//   );
// }

// // Reusable information card
// function InfoCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
// }) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white p-4">
//       <div className="flex items-center gap-2 text-green-600">
//         {icon}
//         <span className="text-xs font-medium text-slate-500">
//           {label}
//         </span>
//       </div>

//       <p className="mt-2 break-words font-semibold capitalize text-slate-900">
//         {value}
//       </p>
//     </div>
//   );
// }




"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Package,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Loader2,
  ShieldCheck,
  Tag,
  Info,
  RefreshCw,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import FavoriteButton from "@/components/equipment/FavoriteButton";
import RentEquipmentForm from "@/components/equipment/RentEquipmentForm";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Equipment {
  _id: string;
  ownerId: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: number;
  condition: string;
  brand?: string;
  model?: string;
  image: string;
  additionalImages?: string[];
  terms?: string;
  status: string;
  createdAt?: string;
}

const rentalLabels = {
  daily: "Day",
  weekly: "Week",
  monthly: "Month",
};

export default function CustomerEquipmentDetailsClient() {
  const params = useParams();
  const equipmentId = params.id as string;

  const { data: session, isPending: sessionPending } =
    authClient.useSession();

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  const fetchEquipment = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/equipment/${equipmentId}`,
        {
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to load equipment."
        );
      }

      const data = result.data || result.equipment || result;

      setEquipment(data);
      setSelectedImage(data.image || "");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [equipmentId]);

  useEffect(() => {
    if (equipmentId) {
      fetchEquipment();
    }
  }, [equipmentId, fetchEquipment]);

  if (loading || sessionPending) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-green-600" />
          <p className="mt-4 text-sm text-slate-500">
            Preparing equipment details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !equipment) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <Package className="mx-auto h-14 w-14 text-slate-300" />

          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            Equipment not found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error ||
              "This equipment may have been removed or is no longer available."}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={fetchEquipment}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>

            <Link
              href="/equipment"
              className="rounded-xl border px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Browse Equipment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const images = [
    equipment.image,
    ...(equipment.additionalImages || []),
  ].filter(Boolean);

  const isAvailable = equipment.quantity > 0;
  const isCustomer = session?.user?.role === "customer";
  const isLoggedIn = Boolean(session?.user);

  const loginUrl = `/signin?callbackURL=${encodeURIComponent(
    `/equipment/${equipmentId}`
  )}`;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link
            href="/"
            className="hover:text-green-600"
          >
            Home
          </Link>

          <ChevronRight className="h-4 w-4" />

          <Link
            href="/equipment"
            className="hover:text-green-600"
          >
            Equipment
          </Link>

          <ChevronRight className="h-4 w-4" />

          <span className="font-medium text-slate-800">
            {equipment.name}
          </span>
        </div>

        {/* Back link */}
        <Link
          href="/equipment"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-green-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to equipment
        </Link>

        {/* Main layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Left: Images and equipment information */}
          <section className="space-y-7">

            {/* Main image */}
            <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-slate-100">
                {selectedImage ? (
                  <Image
                    src={selectedImage}
                    alt={equipment.name}
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <ImageIcon className="h-16 w-16 text-slate-300" />
                  </div>
                )}

                <div
                  className={`absolute left-5 top-5 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-sm ${
                    isAvailable
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {isAvailable ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}

                  {isAvailable ? "In stock" : "Out of stock"}
                </div>
              </div>

              {/* Image gallery */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3 p-4 sm:grid-cols-5">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      aria-label={`View image ${index + 1}`}
                      className={`relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                        selectedImage === image
                          ? "border-green-600"
                          : "border-transparent hover:border-slate-300"
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${equipment.name} image ${index + 1}`}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="120px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Equipment information */}
            <div className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8">

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  {equipment.category}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold capitalize text-slate-600">
                  {equipment.condition}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {equipment.name}
              </h1>

              <div className="mt-4 flex items-center gap-2 text-slate-500">
                <MapPin className="h-5 w-5 text-green-600" />
                <span>{equipment.location}</span>
              </div>

              {/* Price */}
              <div className="mt-7 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 p-5">
                <p className="text-sm font-medium text-slate-600">
                  Rental price
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-2">
                  <span className="text-4xl font-bold text-green-700">
                    ৳{equipment.price?.toLocaleString("en-BD")}
                  </span>

                  <span className="text-sm text-slate-500">
                    / {rentalLabels[equipment.rentalType]}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Final rental charges depend on your selected rental period and quantity.
                </p>
              </div>

              {/* Quick information */}
              <div className="mt-7 grid grid-cols-2 gap-4">
                <InfoCard
                  icon={<Package className="h-5 w-5" />}
                  label="Listed quantity"
                  value={`${equipment.quantity} unit(s)`}
                />

                <InfoCard
                  icon={<CalendarDays className="h-5 w-5" />}
                  label="Rental period"
                  value={`Per ${rentalLabels[equipment.rentalType]}`}
                />

                <InfoCard
                  icon={<Tag className="h-5 w-5" />}
                  label="Brand"
                  value={equipment.brand || "Not specified"}
                />

                <InfoCard
                  icon={<Info className="h-5 w-5" />}
                  label="Model"
                  value={equipment.model || "Not specified"}
                />
              </div>

              {/* Stock information */}
              <div className="mt-7 flex items-start gap-3 rounded-2xl border p-4">
                {isAvailable ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-600" />
                ) : (
                  <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-red-500" />
                )}

                <div>
                  <p className="font-semibold text-slate-900">
                    {isAvailable
                      ? "Equipment is listed as available"
                      : "Currently unavailable"}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {isAvailable
                      ? `${equipment.quantity} unit(s) are listed. Availability for your selected dates will be checked during booking.`
                      : "This equipment cannot currently be booked."}
                  </p>
                </div>
              </div>

            </div>

            {/* Description */}
            <section className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">
                About this equipment
              </h2>

              <p className="mt-4 whitespace-pre-line leading-8 text-slate-600">
                {equipment.description || "No description available."}
              </p>
            </section>

            {/* Terms */}
            {equipment.terms && (
              <section className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Rental terms and conditions
                </h2>

                <p className="mt-4 whitespace-pre-line leading-8 text-slate-600">
                  {equipment.terms}
                </p>
              </section>
            )}
          </section>

          {/* Right: Booking panel */}
          <aside className="space-y-5 lg:sticky lg:top-6">

            <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">

              <div className="border-b bg-slate-50 p-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Rent this equipment
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Choose your dates and quantity to continue.
                </p>
              </div>

              <div className="p-6">

                {!isAvailable ? (
                  <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    This equipment is currently unavailable for booking.
                  </div>
                ) : isCustomer ? (
                  <RentEquipmentForm
                    equipmentId={equipment._id}
                    maxQuantity={equipment.quantity}
                    rentalType={equipment.rentalType}
                  />
                ) : !isLoggedIn ? (
                  <div className="space-y-4">
                    <p className="text-sm leading-6 text-slate-600">
                      Sign in to your Rentora customer account to select rental dates and request this equipment.
                    </p>

                    <Link
                      href={loginUrl}
                      className="flex w-full items-center justify-center rounded-xl bg-green-600 px-5 py-3.5 font-semibold text-white transition hover:bg-green-700"
                    >
                      Sign in to rent
                    </Link>
                  </div>
                ) : (
                  <div className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                    Rental requests are available only to customer accounts.
                  </div>
                )}

                <div className="mt-6 border-t pt-5">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 shrink-0 text-green-600" />

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Secure rental process
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Your booking and payment status are verified by the Rentora server.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Favourite card */}
            <div className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">
              <div>
                <p className="font-semibold text-slate-800">
                  Save for later
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Add this equipment to your favourites.
                </p>
              </div>

              <FavoriteButton equipmentId={equipment._id} />
            </div>

          </aside>
        </div>
      </div>
    </main>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-4">
      <div className="flex items-center gap-2 text-green-600">
        {icon}

        <span className="text-xs font-medium text-slate-500">
          {label}
        </span>
      </div>

      <p className="mt-2 break-words font-semibold capitalize text-slate-900">
        {value}
      </p>
    </div>
  );
}
