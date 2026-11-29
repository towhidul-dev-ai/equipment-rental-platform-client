
// import Link from "next/link";
// import {
//   Facebook,
//   Instagram,
//   Linkedin,
//   Mail,
//   MapPin,
//   Phone,
//   ArrowRight,
//   HeartHandshake,
// } from "lucide-react";

// const quickLinks = [
//   { name: "Home", href: "/" },
//   { name: "Browse Equipment", href: "/equipment" },
//   { name: "Featured Equipment", href: "/#featured-equipment" },
//   { name: "How It Works", href: "/#how-it-works" },
// ];

// const categories = [
//   "Construction Equipment",
//   "Photography Equipment",
//   "Vehicles & Transportation",
//   "Agriculture Equipment",
//   "Electronics",
// ];

// const supportLinks = [
//   { name: "Help Center", href: "/help" },
//   { name: "Contact Us", href: "/contact" },
//   { name: "Privacy Policy", href: "/privacy-policy" },
//   { name: "Terms & Conditions", href: "/terms" },
// ];

// export default function Footer() {
//   return (
//     <footer className="bg-[#0B1F16] text-white">
//       {/* Main Footer */}
//       <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
//           {/* Brand */}
//           <div>
//             <Link href="/" className="inline-flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600">
//                 <HeartHandshake size={25} className="text-white" />
//               </div>

//               <span className="text-2xl font-extrabold tracking-tight">
//                 Rent<span className="text-green-400">ora</span>
//               </span>
//             </Link>

//             <p className="mt-6 max-w-xs text-sm leading-7 text-green-100/65">
//               Your trusted equipment rental marketplace. Discover,
//               rent, and manage equipment for your projects with
//               convenience and flexibility.
//             </p>

//             {/* Social Links */}
//             <div className="mt-7 flex items-center gap-3">
//               <a
//                 href="https://www.facebook.com/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="Facebook"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-400/20 bg-white/5 text-green-100 transition hover:border-green-500 hover:bg-green-600 hover:text-white"
//               >
//                 <Facebook size={18} />
//               </a>

//               <a
//                 href="https://www.instagram.com/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="Instagram"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-400/20 bg-white/5 text-green-100 transition hover:border-green-500 hover:bg-green-600 hover:text-white"
//               >
//                 <Instagram size={18} />
//               </a>

//               <a
//                 href="https://www.linkedin.com/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="LinkedIn"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-400/20 bg-white/5 text-green-100 transition hover:border-green-500 hover:bg-green-600 hover:text-white"
//               >
//                 <Linkedin size={18} />
//               </a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-lg font-bold text-white">
//               Quick Links
//             </h3>

//             <div className="mt-6 space-y-4">
//               {quickLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   href={link.href}
//                   className="group flex items-center gap-2 text-sm text-green-100/65 transition hover:text-green-400"
//                 >
//                   <ArrowRight
//                     size={14}
//                     className="transition group-hover:translate-x-1"
//                   />
//                   {link.name}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Categories */}
//           <div>
//             <h3 className="text-lg font-bold text-white">
//               Popular Categories
//             </h3>

//             <div className="mt-6 space-y-4">
//               {categories.map((category) => (
//                 <Link
//                   key={category}
//                   href={`/equipment?category=${encodeURIComponent(category)}`}
//                   className="block text-sm text-green-100/65 transition hover:text-green-400"
//                 >
//                   {category}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Support */}
//           <div>
//             <h3 className="text-lg font-bold text-white">
//               Support & Contact
//             </h3>

//             <div className="mt-6 space-y-4">
//               {supportLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   href={link.href}
//                   className="block text-sm text-green-100/65 transition hover:text-green-400"
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//             </div>

//             <div className="mt-7 space-y-4">
//               <div className="flex items-center gap-3 text-sm text-green-100/65">
//                 <Mail size={17} className="shrink-0 text-green-400" />
//                 <span>support@rentora.com</span>
//               </div>

//               <div className="flex items-center gap-3 text-sm text-green-100/65">
//                 <Phone size={17} className="shrink-0 text-green-400" />
//                 <span>Contact our support team</span>
//               </div>

//               <div className="flex items-center gap-3 text-sm text-green-100/65">
//                 <MapPin size={17} className="shrink-0 text-green-400" />
//                 <span>Bangladesh</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Owner CTA */}
//         <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl border border-green-400/15 bg-[#10291D] p-6 sm:flex-row sm:p-8">
//           <div>
//             <h3 className="text-lg font-bold text-white">
//               Have equipment to rent?
//             </h3>
//             <p className="mt-2 text-sm text-green-100/65">
//               Join Rentora and showcase your equipment to potential renters.
//             </p>
//           </div>

//           <Link
//             href="/register"
//             className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-500"
//           >
//             Become an Owner
//             <ArrowRight size={17} />
//           </Link>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-green-400/15 pt-7 text-center sm:flex-row sm:text-left">
//           <p className="text-sm text-green-100/50">
//             © {new Date().getFullYear()} Rentora. All rights reserved.
//           </p>

//           <p className="text-sm text-green-100/50">
//             Built for smarter equipment rentals.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }



import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Equipment", href: "/equipment" },
  { name: "Featured Equipment", href: "/#featured-equipment" },
  { name: "How It Works", href: "/#how-it-works" },
];

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
];

const supportLinks = [
  { name: "Help Center", href: "/help" },
  { name: "Contact Us", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1F16] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600">
                <HeartHandshake size={25} className="text-white" />
              </div>

              <span className="text-2xl font-bold tracking-tight">
                Rentora<span className="text-green-400">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-green-100/65">
              Your trusted equipment rental marketplace. Find the right
              equipment, connect with owners, and make your projects easier.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-green-300 transition hover:border-green-500 hover:bg-green-600 hover:text-white"
              >
                <FaFacebookF size={17} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-green-300 transition hover:border-green-500 hover:bg-green-600 hover:text-white"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-green-300 transition hover:border-green-500 hover:bg-green-600 hover:text-white"
              >
                <FaLinkedinIn size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-green-100/65 transition hover:text-green-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Equipment Categories
            </h3>

            <ul className="mt-6 space-y-4">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/equipment?category=${encodeURIComponent(category)}`}
                    className="text-sm text-green-100/65 transition hover:text-green-400"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Support
            </h3>

            <ul className="mt-6 space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-green-100/65 transition hover:text-green-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3 text-sm text-green-100/65">
                <Mail size={17} className="shrink-0 text-green-400" />
                <span>support@rentora.com</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-green-100/65">
                <MapPin size={17} className="shrink-0 text-green-400" />
                <span>Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Partner CTA */}
        <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-green-400/15 bg-green-400/5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">
              Have equipment to rent?
            </h3>

            <p className="mt-2 text-sm text-green-100/65">
              Join Rentora and connect your equipment with people who need it.
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-500"
          >
            Become an Owner
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-green-100/50">
            © {new Date().getFullYear()} Rentora. All rights reserved.
          </p>

          <p className="text-sm text-green-100/50">
            Making equipment rental easier.
          </p>
        </div>
      </div>
    </footer>
  );
}
