
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  Package,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Equipment", href: "/equipment" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

type UserRole = "customer" | "owner" | "admin";

const dashboardRoutes: Record<UserRole, string> = {
  customer: "/customer/dashboard",
  owner: "/owner/dashboard",
  admin: "/admin/dashboard",
};

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const user = session?.user;

  // Get the authenticated user's role.
  const role = (user as (typeof user & { role?: UserRole }) | undefined)
    ?.role;

  // Generate the correct dashboard URL.
  const dashboardPath = dashboardRoutes[role ?? "customer"];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/equipment") return pathname.startsWith("/equipment");
    return false;
  };

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogout = async () => {
    closeMenus();

    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/");
            router.refresh();
          },
        },
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white shadow-sm">
              <Package size={23} strokeWidth={2.2} />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#14532D]">
                Rentora
              </span>

              <span className="text-[11px] font-medium tracking-wide text-gray-500">
                RENT SMART. WORK BETTER.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-[#14532D]"
                    : "text-gray-600 hover:text-[#14532D]"
                }`}
              >
                {link.name}

                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#16A34A]" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {isPending ? (
              <div className="h-10 w-24 animate-pulse rounded-xl bg-gray-100" />
            ) : !user ? (
              <>
                <Link
                  href="/signin"
                  className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#14532D] transition hover:bg-green-50"
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  className="rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534] hover:shadow-md"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2 transition hover:bg-gray-50"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
                      <UserRound size={18} />
                    </div>
                  )}

                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-800">
                      {user.name}
                    </p>

                    <p className="text-xs capitalize text-gray-500">
                      {role ?? "customer"}
                    </p>
                  </div>

                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition ${
                      isProfileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Profile Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {user.name}
                      </p>

                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    <div className="p-2">
                      <Link
                        href={dashboardPath}
                        onClick={closeMenus}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-green-50 hover:text-[#14532D]"
                      >
                        <LayoutDashboard size={18} />
                        Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:bg-gray-50 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenus}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive(link.href)
                    ? "bg-green-50 text-[#14532D]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#14532D]"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-3 border-t border-gray-100 pt-4">
              {isPending ? (
                <div className="h-12 animate-pulse rounded-xl bg-gray-100" />
              ) : !user ? (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/signin"
                    onClick={closeMenus}
                    className="rounded-xl border border-[#14532D] px-4 py-3 text-center text-sm font-semibold text-[#14532D] transition hover:bg-green-50"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/signup"
                    onClick={closeMenus}
                    className="rounded-xl bg-[#14532D] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#166534]"
                  >
                    Get Started
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">

                  {/* Mobile User Info */}
                  <div className="flex items-center gap-3 px-3 py-2">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || "User"}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
                        <UserRound size={20} />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {user.name}
                      </p>

                      <p className="text-xs capitalize text-gray-500">
                        {role ?? "customer"}
                      </p>
                    </div>
                  </div>

                  {/* Dashboard Link */}
                  <Link
                    href={dashboardPath}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-[#14532D] transition hover:bg-green-100"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useState } from "react";
// import {
//   Menu,
//   X,
//   Package,
//   ChevronDown,
//   LayoutDashboard,
//   LogOut,
//   UserRound,
// } from "lucide-react";
// import { authClient } from "@/lib/auth-client";

// const navLinks = [
//   { name: "Home", href: "/" },
//   { name: "Equipment", href: "/equipment" },
//   { name: "How It Works", href: "/#how-it-works" },
//   { name: "About", href: "/#about" },
//   { name: "Contact", href: "/#contact" },
// ];

// const Navbar = () => {
//   const pathname = usePathname();
//   const router = useRouter();

//   // Better Auth session hook
//   const { data: session, isPending } = authClient.useSession();

//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);

//   const user = session?.user;

//   // Role-based dashboard
//   const role = (user as typeof user & { role?: string })?.role;

//   const dashboardPath =
//     role === "admin"
//       ? "/dashboard/admin"
//       : role === "owner"
//         ? "/dashboard/owner"
//         : "/dashboard/customer";

//   const isActive = (href: string) => {
//     if (href === "/") return pathname === "/";
//     if (href === "/equipment") return pathname.startsWith("/equipment");
//     return false;
//   };

//   const closeMenus = () => {
//     setIsMenuOpen(false);
//     setIsProfileOpen(false);
//   };

//   const handleLogout = async () => {
//     closeMenus();

//     try {
//       await authClient.signOut({
//         fetchOptions: {
//           onSuccess: () => {
//             router.push("/");
//             router.refresh();
//           },
//         },
//       });
//     } catch (error) {
//       console.error("Logout error:", error);
//     }
//   };

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="flex h-20 items-center justify-between">

//           {/* Logo */}
//           <Link
//             href="/"
//             onClick={closeMenus}
//             className="flex shrink-0 items-center gap-3"
//           >
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white shadow-sm">
//               <Package size={23} strokeWidth={2.2} />
//             </div>

//             <div className="flex flex-col">
//               <span className="text-xl font-bold tracking-tight text-[#14532D]">
//                 Rentora
//               </span>

//               <span className="text-[11px] font-medium tracking-wide text-gray-500">
//                 RENT SMART. WORK BETTER.
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden items-center gap-1 lg:flex">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 href={link.href}
//                 className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
//                   isActive(link.href)
//                     ? "text-[#14532D]"
//                     : "text-gray-600 hover:text-[#14532D]"
//                 }`}
//               >
//                 {link.name}

