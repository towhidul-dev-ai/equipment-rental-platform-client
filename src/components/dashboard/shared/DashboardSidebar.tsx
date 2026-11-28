

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  PackagePlus,
  Package,
  ClipboardList,
  Heart,
  UserRound,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Boxes,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { authClient } from "@/lib/auth-client";

// -------------------- Types --------------------

type UserRole = "admin" | "owner" | "customer";

type MenuItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

type SidebarUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type SidebarContentProps = {
  user: SidebarUser | undefined;
  isPending: boolean;
  dashboardTitle: string;
  menuItems: MenuItem[];
  pathname: string;
  closeMobile: () => void;
  handleLogout: () => void;
};

// -------------------- Dashboard Routes --------------------

const dashboardRoutes: Record<UserRole, string> = {
  admin: "/admin/dashboard",
  owner: "/owner/dashboard",
  customer: "/customer/dashboard",
};

// -------------------- Role Menus --------------------

const customerMenu: MenuItem[] = [
  {
    title: "Dashboard",
    href: "/customer/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Rentals",
    href: "/customer/dashboard/my-rentals",
    icon: ClipboardList,
  },
  {
    title: "Favorites",
    href: "/customer/dashboard/favorites",
    icon: Heart,
  },
  {
    title: "My Profile",
    href: "/customer/dashboard/profile",
    icon: UserRound,
  },
];

const ownerMenu: MenuItem[] = [
  {
    title: "Dashboard",
    href: "/owner/dashboard/overview",
    icon: LayoutDashboard,
  },
  {
    title: "Add Equipment",
    href: "/owner/dashboard/add-equipment",
    icon: PackagePlus,
  },
  {
    title: "My Equipment",
    href: "/owner/dashboard/my-equipment",
    icon: Package,
  },
  {
    title: "Rental Requests",
    href: "/owner/dashboard/my-rentals",
    icon: ClipboardList,
  },
  {
    title: "My Profile",
    href: "/owner/dashboard/profile",
    icon: UserRound,
  },
];

const adminMenu: MenuItem[] = [
  {
    title: "Dashboard",
    href: "/admin/dashboard/overview",
    icon: LayoutDashboard,
  },
  {
    title: "All Users",
    href: "/admin/dashboard/user",
    icon: Users,
  },
  {
    title: "All Equipment",
    href: "/admin/dashboard/equipment",
    icon: Package,
  },
  {
    title: "All Rentals",
    href: "/admin/dashboard/rentals",
    icon: ClipboardList,
  },
  {
    title: "My Profile",
    href: "/admin/dashboard/profile",
    icon: UserRound,
  },
];

// -------------------- Sidebar Content --------------------

const SidebarContent = ({
  user,
  isPending,
  dashboardTitle,
  menuItems,
  pathname,
  closeMobile,
  handleLogout,
}: SidebarContentProps) => {
  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="border-b border-gray-100 px-6 py-6">
        <Link
          href="/"
          onClick={closeMobile}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white">
            <Boxes size={23} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#14532D]">
              Rentora
            </h2>
            <p className="text-[10px] font-medium tracking-wider text-gray-400">
              RENT SMART. WORK BETTER.
            </p>
          </div>
        </Link>
      </div>

      {/* User */}
      <div className="border-b border-gray-100 px-5 py-5">
        {isPending ? (
          <div className="flex animate-pulse items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gray-200" />

            <div className="space-y-2">
              <div className="h-3 w-24 rounded bg-gray-200" />
              <div className="h-3 w-16 rounded bg-gray-200" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.name || "User"}
                className="h-11 w-11 rounded-full border border-gray-200 object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
                <UserRound size={20} />
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {user?.name || "User"}
              </p>
              <p className="truncate text-xs text-gray-500">
                {user?.email || ""}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Dashboard Heading */}
      <div className="px-6 pb-3 pt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        <h3 className="mt-2 text-sm font-bold text-gray-800">
          {dashboardTitle}
        </h3>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4 py-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobile}
              className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-all duration-200 ${
                active
                  ? "bg-[#14532D] text-white shadow-sm"
                  : "text-gray-600 hover:bg-green-50 hover:text-[#14532D]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  size={19}
                  className={
                    active
                      ? "text-white"
                      : "text-gray-400 group-hover:text-[#14532D]"
                  }
                />

                <span className="text-sm font-medium">
                  {item.title}
                </span>
              </div>

              {active && <ChevronRight size={16} />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-gray-100 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>

        <p className="mt-4 text-center text-xs text-gray-400">
          Rentora Dashboard
        </p>
      </div>
    </div>
  );
};

