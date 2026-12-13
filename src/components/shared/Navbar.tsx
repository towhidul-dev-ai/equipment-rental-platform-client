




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

// type UserRole = "customer" | "owner" | "admin";

// const navLinks = [
//   { name: "Home", href: "/" },
//   { name: "Equipment", href: "/equipment" },
//   { name: "How It Works", href: "/#how-it-works" },
//   { name: "About", href: "/#about" },
//   { name: "Contact", href: "/#contact" },
// ];

// const dashboardRoutes: Record<UserRole, string> = {
//   customer: "/customer/dashboard",
//   owner: "/owner/dashboard",
//   admin: "/admin/dashboard",
// };

// const Navbar = () => {
//   const pathname = usePathname();
//   const router = useRouter();

//   const { data: session, isPending } = authClient.useSession();

//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [isLoggingOut, setIsLoggingOut] = useState(false);

//   const user = session?.user;

//   const role = (user as (typeof user & { role?: string }) | undefined)?.role;

//   const isValidRole = (value?: string): value is UserRole =>
//     value === "customer" || value === "owner" || value === "admin";

//   const dashboardPath = isValidRole(role)
//     ? dashboardRoutes[role]
//     : "/signin";

//   const closeMenus = () => {
//     setIsMenuOpen(false);
//     setIsProfileOpen(false);
//   };

//   const isActive = (href: string) => {
//     if (href === "/") {
//       return pathname === "/";
//     }

//     if (href === "/equipment") {
//       return pathname.startsWith("/equipment");
//     }

//     if (href.startsWith("/#")) {
//       return pathname === "/" &&
//         typeof window !== "undefined" &&
//         window.location.hash === href.substring(1);
//     }

//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   const handleLogout = async () => {
//     if (isLoggingOut) return;

//     setIsLoggingOut(true);
//     closeMenus();

//     try {
//       const result = await authClient.signOut();

//       if (result.error) {
//         console.error("Logout error:", result.error);
//         return;
//       }

//       router.replace("/");
//       router.refresh();
//     } catch (error) {
//       console.error("Logout error:", error);
//     } finally {
//       setIsLoggingOut(false);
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
//                   type="button"
//                   onClick={() => setIsProfileOpen((previous) => !previous)}
//                   aria-expanded={isProfileOpen}
//                   aria-label="Toggle profile menu"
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
//                       {isValidRole(role) ? role : "Account"}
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
//                         type="button"
//                         onClick={handleLogout}
//                         disabled={isLoggingOut}
//                         className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
//                       >
//                         <LogOut size={18} />
//                         {isLoggingOut ? "Logging out..." : "Logout"}
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             type="button"
//             onClick={() => setIsMenuOpen((previous) => !previous)}
//             className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:bg-gray-50 lg:hidden"
//             aria-label="Toggle menu"
//             aria-expanded={isMenuOpen}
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
//                         {isValidRole(role) ? role : "Account"}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Dashboard Link */}
//                   <Link
//                     href={dashboardPath}
//                     onClick={closeMenus}
//                     className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-[#14532D] transition hover:bg-green-100"
//                   >
//                     <LayoutDashboard size={18} />
//                     Dashboard
//                   </Link>

//                   {/* Logout */}
//                   <button
//                     type="button"
//                     onClick={handleLogout}
//                     disabled={isLoggingOut}
//                     className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
//                   >
//                     <LogOut size={18} />
//                     {isLoggingOut ? "Logging out..." : "Logout"}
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



"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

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

type UserRole = "customer" | "owner" | "admin";

interface CustomerProfile {
  name: string;
  email: string;
  avatar: string;
}

interface ProfileResponse {
  success: boolean;
  profile?: {
    name?: string;
    email?: string;
    avatar?: string;
  };
  message?: string;
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Equipment", href: "/equipment" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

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
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [customerProfile, setCustomerProfile] =
    useState<CustomerProfile>({
      name: "",
      email: "",
      avatar: "",
    });

  const user = session?.user;

  const role = (
    user as (typeof user & { role?: string }) | undefined
  )?.role;

  const isValidRole = (value?: string): value is UserRole =>
    value === "customer" ||
    value === "owner" ||
    value === "admin";

  const dashboardPath = isValidRole(role)
    ? dashboardRoutes[role]
    : "/signin";