//                 {isActive(link.href) && (
//                   <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#16A34A]" />
//                 )}
//               </Link>
//             ))}
//           </nav>

//           {/* Desktop Actions */}
//           <div className="hidden items-center gap-3 lg:flex">

//             {isPending ? (
//               <div className="h-10 w-24 animate-pulse rounded-xl bg-gray-100" />
//             ) : !user ? (
//               <>
//                 <Link
//                   href="/signin"
//                   className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#14532D] transition hover:bg-green-50"
//                 >
//                   Sign In
//                 </Link>

//                 <Link
//                   href="/signup"
//                   className="rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534] hover:shadow-md"
//                 >
//                   Get Started
//                 </Link>
//               </>
//             ) : (
//               <div className="relative">
//                 <button
//                   onClick={() => setIsProfileOpen(!isProfileOpen)}
//                   className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2 transition hover:bg-gray-50"
//                 >
//                   {user.image ? (
//                     <img
//                       src={user.image}
//                       alt={user.name || "User"}
//                       className="h-9 w-9 rounded-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
//                       <UserRound size={18} />
//                     </div>
//                   )}

//                   <div className="text-left">
//                     <p className="text-sm font-semibold text-gray-800">
//                       {user.name}
//                     </p>

//                     <p className="text-xs capitalize text-gray-500">
//                       {role || "customer"}
//                     </p>
//                   </div>

//                   <ChevronDown
//                     size={16}
//                     className={`text-gray-500 transition ${
//                       isProfileOpen ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 {/* Profile Dropdown */}
//                 {isProfileOpen && (
//                   <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
//                     <div className="border-b border-gray-100 px-4 py-3">
//                       <p className="truncate text-sm font-semibold text-gray-800">
//                         {user.name}
//                       </p>

//                       <p className="truncate text-xs text-gray-500">
//                         {user.email}
//                       </p>
//                     </div>

//                     <div className="p-2">
//                       <Link
//                         href={dashboardPath}
//                         onClick={closeMenus}
//                         className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-green-50 hover:text-[#14532D]"
//                       >
//                         <LayoutDashboard size={18} />
//                         Dashboard
//                       </Link>

//                       <button
//                         onClick={handleLogout}
//                         className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
//                       >
//                         <LogOut size={18} />
//                         Logout
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:bg-gray-50 lg:hidden"
//             aria-label="Toggle menu"
//           >
//             {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isMenuOpen && (
//         <div className="border-t border-gray-100 bg-white lg:hidden">
//           <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">

//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 href={link.href}
//                 onClick={closeMenus}
//                 className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
//                   isActive(link.href)
//                     ? "bg-green-50 text-[#14532D]"
//                     : "text-gray-600 hover:bg-gray-50 hover:text-[#14532D]"
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}

//             <div className="mt-3 border-t border-gray-100 pt-4">

//               {isPending ? (
//                 <div className="h-12 animate-pulse rounded-xl bg-gray-100" />
//               ) : !user ? (
//                 <div className="flex flex-col gap-3">
//                   <Link
//                     href="/signin"
//                     onClick={closeMenus}
//                     className="rounded-xl border border-[#14532D] px-4 py-3 text-center text-sm font-semibold text-[#14532D] transition hover:bg-green-50"
//                   >
//                     Sign In
//                   </Link>

//                   <Link
//                     href="/signup"
//                     onClick={closeMenus}
//                     className="rounded-xl bg-[#14532D] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#166534]"
//                   >
//                     Get Started
//                   </Link>
//                 </div>
//               ) : (
//                 <div className="space-y-3">

