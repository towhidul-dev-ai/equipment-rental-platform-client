

// "use client";

// import Link from "next/link";
// import { useEffect, useMemo, useState } from "react";
// import {
//   ArrowLeft,
//   Search,
//   Users,
//   UserRound,
//   ShieldCheck,
//   BriefcaseBusiness,
//   CalendarDays,
//   Loader2,
//   Mail,
//   ChevronDown,
// } from "lucide-react";
// import { toast } from "sonner";

// type User = {
//   _id: string;
//   name: string;
//   email: string;
//   role: "customer" | "owner" | "admin";
//   image?: string;
//   createdAt?: string;
// };

// type RoleFilter = "all" | "customer" | "owner" | "admin";

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// const roleStyles: Record<User["role"], string> = {
//   customer: "bg-blue-50 text-blue-700 ring-blue-200",
//   owner: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//   admin: "bg-purple-50 text-purple-700 ring-purple-200",
// };

// const AdminUsers = () => {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
//   const [updatingId, setUpdatingId] = useState<string | null>(null);

//   // Fetch users
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const res = await fetch(`${API_URL}/user`);

//         if (!res.ok) {
//           throw new Error("Failed to fetch users");
//         }

//         const data = await res.json();
//         setUsers(data);
//       } catch (error) {
//         console.error(error);
//         toast.error("Failed to load users");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   // Statistics
//   const totalUsers = users.length;
//   const totalCustomers = users.filter(
//     (user) => user.role === "customer"
//   ).length;
//   const totalOwners = users.filter(
//     (user) => user.role === "owner"
//   ).length;
//   const totalAdmins = users.filter(
//     (user) => user.role === "admin"
//   ).length;

//   // Search and filter
//   const filteredUsers = useMemo(() => {
//     return users.filter((user) => {
//       const searchValue = search.toLowerCase().trim();

//       const matchesSearch =
//         user.name?.toLowerCase().includes(searchValue) ||
//         user.email?.toLowerCase().includes(searchValue);

//       const matchesRole =
//         roleFilter === "all" || user.role === roleFilter;

//       return matchesSearch && matchesRole;
//     });
//   }, [users, search, roleFilter]);

//   // Update role
//   const handleRoleChange = async (
//     id: string,
//     role: User["role"]
//   ) => {
//     const previousUser = users.find((user) => user._id === id);

//     if (!previousUser || previousUser.role === role) return;

//     setUpdatingId(id);

//     try {
//       const res = await fetch(`${API_URL}/user/${id}/role`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//           "authorization": `Bearer ${localStorage.getItem("token")}`, // Include token if needed
//         },
//         body: JSON.stringify({ role }),
//       });

//       if (!res.ok) {
//         throw new Error("Failed to update role");
//       }

//       setUsers((prev) =>
//         prev.map((user) =>
//           user._id === id ? { ...user, role } : user
//         )
//       );

//       toast.success("User role updated successfully");
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to update user role");
//     } finally {
//       setUpdatingId(null);
//     }
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <Loader2 className="h-8 w-8 animate-spin text-green-700" />
//           <p className="text-sm text-gray-500">
//             Loading user management...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50/80 p-4 sm:p-6 lg:p-8">
//       <div className="mx-auto max-w-7xl space-y-8">

//         {/* Header */}
//         <div className="space-y-4">
//           <Link
//             href="/admin/dashboard"
//             className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-green-700 hover:text-green-700"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Admin Overview
//           </Link>

//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//             <div>
//               <div className="mb-2 flex items-center gap-2">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-800">
//                   <Users className="h-5 w-5" />
//                 </div>
//                 <span className="text-sm font-semibold tracking-wide text-green-800">
//                   RENTORA ADMINISTRATION
//                 </span>
//               </div>

//               <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
//                 User Management
//               </h1>

//               <p className="mt-2 text-sm text-gray-500 sm:text-base">
//                 Manage registered users, monitor account roles and
//                 control platform access.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Statistics */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           {/* Total users */}
//           <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   Total Users
//                 </p>
//                 <h2 className="mt-2 text-3xl font-bold text-gray-900">
//                   {totalUsers}
//                 </h2>
//               </div>

