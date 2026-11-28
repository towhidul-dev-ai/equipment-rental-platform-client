// "use client";

// import { useEffect, useState } from "react";
// import {
//   UserRound,
//   Mail,
//   Phone,
//   MapPin,
//   Camera,
//   Save,
//   Loader2,
//   ShieldCheck,
//   RefreshCw,
// } from "lucide-react";

// import {
//   AdminProfile,
//   getAdminProfile,
//   updateAdminProfile,
// } from "@/lib/api/admin-profile";

// const initialProfile: AdminProfile = {
//   name: "",
//   email: "",
//   image: "",
//   phone: "",
//   address: "",
// };

// export default function AdminProfilePage() {
//   const [profile, setProfile] = useState<AdminProfile>(initialProfile);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   async function loadProfile() {
//     try {
//       setLoading(true);
//       setError("");

//       const result = await getAdminProfile();
//       setProfile(result.data);
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Failed to load profile."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadProfile();
//   }, []);

//   function handleChange(
//     field: keyof AdminProfile,
//     value: string
//   ) {
//     setProfile((previous) => ({
//       ...previous,
//       [field]: value,
//     }));

//     setSuccess("");
//   }

//   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();

//     try {
//       setSaving(true);
//       setError("");
//       setSuccess("");

//       await updateAdminProfile(profile);

//       setSuccess("Your profile has been updated successfully.");
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Failed to update profile."
//       );
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//       </div>
//     );
//   }

//   const avatarLetter = profile.name?.charAt(0)?.toUpperCase() || "A";

//   return (
//     <div className="mx-auto w-full max-w-5xl space-y-7 pb-10">
//       {/* Header */}
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <p className="text-sm font-medium text-blue-600">
//             Account Settings
//           </p>

//           <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
//             Admin Profile
//           </h1>

//           <p className="mt-1 text-sm text-slate-500">
//             Manage your personal information and account details.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
//           <ShieldCheck size={17} />
//           Administrator Account
//         </div>
//       </div>

//       {/* Profile card */}
//       <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//         <div className="h-32 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600" />

//         <div className="px-6 pb-6">
//           <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//             <div className="flex items-end gap-4">
//               <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm">
//                 {profile.image ? (
//                   <img
//                     src={profile.image}
//                     alt="Admin avatar"
//                     className="h-full w-full object-cover"
//                     onError={(e) => {
//                       e.currentTarget.style.display = "none";
//                     }}
//                   />
//                 ) : (
//                   avatarLetter
//                 )}
//               </div>

//               <div className="pb-1">
//                 <h2 className="text-xl font-bold text-slate-900">
//                   {profile.name || "Admin"}
//                 </h2>
//                 <p className="text-sm text-slate-500">
//                   {profile.email}
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={loadProfile}
//               className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
//             >
//               <RefreshCw size={15} />
//               Refresh
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <div className="mb-6 border-b border-slate-100 pb-4">
//             <h2 className="text-lg font-semibold text-slate-900">
//               Personal Information
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Update the information associated with your administrator account.
//             </p>
//           </div>

//           <div className="grid gap-5 md:grid-cols-2">
//             {/* Name */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Full Name
//               </label>

//               <div className="relative">
//                 <UserRound className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   required
//                   minLength={2}
//                   value={profile.name}
//                   onChange={(e) => handleChange("name", e.target.value)}
//                   placeholder="Enter your full name"
//                   className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Email Address
//               </label>

//               <div className="relative">
//                 <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   required
//                   type="email"
//                   value={profile.email}
//                   onChange={(e) => handleChange("email", e.target.value)}
//                   placeholder="admin@example.com"
//                   className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//             </div>

//             {/* Avatar */}
//             <div className="md:col-span-2">
//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Profile Image URL
//               </label>

//               <div className="relative">
//                 <Camera className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   type="url"
//                   value={profile.image}
//                   onChange={(e) => handleChange("image", e.target.value)}
//                   placeholder="https://example.com/avatar.jpg"
//                   className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//               <p className="mt-2 text-xs text-slate-400">
//                 Paste a publicly accessible image URL.
//               </p>
//             </div>

//             {/* Phone */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Phone Number
//               </label>

