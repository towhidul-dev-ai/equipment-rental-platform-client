
// "use client";

// import { useState } from "react";
// import {
//   User,
//   Mail,
//   Phone,
//   MapPin,
//   CalendarDays,
//   ShieldCheck,
//   Camera,
//   Pencil,
//   Save,
//   X,
//   UserRound,
// } from "lucide-react";
// import { toast } from "sonner";

// export default function ProfilePage() {
//   const [isEditing, setIsEditing] = useState(false);

//   const [profile, setProfile] = useState({
//     name: "Customer Name",
//     email: "customer@example.com",
//     phone: "",
//     address: "",
//     city: "",
//     country: "Bangladesh",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const { name, value } = e.target;

//     setProfile((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleSave = () => {
//     // UI-only for now. Connect this to your profile API later.
//     setIsEditing(false);
//     toast.success("Profile changes are ready to be connected to your account.");
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//   };

//   const initials = profile.name
//     .split(" ")
//     .filter(Boolean)
//     .map((part) => part[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

//   return (
//     <div className="min-h-screen bg-gray-50/70 p-4 md:p-6 lg:p-8">
//       <div className="mx-auto max-w-6xl space-y-7">

//         {/* PAGE HEADER */}
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
//             My Profile
//           </h1>
//           <p className="mt-2 text-sm text-gray-500">
//             Manage your personal information and account details.
//           </p>
//         </div>

//         {/* PROFILE BANNER */}
//         <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
//           <div className="h-32 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 md:h-40" />

//           <div className="px-5 pb-6 md:px-8">
//             <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
//               <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
//                 <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm md:h-28 md:w-28">
//                   {initials || <UserRound className="h-12 w-12" />}
//                 </div>

//                 <div className="pb-1">
//                   <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
//                     {profile.name}
//                   </h2>
//                   <p className="mt-1 text-sm text-gray-500">
//                     {profile.email}
//                   </p>

//                   <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                     <ShieldCheck className="h-3.5 w-3.5" />
//                     Customer Account
//                   </span>
//                 </div>
//               </div>

//               {!isEditing && (
//                 <button
//                   onClick={() => setIsEditing(true)}
//                   className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                 >
//                   <Pencil className="h-4 w-4" />
//                   Edit Profile
//                 </button>
//               )}
//             </div>
//           </div>
//         </section>

//         {/* PROFILE CONTENT */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

//           {/* PERSONAL INFORMATION */}
//           <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7 lg:col-span-2">
//             <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
//               <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
//                 <User className="h-5 w-5" />
//               </div>

//               <div>
//                 <h3 className="font-bold text-gray-900">
//                   Personal Information
//                 </h3>
//                 <p className="mt-1 text-xs text-gray-500">
//                   Your basic personal details.
//                 </p>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//               {/* FULL NAME */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Full Name
//                 </label>

//                 <div className="relative">
//                   <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//                   <input
//                     name="name"
//                     value={profile.name}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
//                     placeholder="Enter your name"
//                   />
//                 </div>
//               </div>

//               {/* EMAIL */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Email Address
//                 </label>

//                 <div className="relative">
//                   <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//                   <input
//                     name="email"
//                     type="email"
//                     value={profile.email}
//                     disabled
//                     className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 py-3 pl-10 pr-3 text-sm text-gray-500"
//                   />
//                 </div>
//               </div>

//               {/* PHONE */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Phone Number
//                 </label>

//                 <div className="relative">
//                   <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//                   <input
//                     name="phone"
//                     type="tel"
//                     value={profile.phone}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
//                     placeholder="Enter your phone number"
//                   />
//                 </div>
//               </div>

//               {/* CITY */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   City
//                 </label>

//                 <div className="relative">
//                   <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

//                   <input
//                     name="city"
//                     value={profile.city}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
//                     placeholder="Enter your city"
//                   />
//                 </div>
//               </div>

//               {/* ADDRESS */}
//               <div className="sm:col-span-2">
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Street Address
//                 </label>

//                 <div className="relative">
//                   <MapPin className="absolute left-3 top-4 h-4 w-4 text-gray-400" />

//                   <input
//                     name="address"
//                     value={profile.address}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
//                     placeholder="Enter your street address"
//                   />
//                 </div>
//               </div>

//               {/* COUNTRY */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Country
//                 </label>

