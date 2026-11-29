


"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Search, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#0B1F16] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300">
            <ShieldCheck size={17} />
            Your Trusted Equipment Rental Platform
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Rent Smarter.
            <br />
            Work <span className="text-green-400">Better.</span>
            <br />
            Build More.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-green-100/75 sm:text-lg">
            Find and rent quality equipment for your next project.
            Explore trusted listings, flexible rental periods, and
            convenient equipment rental solutions with Rentora.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/equipment"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-500"
            >
              <Search size={18} />
              Explore Equipment
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/#featured-equipment"
              className="rounded-xl border border-green-400/30 px-6 py-3.5 text-sm font-bold text-green-100 transition hover:bg-white/10"
            >
              View Featured
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-green-100/80">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-green-400" />
              Easy Equipment Discovery
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-green-400" />
              Flexible Rental Options
            </span>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-3xl bg-green-500/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-green-400/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85"
              alt="Professional equipment and machinery"
              className="h-[320px] w-full object-cover sm:h-[430px]"
            />

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-[#0B1F16]/90 p-5 backdrop-blur-md">
              <p className="text-sm font-semibold text-green-300">
                Rentora Equipment Marketplace
              </p>
              <p className="mt-1 text-lg font-bold text-white">
                Find the right equipment for your work.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



// import Link from "next/link";
// import {
//   ArrowRight,
//   Search,
//   ShieldCheck,
//   Truck,
//   BadgeCheck,
//   CheckCircle2,
// } from "lucide-react";

// const HeroBanner = () => {
//   return (
//     <section className="relative isolate overflow-hidden bg-[#0B1F16] text-white">
//       {/* Background Decorations */}
//       <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-green-500/15 blur-[100px]" />
//       <div className="pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-emerald-400/10 blur-[100px]" />

//       <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">

//         {/* Left Content */}
//         <div className="max-w-2xl">

//           {/* Badge */}
//           <div className="inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300">
//             <BadgeCheck size={17} />
//             Your Trusted Equipment Rental Platform
//           </div>

//           {/* Heading */}
//           <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[62px]">
//             Rent the Right
//             <span className="block text-green-400">
//               Equipment.
//             </span>
//             Get the Job Done.
//           </h1>

//           {/* Description */}
//           <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
//             Find reliable construction, agricultural, industrial,
//             and commercial equipment for your next project.
//             Save money, avoid ownership costs, and rent exactly
//             what you need with Rentora.
//           </p>

//           {/* CTA Buttons */}
//           <div className="mt-9 flex flex-wrap gap-4">
//             <Link
//               href="/equipment"
//               className="group inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-green-950/30 transition-all duration-300 hover:-translate-y-1 hover:bg-green-500"
//             >
//               <Search size={18} />
//               Browse Equipment
//               <ArrowRight
//                 size={18}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>

//             <Link
//               href="/signup"
//               className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-green-400/50 hover:bg-green-400/10"
//             >
//               Become an Owner
//               <ArrowRight size={17} />
//             </Link>
//           </div>

//           {/* Trust Indicators */}
//           <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">

//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
//                 <ShieldCheck className="text-green-400" size={23} />
//               </div>
//               <div>
//                 <p className="text-sm font-bold text-white">
//                   Trusted
//                 </p>
//                 <p className="mt-1 text-xs text-gray-400">
//                   Reliable listings
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
//                 <Truck className="text-green-400" size={23} />
//               </div>
//               <div>
//                 <p className="text-sm font-bold text-white">
//                   Convenient
//                 </p>
//                 <p className="mt-1 text-xs text-gray-400">
//                   Easy equipment rental
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
//                 <CheckCircle2 className="text-green-400" size={23} />
//               </div>
//               <div>
//                 <p className="text-sm font-bold text-white">
//                   Simple
//                 </p>
//                 <p className="mt-1 text-xs text-gray-400">
//                   Quick booking process
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* Right Image */}
//         <div className="relative mx-auto w-full max-w-xl">

//           {/* Image Glow */}
//           <div className="absolute -inset-5 rounded-[2rem] bg-green-500/10 blur-2xl" />

//           <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 shadow-2xl">

//             <img
//               src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85"
//               alt="Professional equipment and machinery"
//               className="h-[340px] w-full rounded-2xl object-cover sm:h-[440px] lg:h-[490px]"
//             />

//             {/* Image Bottom Gradient */}
//             <div className="absolute inset-x-2 bottom-2 h-48 rounded-b-2xl bg-gradient-to-t from-[#07170F]/90 to-transparent" />

//             {/* Floating Information Card */}
//             <div className="absolute bottom-7 left-6 right-6 rounded-2xl border border-white/10 bg-[#10291D]/90 p-5 shadow-xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">

//               <div className="flex items-center justify-between gap-4">
//                 <div>
//                   <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-green-300">
//                     <span className="h-2 w-2 rounded-full bg-green-400" />
//                     RENTORA MARKETPLACE
//                   </div>

//                   <h3 className="mt-3 text-xl font-bold text-white">
//                     Rent. Use. Return.
//                   </h3>

//                   <p className="mt-1 text-sm text-gray-300">
//                     Everything you need, when you need it.
//                   </p>
//                 </div>

//                 <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-600 shadow-lg shadow-green-950/30">
//                   <Truck size={28} className="text-white" />
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* Floating Top Badge */}
//           <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#173B29] px-4 py-3 shadow-xl sm:flex">
//             <ShieldCheck size={19} className="text-green-400" />
//             <span className="text-sm font-semibold text-white">
//               Rent with Confidence
//             </span>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroBanner;