//               <div className="relative">
//                 <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   type="tel"
//                   value={profile.phone}
//                   onChange={(e) => handleChange("phone", e.target.value)}
//                   placeholder="+880 1XXXXXXXXX"
//                   className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//             </div>

//             {/* Address */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Address
//               </label>

//               <div className="relative">
//                 <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
//                 <input
//                   value={profile.address}
//                   onChange={(e) => handleChange("address", e.target.value)}
//                   placeholder="Enter your address"
//                   className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Messages */}
//         {error && (
//           <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//             {error}
//           </div>
//         )}

//         {success && (
//           <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
//             {success}
//           </div>
//         )}

//         {/* Actions */}
//         <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
//           <button
//             type="button"
//             onClick={loadProfile}
//             disabled={saving}
//             className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
//           >
//             Cancel Changes
//           </button>

//           <button
//             type="submit"
//             disabled={saving}
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {saving ? (
//               <>
//                 <Loader2 size={17} className="animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               <>
//                 <Save size={17} />
//                 Save Changes
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  ShieldCheck,
  Pencil,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

interface AdminProfile {
  name: string;
  email: string;
  image: string;
  phone: string;
  address: string;
}

const initialProfile: AdminProfile = {
  name: "Administrator",
  email: "admin@example.com",
  image: "",
  phone: "",
  address: "",
};

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<AdminProfile>(initialProfile);
  const [editMode, setEditMode] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(
    field: keyof AdminProfile,
    value: string
  ) {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSuccess(false);
  }

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setEditMode(false);
    setSuccess(true);
  }

  function handleCancel() {
    setProfile(initialProfile);
    setEditMode(false);
    setSuccess(false);
  }

  const avatarLetter =
    profile.name.charAt(0).toUpperCase() || "A";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 pb-10">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            Account Settings
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Admin Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your personal information and account details.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          <ShieldCheck size={17} />
          Administrator Account
        </div>
      </div>

      {/* Profile Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm">
                {profile.image ? (
                  <img
                    src={profile.image}
                    alt="Admin avatar"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  avatarLetter
                )}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-slate-900">
                  {profile.name}
                </h2>

                <p className="text-sm text-slate-500">
                  {profile.email}
                </p>
              </div>
            </div>

            {!editMode && (
              <button
                type="button"
                onClick={() => setEditMode(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="space-y-6">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your administrator profile information.
              </p>
            </div>

            <UserRound className="text-slate-400" size={22} />
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <UserRound className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  required
                  minLength={2}
                  disabled={!editMode}
                  value={profile.name}
                  onChange={(e) =>
                    handleChange("name", e.target.value)
                  }
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  required
                  type="email"
                  disabled={!editMode}
                  value={profile.email}
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                  placeholder="admin@example.com"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>
            </div>

            {/* Image URL */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Profile Image URL
              </label>

              <div className="relative">
                <Camera className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  type="url"
                  disabled={!editMode}
                  value={profile.image}
                  onChange={(e) =>
                    handleChange("image", e.target.value)
                  }
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Enter a publicly accessible image URL.
              </p>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Phone Number
              </label>

              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  type="tel"
                  disabled={!editMode}
                  value={profile.phone}
                  onChange={(e) =>
                    handleChange("phone", e.target.value)
                  }
                  placeholder="+880 1XXXXXXXXX"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Address
              </label>

              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  disabled={!editMode}
                  value={profile.address}
                  onChange={(e) =>
                    handleChange("address", e.target.value)
                  }
                  placeholder="Enter your address"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <CheckCircle2 size={18} />
            Profile changes applied successfully.
          </div>
        )}

        {/* Action Buttons */}
        {editMode && (
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

            <button
              type="button"
              onClick={handleCancel}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Save size={17} />
              Save Changes
            </button>

          </div>
        )}
      </form>

      {/* Information */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex gap-3">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={20} />

          <div>
            <h3 className="text-sm font-semibold text-blue-900">
              Administrator Account
            </h3>

            <p className="mt-1 text-sm leading-6 text-blue-700">
              This page is a frontend-only profile preview. Changes are held
              in page state and will reset when the page is reloaded.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