//                 <input
//                   name="country"
//                   value={profile.country}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
//                 />
//               </div>
//             </div>

//             {/* EDIT ACTIONS */}
//             {isEditing && (
//               <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
//                 <button
//                   onClick={handleCancel}
//                   className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
//                 >
//                   <X className="h-4 w-4" />
//                   Cancel
//                 </button>

//                 <button
//                   onClick={handleSave}
//                   className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                 >
//                   <Save className="h-4 w-4" />
//                   Save Changes
//                 </button>
//               </div>
//             )}
//           </section>

//           {/* ACCOUNT INFORMATION */}
//           <div className="space-y-6">

//             <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
//               <div className="mb-5 flex items-center gap-3">
//                 <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
//                   <ShieldCheck className="h-5 w-5" />
//                 </div>

//                 <div>
//                   <h3 className="font-bold text-gray-900">
//                     Account Details
//                   </h3>
//                   <p className="mt-1 text-xs text-gray-500">
//                     Your account information.
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <div className="flex items-center justify-between gap-3">
//                   <span className="text-sm text-gray-500">
//                     Account Type
//                   </span>
//                   <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                     Customer
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3">
//                   <span className="text-sm text-gray-500">
//                     Account Status
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
//                     <span className="h-2 w-2 rounded-full bg-emerald-500" />
//                     Active
//                   </span>
//                 </div>

//                 <div className="border-t border-gray-100 pt-4">
//                   <div className="flex items-center gap-2 text-sm text-gray-500">
//                     <CalendarDays className="h-4 w-4" />
//                     Member Since
//                   </div>
//                   <p className="mt-2 text-sm font-semibold text-gray-800">
//                     Account information unavailable
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* PROFILE TIP */}
//             <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
//               <div className="flex items-center gap-2 text-blue-700">
//                 <ShieldCheck className="h-5 w-5" />
//                 <h3 className="font-semibold">
//                   Keep Your Profile Updated
//                 </h3>
//               </div>

//               <p className="mt-2 text-sm leading-6 text-blue-700/80">
//                 Keep your contact details up to date so equipment
//                 owners can reach you regarding your rental bookings.
//               </p>
//             </section>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Pencil,
  Save,
  X,
  UserRound,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

interface Profile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  avatar: string;
}

interface ProfileResponse {
  success: boolean;
  message?: string;
  profile?: Partial<Profile>;
}