//                   {/* Mobile User Info */}
//                   <div className="flex items-center gap-3 px-3 py-2">
//                     {user.image ? (
//                       <img
//                         src={user.image}
//                         alt={user.name || "User"}
//                         className="h-10 w-10 rounded-full object-cover"
//                       />
//                     ) : (
//                       <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
//                         <UserRound size={20} />
//                       </div>
//                     )}

//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold text-gray-800">
//                         {user.name}
//                       </p>

//                       <p className="text-xs capitalize text-gray-500">
//                         {role || "customer"}
//                       </p>
//                     </div>
//                   </div>

//                   <Link
//                     href={dashboardPath}
//                     onClick={closeMenus}
//                     className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-[#14532D] transition hover:bg-green-100"
//                   >
//                     <LayoutDashboard size={18} />
//                     Dashboard
//                   </Link>

//                   <button
//                     onClick={handleLogout}
//                     className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
//                   >
//                     <LogOut size={18} />
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;




// // "use client";

// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { useState } from "react";
// // import {
// //   Menu,
// //   X,
// //   Package,
// //   ChevronDown,
// //   LayoutDashboard,
// //   LogOut,
// //   UserRound,
// // } from "lucide-react";
// // import { authClient } from "@/lib/auth-client";

// // interface NavbarUser {
// //   name: string;
// //   email: string;
// //   image?: string;
// //   role?: "customer" | "owner" | "admin";
// // }

// // interface NavbarProps {
// //   user?: NavbarUser | null;
// //   onLogout?: () => void;
// // }

// // const navLinks = [
// //   { name: "Home", href: "/" },
// //   { name: "Equipment", href: "/equipment" },
// //   { name: "How It Works", href: "/#how-it-works" },
// //   { name: "About", href: "/#about" },
// //   { name: "Contact", href: "/#contact" },
// // ];

// // const Navbar = async ({ user = null, onLogout }: NavbarProps) => {
// //   const pathname = usePathname();

// //   const { data: session} = await authClient.getSession()

// //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// //   const [isProfileOpen, setIsProfileOpen] = useState(false);

// //   const dashboardPath =
// //     user?.role === "admin"
// //       ? "/dashboard/admin"
// //       : user?.role === "owner"
// //       ? "/dashboard/owner"
// //       : "/dashboard/customer";

// //   const isActive = (href: string) => {
// //     if (href === "/") return pathname === "/";
// //     if (href === "/equipment") return pathname.startsWith("/equipment");

// //     return false;
// //   };

// //   const closeMenus = () => {
// //     setIsMenuOpen(false);
// //     setIsProfileOpen(false);
// //   };

// //   return (
// //     <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
// //       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// //         <div className="flex h-20 items-center justify-between">

// //           {/* Logo */}
// //           <Link
// //             href="/"
// //             onClick={closeMenus}
// //             className="flex items-center gap-3 shrink-0"
// //           >
// //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white shadow-sm">
// //               <Package size={23} strokeWidth={2.2} />
// //             </div>

// //             <div className="flex flex-col">
// //               <span className="text-xl font-bold tracking-tight text-[#14532D]">
// //                 Rentora
// //               </span>
// //               <span className="text-[11px] font-medium tracking-wide text-gray-500">
// //                 RENT SMART. WORK BETTER.
// //               </span>
// //             </div>
// //           </Link>

// //           {/* Desktop Navigation */}
// //           <nav className="hidden lg:flex items-center gap-1">
// //             {navLinks.map((link) => (
// //               <Link
// //                 key={link.name}
// //                 href={link.href}
// //                 className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
// //                   isActive(link.href)
// //                     ? "text-[#14532D]"
// //                     : "text-gray-600 hover:text-[#14532D]"
// //                 }`}
// //               >
// //                 {link.name}

// //                 {isActive(link.href) && (
// //                   <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#16A34A]" />
// //                 )}
// //               </Link>
// //             ))}
// //           </nav>

// //           {/* Desktop Actions */}
// //           <div className="hidden lg:flex items-center gap-3">

// //             {!user ? (
// //               <>
// //                 <Link
// //                   href="/login"
// //                   className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#14532D] transition hover:bg-green-50"
// //                 >
// //                   Login
// //                 </Link>

// //                 <Link
// //                   href="/register"
// //                   className="rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534] hover:shadow-md"
// //                 >
// //                   Get Started
// //                 </Link>
// //               </>
// //             ) : (
// //               <div className="relative">
// //                 <button
// //                   onClick={() => setIsProfileOpen(!isProfileOpen)}
// //                   className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2 transition hover:bg-gray-50"
// //                 >
// //                   {user.image ? (
// //                     <img
// //                       src={user.image}
// //                       alt={user.name}
// //                       className="h-9 w-9 rounded-full object-cover"
// //                     />
// //                   ) : (
// //                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
// //                       <UserRound size={18} />
// //                     </div>
// //                   )}