//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
//                 <Users className="h-6 w-6" />
//               </div>
//             </div>
//             <p className="mt-3 text-xs text-gray-400">
//               All registered accounts
//             </p>
//           </div>

//           {/* Customers */}
//           <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   Customers
//                 </p>
//                 <h2 className="mt-2 text-3xl font-bold text-gray-900">
//                   {totalCustomers}
//                 </h2>
//               </div>

//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
//                 <UserRound className="h-6 w-6" />
//               </div>
//             </div>
//             <p className="mt-3 text-xs text-gray-400">
//               Equipment rental customers
//             </p>
//           </div>

//           {/* Owners */}
//           <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   Owners
//                 </p>
//                 <h2 className="mt-2 text-3xl font-bold text-gray-900">
//                   {totalOwners}
//                 </h2>
//               </div>

//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
//                 <BriefcaseBusiness className="h-6 w-6" />
//               </div>
//             </div>
//             <p className="mt-3 text-xs text-gray-400">
//               Equipment providers
//             </p>
//           </div>

//           {/* Admins */}
//           <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   Administrators
//                 </p>
//                 <h2 className="mt-2 text-3xl font-bold text-gray-900">
//                   {totalAdmins}
//                 </h2>
//               </div>

//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
//                 <ShieldCheck className="h-6 w-6" />
//               </div>
//             </div>
//             <p className="mt-3 text-xs text-gray-400">
//               Platform administrators
//             </p>
//           </div>
//         </div>

//         {/* Users table */}
//         <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

//           {/* Table heading */}
//           <div className="border-b border-gray-100 p-5 sm:p-6">
//             <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900">
//                   Registered Users
//                 </h2>
//                 <p className="mt-1 text-sm text-gray-500">
//                   View, search and manage account roles.
//                 </p>
//               </div>

//               <div className="flex flex-col gap-3 sm:flex-row">
//                 {/* Search */}
//                 <div className="relative w-full sm:w-72">
//                   <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//                   <input
//                     type="text"
//                     placeholder="Search name or email..."
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-green-700 focus:bg-white focus:ring-2 focus:ring-green-100"
//                   />
//                 </div>

//                 {/* Role filter */}
//                 <div className="relative">
//                   <select
//                     value={roleFilter}
//                     onChange={(e) =>
//                       setRoleFilter(e.target.value as RoleFilter)
//                     }
//                     className="h-11 w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 pr-10 text-sm font-medium text-gray-700 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100 sm:w-44"
//                   >
//                     <option value="all">All Roles</option>
//                     <option value="customer">Customers</option>
//                     <option value="owner">Owners</option>
//                     <option value="admin">Admins</option>
//                   </select>

//                   <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[850px] text-left">
//               <thead className="bg-gray-50/80">
//                 <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
//                   <th className="px-6 py-4">User</th>
//                   <th className="px-6 py-4">Current Role</th>
//                   <th className="px-6 py-4">Joined Date</th>
//                   <th className="px-6 py-4">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-gray-100">
//                 {filteredUsers.map((user) => (
//                   <tr
//                     key={user._id}
//                     className="transition hover:bg-gray-50/70"
//                   >
//                     {/* User info */}
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-3">
//                         <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-sm font-bold text-green-800 ring-2 ring-white">
//                           {user.image ? (
//                             <img
//                               src={user.image}
//                               alt={user.name}
//                               className="h-full w-full object-cover"
//                             />
//                           ) : (
//                             user.name
//                               ?.split(" ")
//                               .map((part) => part[0])
//                               .join("")
//                               .slice(0, 2)
//                               .toUpperCase() || "U"
//                           )}
//                         </div>

//                         <div className="min-w-0">
//                           <p className="truncate font-semibold text-gray-900">
//                             {user.name || "Unnamed User"}
//                           </p>

//                           <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
//                             <Mail className="h-3.5 w-3.5 shrink-0" />
//                             <span className="truncate">
//                               {user.email}
//                             </span>
//                           </p>
//                         </div>
//                       </div>
//                     </td>