const initialProfile: Profile = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  country: "Bangladesh",
  avatar: "",
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [originalProfile, setOriginalProfile] =
    useState<Profile>(initialProfile);

  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  // GET BETTER AUTH JWT TOKEN
  const getAuthToken = async (): Promise<string> => {
    const tokenResponse = await authClient.token();
    const token = tokenResponse.data?.token;

    if (!token) {
      throw new Error(
        "Your session has expired. Please sign in again."
      );
    }

    return token;
  };

  // FETCH LOGGED-IN CUSTOMER PROFILE
  const fetchProfile = useCallback(async () => {
    try {
      setIsLoading(true);

      const token = await getAuthToken();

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

      // DEBUG PROFILE RESPONSE
      console.log("CUSTOMER PROFILE API RESPONSE:", result);

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to retrieve your profile."
        );
      }

      if (!result.profile) {
        throw new Error("Profile information was not returned.");
      }

      const data = result.profile;

      const customerProfile: Profile = {
        name: data.name?.trim() || "",
        email: data.email?.trim() || "",
        phone: data.phone || "",
        address: data.address || "",
        city: data.city || "",
        country: data.country || "Bangladesh",
        avatar: data.avatar || "",
      };

      console.log(
        "CUSTOMER PROFILE NAME:",
        customerProfile.name
      );

      setProfile(customerProfile);
      setOriginalProfile(customerProfile);
      setImageFailed(false);
    } catch (error) {
      console.error("FETCH PROFILE ERROR:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load your profile."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  // HANDLE INPUT CHANGES
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "avatar") {
      setImageFailed(false);
    }
  };

  // UPDATE CUSTOMER PROFILE
  const handleSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!profile.name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }

    try {
      setIsSaving(true);

      const token = await getAuthToken();

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({
          name: profile.name.trim(),
          phone: profile.phone.trim(),
          address: profile.address.trim(),
          city: profile.city.trim(),
          country: profile.country.trim(),
          avatar: profile.avatar.trim(),
        }),
      });

      const result: ProfileResponse = await response.json();

      console.log("CUSTOMER PROFILE UPDATE RESPONSE:", result);

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to update your profile."
        );
      }

      if (!result.profile) {
        throw new Error(
          "The server did not return the updated profile."
        );
      }

      const data = result.profile;

      const updatedProfile: Profile = {
        name: data.name?.trim() ?? profile.name,
        email: data.email ?? profile.email,
        phone: data.phone ?? profile.phone,
        address: data.address ?? profile.address,
        city: data.city ?? profile.city,
        country: data.country ?? profile.country,
        avatar: data.avatar ?? profile.avatar,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
      setImageFailed(false);
      setIsEditing(false);

      window.dispatchEvent(
  new Event("rentora:profile-updated")
);

      toast.success(
        result.message || "Profile updated successfully."
      );
    } catch (error) {
      console.error("UPDATE PROFILE ERROR:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update your profile."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // CANCEL EDITING
  const handleCancel = () => {
    setProfile(originalProfile);
    setImageFailed(false);
    setIsEditing(false);
  };

  // AVATAR INITIALS
  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // LOADING STATE
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-9 w-9 animate-spin text-blue-600" />
          <p className="text-sm text-gray-500">
            Loading your account information...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/70 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* PAGE HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information and account details.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void fetchProfile()}
            disabled={isSaving || isLoading}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>

        {/* PROFILE BANNER */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="h-32 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 md:h-40" />

          <div className="px-5 pb-6 md:px-8">
            <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">

                {/* PROFILE IMAGE */}
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm md:h-28 md:w-28">
                  {profile.avatar && !imageFailed ? (
                    <img
                      src={profile.avatar}
                      alt={profile.name || "Customer"}
                      className="h-full w-full object-cover"
                      onError={() => setImageFailed(true)}
                    />
                  ) : (
                    initials || (
                      <UserRound className="h-12 w-12" />
                    )
                  )}
                </div>

                {/* CUSTOMER DETAILS */}
                <div className="pb-1">
                  <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                    {profile.name || "Name unavailable"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {profile.email || "Email unavailable"}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Customer Account
                  </span>
                </div>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Pencil className="h-4 w-4" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </section>

        {/* PROFILE CONTENT */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* PERSONAL INFORMATION */}
          <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7 lg:col-span-2">
            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                <User className="h-5 w-5" />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Personal Information
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Your basic personal details.
                </p>
              </div>
            </div>

            <form onSubmit={handleSave}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                    <input
                      name="name"
                      value={profile.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                    <input
                      type="email"
                      value={profile.email}
                      disabled
                      className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 py-3 pl-10 pr-3 text-sm text-gray-500"
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                    <input
                      name="phone"
                      type="tel"
                      value={profile.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* CITY */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    City
                  </label>

                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                    <input
                      name="city"
                      value={profile.city}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
                      placeholder="Enter your city"
                    />
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Street Address
                  </label>

                  <div className="relative">
                    <MapPin className="absolute left-3 top-4 h-4 w-4 text-gray-400" />

                    <input
                      name="address"
                      value={profile.address}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
                      placeholder="Enter your street address"
                    />
                  </div>
                </div>

                {/* COUNTRY */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Country
                  </label>

                  <input
                    name="country"
                    value={profile.country}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
                    placeholder="Enter your country"
                  />
                </div>

                {/* AVATAR */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Profile Image URL
                  </label>

                  <input
                    name="avatar"
                    type="url"
                    value={profile.avatar}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-80"
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>
              </div>

              {/* SAVE / CANCEL */}
              {isEditing && (
                <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </section>

          {/* ACCOUNT INFORMATION */}
          <div className="space-y-6">
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Account Details
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Your account information.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">
                    Account Type
                  </span>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    Customer
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">
                    Account Status
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </div>
              </div>
            </section>

            {/* PROFILE TIP */}
            <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex items-center gap-2 text-blue-700">
                <ShieldCheck className="h-5 w-5" />

                <h3 className="font-semibold">
                  Keep Your Profile Updated
                </h3>
              </div>

              <p className="mt-2 text-sm leading-6 text-blue-700/80">
                Keep your contact details up to date so equipment
                owners can reach you regarding your rental bookings.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
