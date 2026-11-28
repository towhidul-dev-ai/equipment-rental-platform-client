


import Link from "next/link";
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Truck,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B1F16] text-white">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-green-500/15 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">

        {/* Left Content */}
        <div className="max-w-2xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300">
            <BadgeCheck size={17} />
            Your Trusted Equipment Rental Platform
          </div>

          {/* Heading */}
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[62px]">
            Rent the Right
            <span className="block text-green-400">
              Equipment.
            </span>
            Get the Job Done.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
            Find reliable construction, agricultural, industrial,
            and commercial equipment for your next project.
            Save money, avoid ownership costs, and rent exactly
            what you need with Rentora.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/equipment"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-green-950/30 transition-all duration-300 hover:-translate-y-1 hover:bg-green-500"
            >
              <Search size={18} />
              Browse Equipment
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-green-400/50 hover:bg-green-400/10"
            >
              Become an Owner
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
                <ShieldCheck className="text-green-400" size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Trusted
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Reliable listings
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
                <Truck className="text-green-400" size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Convenient
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Easy equipment rental
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10">
                <CheckCircle2 className="text-green-400" size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Simple
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Quick booking process
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Image Glow */}
          <div className="absolute -inset-5 rounded-[2rem] bg-green-500/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 shadow-2xl">

            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85"
              alt="Professional equipment and machinery"
              className="h-[340px] w-full rounded-2xl object-cover sm:h-[440px] lg:h-[490px]"
            />

            {/* Image Bottom Gradient */}
            <div className="absolute inset-x-2 bottom-2 h-48 rounded-b-2xl bg-gradient-to-t from-[#07170F]/90 to-transparent" />

            {/* Floating Information Card */}
            <div className="absolute bottom-7 left-6 right-6 rounded-2xl border border-white/10 bg-[#10291D]/90 p-5 shadow-xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-green-300">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    RENTORA MARKETPLACE
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    Rent. Use. Return.
                  </h3>

                  <p className="mt-1 text-sm text-gray-300">
                    Everything you need, when you need it.
                  </p>
                </div>

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-600 shadow-lg shadow-green-950/30">
                  <Truck size={28} className="text-white" />
                </div>
              </div>

            </div>
          </div>

          {/* Floating Top Badge */}
          <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#173B29] px-4 py-3 shadow-xl sm:flex">
            <ShieldCheck size={19} className="text-green-400" />
            <span className="text-sm font-semibold text-white">
              Rent with Confidence
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroBanner;



// import Link from "next/link";
// import {
//   ArrowRight,
//   Search,
//   ShieldCheck,
//   Truck,
//   BadgeCheck,
// } from "lucide-react";

// const HeroBanner = () => {
//   return (
//     <section className="relative overflow-hidden bg-[#0B1F16] text-white">
//       {/* Background decoration */}
//       <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-green-600/20 blur-3xl" />
//       <div className="absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

//       <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
//         {/* Left Content */}
//         <div className="space-y-7">
//           <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-300">
//             <BadgeCheck size={16} />
//             Your trusted equipment rental platform
//           </div>

//           <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//             Rent the right
//             <span className="block text-green-400">
//               equipment.
//             </span>
//             Get the job done.
//           </h1>

//           <p className="max-w-xl text-base leading-7 text-gray-300 md:text-lg">
//             Find quality equipment for your projects without the
//             cost of ownership. Rent smarter, work better with
//             Rentora.
//           </p>

//           {/* CTA Buttons */}
//           <div className="flex flex-wrap gap-4">
//             <Link
//               href="/equipment"
//               className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white transition hover:bg-green-700"
//             >
//               Explore Equipment
//               <ArrowRight size={18} />
//             </Link>

//             <Link
//               href="/signup"
//               className="rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
//             >
//               Become an Owner
//             </Link>
//           </div>

//           {/* Trust indicators */}
//           <div className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-3">
//             <div className="flex items-center gap-3">
//               <ShieldCheck className="text-green-400" size={24} />
//               <div>
//                 <p className="text-sm font-semibold">Trusted</p>
//                 <p className="text-xs text-gray-400">
//                   Verified listings
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <Truck className="text-green-400" size={24} />
//               <div>
//                 <p className="text-sm font-semibold">Convenient</p>
//                 <p className="text-xs text-gray-400">
//                   Local equipment
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <Search className="text-green-400" size={24} />
//               <div>
//                 <p className="text-sm font-semibold">Easy Search</p>
//                 <p className="text-xs text-gray-400">
//                   Find what you need
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Image */}
//         <div className="relative">
//           <div className="absolute -inset-4 rounded-3xl bg-green-500/10 blur-2xl" />

//           <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl">
//             <img
//               src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85"
//               alt="Professional equipment and tools"
//               className="h-[300px] w-full rounded-2xl object-cover sm:h-[420px]"
//             />

//             {/* Floating card */}
//             <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-[#10291D]/90 p-4 backdrop-blur-md sm:p-5">
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <p className="text-xs text-green-300">
//                     RENTORA MARKETPLACE
//                   </p>
//                   <h3 className="mt-1 text-lg font-bold">
//                     Rent. Use. Return.
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-300">
//                     Everything you need, when you need it.
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600">
//                   <Truck size={25} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroBanner;