//                     {/* Role badge */}
//                     <td className="px-6 py-4">
//                       <span
//                         className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${
//                           roleStyles[user.role] ||
//                           roleStyles.customer
//                         }`}
//                       >
//                         {user.role || "customer"}
//                       </span>
//                     </td>

//                     {/* Joined date */}
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-2 text-sm text-gray-600">
//                         <CalendarDays className="h-4 w-4 text-gray-400" />
//                         {user.createdAt
//                           ? new Date(user.createdAt).toLocaleDateString(
//                               "en-US",
//                               {
//                                 year: "numeric",
//                                 month: "short",
//                                 day: "numeric",
//                               }
//                             )
//                           : "N/A"}
//                       </div>
//                     </td>

//                     {/* Actions */}
//                     <td className="px-6 py-4">
//                       <div className="relative">
//                         <select
//                           value={user.role || "customer"}
//                           disabled={updatingId === user._id}
//                           onChange={(e) =>
//                             handleRoleChange(
//                               user._id,
//                               e.target.value as User["role"]
//                             )
//                           }
//                           className="h-10 appearance-none rounded-lg border border-gray-200 bg-white px-3 pr-9 text-sm font-medium text-gray-700 outline-none transition hover:border-green-600 focus:border-green-700 focus:ring-2 focus:ring-green-100 disabled:cursor-not-allowed disabled:opacity-50"
//                         >
//                           <option value="customer">Set Customer</option>
//                           <option value="owner">Set Owner</option>
//                           <option value="admin">Set Admin</option>
//                         </select>

//                         <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//                         {updatingId === user._id && (
//                           <Loader2 className="absolute -right-6 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-green-700" />
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}

//                 {/* Empty state */}
//                 {filteredUsers.length === 0 && (
//                   <tr>
//                     <td colSpan={4} className="px-6 py-16 text-center">
//                       <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
//                         <Users className="h-7 w-7" />
//                       </div>

//                       <h3 className="mt-4 font-semibold text-gray-900">
//                         No users found
//                       </h3>

//                       <p className="mt-2 text-sm text-gray-500">
//                         Try changing your search or role filter.
//                       </p>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Table footer */}
//           <div className="flex flex-col gap-2 border-t border-gray-100 bg-gray-50/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
//             <p className="text-sm text-gray-500">
//               Showing{" "}
//               <span className="font-semibold text-gray-900">
//                 {filteredUsers.length}
//               </span>{" "}
//               of{" "}
//               <span className="font-semibold text-gray-900">
//                 {users.length}
//               </span>{" "}
//               users
//             </p>

//             <p className="text-xs text-gray-400">
//               Rentora User Management
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminUsers;



"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Search,
  Users,
  UserRound,
  ShieldCheck,
  BriefcaseBusiness,
  CalendarDays,
  Loader2,
  Mail,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api/apiFetch";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "owner" | "admin";
  image?: string;
  createdAt?: string;
};

type RoleFilter = "all" | "customer" | "owner" | "admin";