  // FETCH ACTUAL CUSTOMER PROFILE
  const fetchCustomerProfile = useCallback(async () => {
    if (role !== "customer" || !user) {
      setCustomerProfile({
        name: "",
        email: "",
        avatar: "",
      });
      return;
    }

    try {
      const tokenResponse = await authClient.token();
      const token = tokenResponse.data?.token;

      if (!token) {
        console.error("Customer profile: Authentication token missing.");
        return;
      }

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
        cache: "no-store",
      });

      const result: ProfileResponse = await response.json();

      if (!response.ok || !result.success || !result.profile) {
        throw new Error(
          result.message || "Unable to load customer profile."
        );
      }

      setCustomerProfile({
        name: result.profile.name?.trim() || "",
        email: result.profile.email?.trim() || "",
        avatar: result.profile.avatar || "",
      });
    } catch (error) {
      console.error("NAVBAR CUSTOMER PROFILE ERROR:", error);
    }
  }, [role, user]);

  // LOAD CUSTOMER PROFILE WHEN SESSION IS READY
  useEffect(() => {
    if (!isPending && user && role === "customer") {
      void fetchCustomerProfile();
    }
  }, [isPending, user, role, fetchCustomerProfile]);

  // LISTEN FOR PROFILE UPDATES FROM CUSTOMER PROFILE PAGE
  useEffect(() => {
    const handleProfileUpdate = () => {
      void fetchCustomerProfile();
    };

    window.addEventListener(
      "rentora:profile-updated",
      handleProfileUpdate
    );

    return () => {
      window.removeEventListener(
        "rentora:profile-updated",
        handleProfileUpdate
      );
    };
  }, [fetchCustomerProfile]);

  // USE CUSTOMER PROFILE DATA FOR CUSTOMER
  // KEEP BETTER AUTH SESSION DATA FOR OWNER AND ADMIN
  const displayName =
    role === "customer"
      ? customerProfile.name || user?.name || "Customer"
      : user?.name || "User";

  const displayEmail =
    role === "customer"
      ? customerProfile.email || user?.email || ""
      : user?.email || "";

  const displayImage =
    role === "customer"
      ? customerProfile.avatar || user?.image || ""
      : user?.image || "";

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (href === "/equipment") {
      return pathname.startsWith("/equipment");
    }

    if (href.startsWith("/#")) {
      return (
        pathname === "/" &&
        typeof window !== "undefined" &&
        window.location.hash === href.substring(1)
      );
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // LOGOUT
  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    closeMenus();

    try {
      const result = await authClient.signOut();

      if (result.error) {
        console.error("Logout error:", result.error);
        return;
      }

      setCustomerProfile({
        name: "",
        email: "",
        avatar: "",
      });

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  // REUSABLE USER AVATAR
  const UserAvatar = ({
    className = "h-9 w-9",
  }: {
    className?: string;
  }) => {
    return displayImage ? (
      <img
        src={displayImage}
        alt={displayName}
        className={`${className} rounded-full object-cover`}
      />
    ) : (
      <div
        className={`flex ${className} items-center justify-center rounded-full bg-green-100 text-[#14532D]`}
      >
        <UserRound size={20} />
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* LOGO */}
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

          {/* DESKTOP NAVIGATION */}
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

          {/* DESKTOP ACTIONS */}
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
                  onClick={() =>
                    setIsProfileOpen((previous) => !previous)
                  }
                  aria-expanded={isProfileOpen}
                  aria-label="Toggle profile menu"
                  className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2 transition hover:bg-gray-50"
                >
                  <UserAvatar />

                  <div className="text-left">
                    <p className="max-w-[130px] truncate text-sm font-semibold text-gray-800">
                      {displayName}
                    </p>

                    <p className="text-xs capitalize text-gray-500">
                      {isValidRole(role) ? role : "Account"}
                    </p>
                  </div>

                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition ${
                      isProfileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* PROFILE DROPDOWN */}
                {isProfileOpen && (
                  <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {displayName}
                      </p>

                      <p className="truncate text-xs text-gray-500">
                        {displayEmail}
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
                        disabled={isLoggingOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <LogOut size={18} />
                        {isLoggingOut
                          ? "Logging out..."
                          : "Logout"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:bg-gray-50 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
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

                  {/* MOBILE USER INFO */}
                  <div className="flex items-center gap-3 px-3 py-2">
                    <UserAvatar className="h-10 w-10" />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {displayName}
                      </p>

                      <p className="text-xs capitalize text-gray-500">
                        {isValidRole(role) ? role : "Account"}
                      </p>
                    </div>
                  </div>

                  {/* DASHBOARD */}
                  <Link
                    href={dashboardPath}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-[#14532D] transition hover:bg-green-100"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  {/* LOGOUT */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={18} />
                    {isLoggingOut
                      ? "Logging out..."
                      : "Logout"}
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