// -------------------- Main Sidebar --------------------

const DashboardSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [mobileOpen, setMobileOpen] = useState(false);

  const user = session?.user;

  // Detect the authenticated user's role
  const userRole = user?.role;

  const role: UserRole =
    userRole === "admin" ||
    userRole === "owner" ||
    userRole === "customer"
      ? userRole
      : "customer";

  // Redirect users away from another role's dashboard
  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/signin");
      return;
    }

    const isDashboardRoute =
      pathname.startsWith("/admin/dashboard") ||
      pathname.startsWith("/owner/dashboard") ||
      pathname.startsWith("/customer/dashboard");

    if (!isDashboardRoute) return;

    const correctDashboard = dashboardRoutes[role];

    const hasCorrectRole = pathname.startsWith(
      role === "admin"
        ? "/admin/dashboard"
        : role === "owner"
          ? "/owner/dashboard"
          : "/customer/dashboard"
    );

    if (!hasCorrectRole) {
      router.replace(correctDashboard);
    }
  }, [isPending, session, pathname, role, router]);

  const menuConfig: Record<
    UserRole,
    { title: string; items: MenuItem[] }
  > = {
    admin: {
      title: "Admin Dashboard",
      items: adminMenu,
    },
    owner: {
      title: "Owner Dashboard",
      items: ownerMenu,
    },
    customer: {
      title: "Customer Dashboard",
      items: customerMenu,
    },
  };

  const currentMenu = menuConfig[role];

  const handleLogout = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.replace("/signin");
            router.refresh();
          },
        },
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const closeMobile = () => setMobileOpen(false);

  if (isPending || !session) {
    return (
      <aside className="hidden h-screen w-72 shrink-0 border-r border-gray-200 bg-white lg:block">
        <div className="animate-pulse space-y-5 p-6">
          <div className="h-10 w-32 rounded bg-gray-200" />
          <div className="h-12 rounded bg-gray-100" />
          <div className="h-8 rounded bg-gray-100" />
          <div className="h-8 rounded bg-gray-100" />
        </div>
      </aside>
    );
  }

  const sidebarContent = (
    <SidebarContent
      user={user}
      isPending={isPending}
      dashboardTitle={currentMenu.title}
      menuItems={currentMenu.items}
      pathname={pathname}
      closeMobile={closeMobile}
      handleLogout={handleLogout}
    />
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-4 top-24 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-md lg:hidden"
        aria-label="Toggle dashboard sidebar"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-gray-200 bg-white lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            onClick={closeMobile}
            className="absolute inset-0 bg-black/40"
            aria-label="Close sidebar overlay"
          />

          <aside className="relative z-50 h-full w-72 max-w-[85vw] bg-white shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default DashboardSidebar;



// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useState } from "react";
// import {
//   LayoutDashboard,
//   PackagePlus,
//   Package,
//   ClipboardList,
//   Heart,
//   UserRound,
//   LogOut,
//   Menu,
//   X,
//   ChevronRight,
//   Boxes,
// } from "lucide-react";
// import type { LucideIcon } from "lucide-react";

// import { authClient } from "@/lib/auth-client";

// // -------------------- Types --------------------

// type MenuItem = {
//   title: string;
//   href: string;
//   icon: LucideIcon;
// };

// type SidebarContentProps = {
//   user: {
//     name?: string | null;
//     email?: string | null;
//     image?: string | null;
//   } | undefined;
//   isPending: boolean;
//   dashboardTitle: string;
//   menuItems: MenuItem[];
//   pathname: string;
//   closeMobile: () => void;
//   handleLogout: () => void;
// };

// // -------------------- Menu Items --------------------

// const customerMenu: MenuItem[] = [
//   {
//     title: "My Rentals",
//     href: "/customer/dashboard/my-rentals",
//     icon: ClipboardList,
//   },
//   {
//     title: "Favorites",
//     href: "/customer/dashboard/favorites",
//     icon: Heart,
//   },
//   {
//     title: "Profile",
//     href: "/customer/dashboard/profile",
//     icon: UserRound,
//   },
// ];

// const ownerMenu: MenuItem[] = [
//   {
//     title: "Add Equipment",
//     href: "/owner/dashboard/add-equipment",
//     icon: PackagePlus,
//   },
//   {
//     title: "My Equipment",
//     href: "/owner/dashboard/my-equipment",
//     icon: Package,
//   },
//   {
//     title: "My Equipment Rental",
//     href: "/owner/dashboard/rentals",
//     icon: ClipboardList,
//   },
//   {
//     title: "My Profile",
//     href: "/owner/dashboard/profile",
//     icon: UserRound,
//   },
// ];

// const adminMenu: MenuItem[] = [
//   {
//     title: "Dashboard",
//     href: "/admin/dashboard",
//     icon: LayoutDashboard,
//   },
//   {
//     title: "All Users",
//     href: "/admin/dashboard/users",
//     icon: UsersIcon,
//   },
//   {
//     title: "All Equipment",
//     href: "/admin/dashboard/equipment",
//     icon: Package,
//   },
//   {
//     title: "All Rentals",
//     href: "/admin/dashboard/rentals",
//     icon: ClipboardList,
//   },
//   {
//     title: "My Profile",
//     href: "/admin/dashboard/profile",
//     icon: UserRound,
//   },
// ];

// function UsersIcon() {
//   return <UserRound />;
// }

// // -------------------- Sidebar Content --------------------

// const SidebarContent = ({
//   user,
//   isPending,
//   dashboardTitle,
//   menuItems,
//   pathname,
//   closeMobile,
//   handleLogout,
// }: SidebarContentProps) => {
//   const isActive = (href: string) => {
//     if (pathname === href) return true;

//     return pathname.startsWith(href + "/");
//   };

//   return (
//     <div className="flex h-full flex-col">

//       {/* Brand */}
//       <div className="border-b border-gray-100 px-6 py-6">
//         <Link
//           href="/"
//           onClick={closeMobile}
//           className="flex items-center gap-3"
//         >
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white">
//             <Boxes size={23} />
//           </div>

//           <div>
//             <h2 className="text-xl font-bold text-[#14532D]">
//               Rentora
//             </h2>

//             <p className="text-[10px] font-medium tracking-wider text-gray-400">
//               RENT SMART. WORK BETTER.
//             </p>
//           </div>
//         </Link>
//       </div>

//       {/* User */}
//       <div className="border-b border-gray-100 px-5 py-5">
//         {isPending ? (
//           <div className="flex animate-pulse items-center gap-3">
//             <div className="h-11 w-11 rounded-full bg-gray-200" />

//             <div className="space-y-2">
//               <div className="h-3 w-24 rounded bg-gray-200" />
//               <div className="h-3 w-16 rounded bg-gray-200" />
//             </div>
//           </div>
//         ) : (
//           <div className="flex items-center gap-3">
//             {user?.image ? (
//               <img
//                 src={user.image}
//                 alt={user.name || "User"}
//                 className="h-11 w-11 rounded-full border border-gray-200 object-cover"
//               />
//             ) : (
//               <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-[#14532D]">
//                 <UserRound size={20} />
//               </div>
//             )}

//             <div className="min-w-0">
//               <p className="truncate text-sm font-semibold text-gray-800">
//                 {user?.name || "User"}
//               </p>

//               <p className="truncate text-xs text-gray-500">
//                 {user?.email || ""}
//               </p>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Dashboard Heading */}
//       <div className="px-6 pb-3 pt-6">
//         <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
//           Workspace
//         </p>

//         <h3 className="mt-2 text-sm font-bold text-gray-800">
//           {dashboardTitle}
//         </h3>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 space-y-1 px-4 py-3">
//         {menuItems.map((item) => {
//           const Icon = item.icon;
//           const active = isActive(item.href);

//           return (
//             <Link
//               key={item.href}
//               href={item.href}
//               onClick={closeMobile}
//               className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-all duration-200 ${
//                 active
//                   ? "bg-[#14532D] text-white shadow-sm"
//                   : "text-gray-600 hover:bg-green-50 hover:text-[#14532D]"
//               }`}
//             >
//               <div className="flex items-center gap-3">
//                 <Icon
//                   size={19}
//                   className={
//                     active
//                       ? "text-white"
//                       : "text-gray-400 group-hover:text-[#14532D]"
//                   }
//                 />

//                 <span className="text-sm font-medium">
//                   {item.title}
//                 </span>
//               </div>

//               {active && <ChevronRight size={16} />}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <div className="border-t border-gray-100 p-4">
//         <button
//           onClick={handleLogout}
//           className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
//         >
//           <LogOut size={19} />
//           Logout
//         </button>

//         <p className="mt-4 text-center text-xs text-gray-400">
//           Rentora Dashboard
//         </p>
//       </div>
//     </div>
//   );
// };

// // -------------------- Main Sidebar --------------------

// const DashboardSidebar = () => {
//   const pathname = usePathname();
//   const router = useRouter();

//   const { data: session, isPending } = authClient.useSession();

//   const [mobileOpen, setMobileOpen] = useState(false);

//   const user = session?.user;

//   const role =
//     (user as typeof user & { role?: string })?.role ?? "customer";

//   const menuItems =
//     role === "admin"
//       ? adminMenu
//       : role === "owner"
//         ? ownerMenu
//         : customerMenu;

//   const dashboardTitle =
//     role === "admin"
//       ? "Admin Dashboard"
//       : role === "owner"
//         ? "Owner Dashboard"
//         : "Customer Dashboard";

//   const handleLogout = async () => {
//     try {
//       await authClient.signOut({
//         fetchOptions: {
//           onSuccess: () => {
//             router.push("/signin");
//             router.refresh();
//           },
//         },
//       });
//     } catch (error) {
//       console.error("Logout error:", error);
//     }
//   };

//   const closeMobile = () => setMobileOpen(false);

//   const sidebarContent = (
//     <SidebarContent
//       user={user}
//       isPending={isPending}
//       dashboardTitle={dashboardTitle}
//       menuItems={menuItems}
//       pathname={pathname}
//       closeMobile={closeMobile}
//       handleLogout={handleLogout}
//     />
//   );

//   return (
//     <>
//       {/* Mobile Toggle */}
//       <button
//         onClick={() => setMobileOpen(!mobileOpen)}
//         className="fixed left-4 top-24 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-md lg:hidden"
//         aria-label="Toggle dashboard sidebar"
//       >
//         {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//       </button>

//       {/* Desktop Sidebar */}
//       <aside className="hidden h-screen w-72 shrink-0 border-r border-gray-200 bg-white lg:sticky lg:top-0 lg:block">
//         {sidebarContent}
//       </aside>

//       {/* Mobile Overlay */}
//       {mobileOpen && (
//         <div className="fixed inset-0 z-40 lg:hidden">
//           <button
//             onClick={closeMobile}
//             className="absolute inset-0 bg-black/40"
//             aria-label="Close sidebar overlay"
//           />

//           <aside className="relative z-50 h-full w-72 max-w-[85vw] bg-white shadow-2xl">
//             {sidebarContent}
//           </aside>
//         </div>
//       )}
//     </>
//   );
// };

// export default DashboardSidebar;