// //                   <div className="text-left">
// //                     <p className="text-sm font-semibold text-gray-800">
// //                       {user.name}
// //                     </p>
// //                     <p className="text-xs capitalize text-gray-500">
// //                       {user.role || "customer"}
// //                     </p>
// //                   </div>

// //                   <ChevronDown
// //                     size={16}
// //                     className={`text-gray-500 transition ${
// //                       isProfileOpen ? "rotate-180" : ""
// //                     }`}
// //                   />
// //                 </button>

// //                 {isProfileOpen && (
// //                   <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
// //                     <div className="border-b border-gray-100 px-4 py-3">
// //                       <p className="truncate text-sm font-semibold text-gray-800">
// //                         {user.name}
// //                       </p>
// //                       <p className="truncate text-xs text-gray-500">
// //                         {user.email}
// //                       </p>
// //                     </div>

// //                     <div className="p-2">
// //                       <Link
// //                         href={dashboardPath}
// //                         onClick={() => setIsProfileOpen(false)}
// //                         className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-green-50 hover:text-[#14532D]"
// //                       >
// //                         <LayoutDashboard size={18} />
// //                         Dashboard
// //                       </Link>

// //                       <button
// //                         onClick={() => {
// //                           setIsProfileOpen(false);
// //                           onLogout?.();
// //                         }}
// //                         className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
// //                       >
// //                         <LogOut size={18} />
// //                         Logout
// //                       </button>
// //                     </div>
// //                   </div>
// //                 )}
// //               </div>
// //             )}
// //           </div>

// //           {/* Mobile Menu Button */}
// //           <button
// //             onClick={() => setIsMenuOpen(!isMenuOpen)}
// //             className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:bg-gray-50 lg:hidden"
// //             aria-label="Toggle menu"
// //           >
// //             {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Mobile Navigation */}
// //       {isMenuOpen && (
// //         <div className="border-t border-gray-100 bg-white lg:hidden">
// //           <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">

// //             {navLinks.map((link) => (
// //               <Link
// //                 key={link.name}
// //                 href={link.href}
// //                 onClick={closeMenus}
// //                 className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
// //                   isActive(link.href)
// //                     ? "bg-green-50 text-[#14532D]"
// //                     : "text-gray-600 hover:bg-gray-50 hover:text-[#14532D]"
// //                 }`}
// //               >
// //                 {link.name}
// //               </Link>
// //             ))}

// //             <div className="border-t border-gray-100 pt-4 mt-3">

// //               {!user ? (
// //                 <div className="flex flex-col gap-3">
// //                   <Link
// //                     href="/login"
// //                     onClick={closeMenus}
// //                     className="rounded-xl border border-[#14532D] px-4 py-3 text-center text-sm font-semibold text-[#14532D] transition hover:bg-green-50"
// //                   >
// //                     Login
// //                   </Link>

// //                   <Link
// //                     href="/register"
// //                     onClick={closeMenus}
// //                     className="rounded-xl bg-[#14532D] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#166534]"
// //                   >
// //                     Get Started
// //                   </Link>
// //                 </div>
// //               ) : (
// //                 <div className="space-y-3">
// //                   <div className="flex items-center gap-3 px-3 py-2">
// //                     {user.image ? (
// //                       <img
// //                         src={user.image}
// //                         alt={user.name}
// //                         className="h-10 w-10 rounded-full object-cover"
// //                       />
// //                     ) : (
// //                       <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
// //                         <UserRound size={20} />
// //                       </div>
// //                     )}

// //                     <div className="min-w-0">
// //                       <p className="truncate text-sm font-semibold text-gray-800">
// //                         {user.name}
// //                       </p>
// //                       <p className="text-xs capitalize text-gray-500">
// //                         {user.role || "customer"}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <Link
// //                     href={dashboardPath}
// //                     onClick={closeMenus}
// //                     className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-[#14532D] transition hover:bg-green-100"
// //                   >
// //                     <LayoutDashboard size={18} />
// //                     Dashboard
// //                   </Link>

// //                   <button
// //                     onClick={() => {
// //                       setIsMenuOpen(false);
// //                       onLogout?.();
// //                     }}
// //                     className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
// //                   >
// //                     <LogOut size={18} />
// //                     Logout
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </header>
// //   );
// // };

// // export default Navbar;
 