const roleStyles: Record<User["role"], string> = {
  customer: "bg-blue-50 text-blue-700 ring-blue-200",
  owner: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  admin: "bg-purple-50 text-purple-700 ring-purple-200",
};

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await apiFetch("/user", {
          method: "GET",
          cache: "no-store",
        });

        // Supports either a raw array or { data: [...] }
        const userList = Array.isArray(result)
          ? result
          : result?.data;

        if (!Array.isArray(userList)) {
          throw new Error("Invalid users response from server.");
        }

        setUsers(userList);
      } catch (error) {
        console.error("FETCH USERS ERROR:", error);

        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load users"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Statistics
  const totalUsers = users.length;

  const totalCustomers = users.filter(
    (user) => user.role === "customer"
  ).length;

  const totalOwners = users.filter(
    (user) => user.role === "owner"
  ).length;

  const totalAdmins = users.filter(
    (user) => user.role === "admin"
  ).length;

  // Search and filter
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        user.name?.toLowerCase().includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  // Update user role
  const handleRoleChange = async (
    id: string,
    role: User["role"]
  ) => {
    const previousUser = users.find(
      (user) => user._id === id
    );

    if (!previousUser || previousUser.role === role) {
      return;
    }

    setUpdatingId(id);

    try {
      await apiFetch(`/user/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      });

      setUsers((prev) =>
        prev.map((user) =>
          user._id === id
            ? { ...user, role }
            : user
        )
      );

      toast.success("User role updated successfully.");
    } catch (error) {
      console.error("UPDATE USER ROLE ERROR:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update user role."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-green-700" />
          <p className="text-sm text-gray-500">
            Loading user management...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/80 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="space-y-4">
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-green-700 hover:text-green-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Admin Overview
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-800">
                  <Users className="h-5 w-5" />
                </div>

                <span className="text-sm font-semibold tracking-wide text-green-800">
                  RENTORA ADMINISTRATION
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                User Management
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Manage registered users, monitor account roles and
                control platform access.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total users */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Users
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {totalUsers}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
                <Users className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              All registered accounts
            </p>
          </div>

          {/* Customers */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Customers
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {totalCustomers}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <UserRound className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Equipment rental customers
            </p>
          </div>

          {/* Owners */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Owners
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {totalOwners}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <BriefcaseBusiness className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Equipment providers
            </p>
          </div>

          {/* Admins */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Administrators
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {totalAdmins}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                <ShieldCheck className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Platform administrators
            </p>
          </div>
        </div>

        {/* Users table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Table heading */}
          <div className="border-b border-gray-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Registered Users
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  View, search and manage account roles.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">

                {/* Search */}
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    placeholder="Search name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-green-700 focus:bg-white focus:ring-2 focus:ring-green-100"
                  />
                </div>

                {/* Role filter */}
                <div className="relative">
                  <select
                    value={roleFilter}
                    onChange={(e) =>
                      setRoleFilter(e.target.value as RoleFilter)
                    }
                    className="h-11 w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 pr-10 text-sm font-medium text-gray-700 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100 sm:w-44"
                  >
                    <option value="all">All Roles</option>
                    <option value="customer">Customers</option>
                    <option value="owner">Owners</option>
                    <option value="admin">Admins</option>
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50/80">
                <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Current Role</th>
                  <th className="px-6 py-4">Joined Date</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="transition hover:bg-gray-50/70"
                  >

                    {/* User info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-sm font-bold text-green-800 ring-2 ring-white">
                          {user.image ? (
                            <img
                              src={user.image}
                              alt={user.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            user.name
                              ?.split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase() || "U"
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-gray-900">
                            {user.name || "Unnamed User"}
                          </p>

                          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                            <Mail className="h-3.5 w-3.5 shrink-0" />

                            <span className="truncate">
                              {user.email}
                            </span>
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Role badge */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${
                          roleStyles[user.role] ||
                          roleStyles.customer
                        }`}
                      >
                        {user.role || "customer"}
                      </span>
                    </td>

                    {/* Joined date */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CalendarDays className="h-4 w-4 text-gray-400" />

                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : "N/A"}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="relative">
                        <select
                          value={user.role || "customer"}
                          disabled={updatingId === user._id}
                          onChange={(e) =>
                            handleRoleChange(
                              user._id,
                              e.target.value as User["role"]
                            )
                          }
                          className="h-10 appearance-none rounded-lg border border-gray-200 bg-white px-3 pr-9 text-sm font-medium text-gray-700 outline-none transition hover:border-green-600 focus:border-green-700 focus:ring-2 focus:ring-green-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="customer">
                            Set Customer
                          </option>
                          <option value="owner">
                            Set Owner
                          </option>
                          <option value="admin">
                            Set Admin
                          </option>
                        </select>

                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                        {updatingId === user._id && (
                          <Loader2 className="absolute -right-6 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-green-700" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {/* Empty state */}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                        <Users className="h-7 w-7" />
                      </div>

                      <h3 className="mt-4 font-semibold text-gray-900">
                        No users found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Try changing your search or role filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="flex flex-col gap-2 border-t border-gray-100 bg-gray-50/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {filteredUsers.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-900">
                {users.length}
              </span>{" "}
              users
            </p>

            <p className="text-xs text-gray-400">
              Rentora User Management
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
