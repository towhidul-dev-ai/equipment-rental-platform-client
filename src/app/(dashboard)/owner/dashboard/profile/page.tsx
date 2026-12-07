
// "use client";

// import {
//   useCallback,
//   useEffect,
//   useMemo,
//   useState,
//   type FormEvent,
//   type ReactNode,
// } from "react";

// import {
//   AlertCircle,
//   Building2,
//   CheckCircle2,
//   ChevronRight,
//   Clock3,
//   Image as ImageIcon,
//   Loader2,
//   MapPin,
//   RefreshCw,
//   Save,
//   ShieldCheck,
//   Store,
//   UserRound,
// } from "lucide-react";

// import { authClient } from "@/lib/auth-client";

// import {
//   getOwnerProfile,
//   updateOwnerProfile,
//   type OwnerProfile,
// } from "@/lib/api/owner";

// // ==========================================
// // DEFAULT PROFILE
// // ==========================================

// const createEmptyProfile = (ownerId: string): OwnerProfile => ({
//   ownerId,
//   name: "",
//   email: "",
//   phone: "",
//   avatarUrl: "",
//   businessName: "",
//   businessDescription: "",
//   businessPhone: "",
//   businessLocation: "",
//   deliveryAddress: {
//     street: "",
//     city: "",
//     district: "",
//     postalCode: "",
//     instructions: "",
//   },
// });

// // ==========================================
// // REUSABLE INPUT
// // ==========================================

// function Field({
//   label,
//   value,
//   onChange,
//   placeholder,
//   type = "text",
//   required = false,
//   hint,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   type?: string;
//   required?: boolean;
//   hint?: string;
// }) {
//   return (
//     <div className="space-y-2">
//       <label className="block text-sm font-semibold text-gray-700">
//         {label}
//         {required && (
//           <span className="ml-1 text-rose-500">*</span>
//         )}
//       </label>

//       <input
//         type={type}
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         placeholder={placeholder}
//         required={required}
//         className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//       />

//       {hint && (
//         <p className="text-xs text-gray-400">{hint}</p>
//       )}
//     </div>
//   );
// }

// // ==========================================
// // REUSABLE TEXTAREA
// // ==========================================

// function TextAreaField({
//   label,
//   value,
//   onChange,
//   placeholder,
//   rows = 4,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   rows?: number;
// }) {
//   return (
//     <div className="space-y-2">
//       <label className="block text-sm font-semibold text-gray-700">
//         {label}
//       </label>

//       <textarea
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         placeholder={placeholder}
//         rows={rows}
//         className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//       />
//     </div>
//   );
// }

// // ==========================================
// // REUSABLE SECTION
// // ==========================================

// function Section({
//   icon: Icon,
//   title,
//   description,
//   children,
// }: {
//   icon: typeof UserRound;
//   title: string;
//   description: string;
//   children: ReactNode;
// }) {
//   return (
//     <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
//       <div className="flex items-start gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
//         <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
//           <Icon size={20} />
//         </div>

//         <div>
//           <h2 className="font-bold text-gray-900">
//             {title}
//           </h2>

//           <p className="mt-1 text-sm text-gray-500">
//             {description}
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-2 sm:px-7">
//         {children}
//       </div>
//     </section>
//   );
// }

// // ==========================================
// // AVATAR
// // ==========================================

// function OwnerAvatar({
//   name,
//   image,
// }: {
//   name: string;
//   image: string;
// }) {
//   const [imageFailed, setImageFailed] = useState(false);

//   useEffect(() => {
//     setImageFailed(false);
//   }, [image]);

//   return (
//     <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm sm:h-28 sm:w-28">
//       {image && !imageFailed ? (
//         <img
//           src={image}
//           alt="Owner profile"
//           className="h-full w-full object-cover"
//           onError={() => setImageFailed(true)}
//         />
//       ) : (
//         name.trim().charAt(0).toUpperCase() || "O"
//       )}
//     </div>
//   );
// }

// // ==========================================
// // PROFILE COMPLETION
// // ==========================================

// function getCompletion(profile: OwnerProfile) {
//   const fields = [
//     profile.name,
//     profile.email,
//     profile.phone,
//     profile.avatarUrl,
//     profile.businessName,
//     profile.businessDescription,
//     profile.businessPhone,
//     profile.businessLocation,
//     profile.deliveryAddress.street,
//     profile.deliveryAddress.city,
//     profile.deliveryAddress.district,
//     profile.deliveryAddress.postalCode,
//   ];

//   const completed = fields.filter(
//     (value) => typeof value === "string" && value.trim().length > 0
//   ).length;

//   return Math.round((completed / fields.length) * 100);
// }

// // ==========================================
// // MAIN PAGE
// // ==========================================

// export default function OwnerProfilePage() {
//   const {
//     data: session,
//     isPending: sessionLoading,
//   } = authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [profile, setProfile] = useState<OwnerProfile | null>(null);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const completion = useMemo(
//     () => (profile ? getCompletion(profile) : 0),
//     [profile]
//   );

//   // ========================================
//   // LOAD PROFILE
//   // ========================================

//   const loadProfile = useCallback(async () => {
//     if (!ownerId) return;

//     try {
//       setLoading(true);
//       setError("");
//       setSuccess("");

//       const result = await getOwnerProfile(ownerId);

//       const defaults = createEmptyProfile(ownerId);

//       setProfile({
//         ...defaults,
//         ...result.data,
//         deliveryAddress: {
//           ...defaults.deliveryAddress,
//           ...(result.data?.deliveryAddress || {}),
//         },
//       });
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to load your profile."
//       );

//       setProfile(null);
//     } finally {
//       setLoading(false);
//     }
//   }, [ownerId]);

//   useEffect(() => {
//     if (sessionLoading) return;

//     if (!ownerId) {
//       setLoading(false);
//       setProfile(null);
//       return;
//     }

//     loadProfile();
//   }, [ownerId, sessionLoading, loadProfile]);

//   // ========================================
//   // UPDATE PROFILE FIELDS
//   // ========================================

//   const updateField = <K extends keyof OwnerProfile>(
//     key: K,
//     value: OwnerProfile[K]
//   ) => {
//     setProfile((previous) =>
//       previous
//         ? {
//             ...previous,
//             [key]: value,
//           }
//         : previous
//     );

//     setSuccess("");
//   };

//   // ========================================
//   // UPDATE DELIVERY ADDRESS
//   // ========================================

//   const updateAddress = (
//     key: keyof OwnerProfile["deliveryAddress"],
//     value: string
//   ) => {
//     setProfile((previous) =>
//       previous
//         ? {
//             ...previous,
//             deliveryAddress: {
//               ...previous.deliveryAddress,
//               [key]: value,
//             },
//           }
//         : previous
//     );

//     setSuccess("");
//   };

//   // ========================================
//   // VALIDATE PROFILE
//   // ========================================

//   const validateProfile = () => {
//     if (!profile) return "Profile is not available.";

//     if (profile.name.trim().length < 3) {
//       return "Your name must contain at least 3 characters.";
//     }

//     if (
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
//         profile.email.trim()
//       )
//     ) {
//       return "Please enter a valid contact email.";
//     }

//     if (!profile.phone.trim()) {
//       return "Please enter your phone number.";
//     }

//     if (profile.avatarUrl.trim()) {
//       try {
//         const url = new URL(profile.avatarUrl.trim());

//         if (!["http:", "https:"].includes(url.protocol)) {
//           return "Please enter a valid HTTP or HTTPS avatar URL.";
//         }
//       } catch {
//         return "Please enter a valid avatar image URL.";
//       }
//     }

//     return null;
//   };

//   // ========================================
//   // SAVE PROFILE
//   // ========================================

//   const handleSubmit = async (
//     event: FormEvent<HTMLFormElement>
//   ) => {
//     event.preventDefault();

//     if (!profile || !ownerId) return;

//     setError("");
//     setSuccess("");

//     const validationError = validateProfile();

//     if (validationError) {
//       setError(validationError);
//       return;
//     }

//     try {
//       setSaving(true);

//       const result = await updateOwnerProfile(FormData)

//       // const result = await updateOwnerProfile(ownerId, {
//       //   name: profile.name.trim(),
//       //   email: profile.email.trim(),
//       //   phone: profile.phone.trim(),
//       //   avatarUrl: profile.avatarUrl.trim(),
//       //   businessName: profile.businessName.trim(),
//       //   businessDescription: profile.businessDescription.trim(),
//       //   businessPhone: profile.businessPhone.trim(),
//       //   businessLocation: profile.businessLocation.trim(),
//       //   deliveryAddress: {
//       //     street: profile.deliveryAddress.street.trim(),
//       //     city: profile.deliveryAddress.city.trim(),
//       //     district: profile.deliveryAddress.district.trim(),
//       //     postalCode: profile.deliveryAddress.postalCode.trim(),
//       //     instructions: profile.deliveryAddress.instructions.trim(),
//       //   },
//       // });

//       const defaults = createEmptyProfile(ownerId);

//       setProfile({
//         ...defaults,
//         ...result.data,
//         deliveryAddress: {
//           ...defaults.deliveryAddress,
//           ...(result.data?.deliveryAddress || {}),
//         },
//       });

//       setSuccess(
//         result.message || "Your profile has been updated successfully."
//       );
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to save your profile."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ========================================
//   // LOADING
//   // ========================================

//   if (sessionLoading || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <div className="text-center">
//           <Loader2
//             className="mx-auto animate-spin text-blue-600"
//             size={34}
//           />

//           <p className="mt-3 text-sm text-gray-500">
//             Loading your owner profile...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ========================================
//   // AUTHENTICATION CHECK
//   // ========================================

//   if (!ownerId) {
//     return (
//       <div className="m-6 rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
//         <AlertCircle
//           className="mx-auto text-amber-600"
//           size={30}
//         />

//         <h2 className="mt-3 font-bold text-gray-900">
//           Authentication required
//         </h2>

//         <p className="mt-2 text-sm text-gray-600">
//           Please log in to manage your owner profile.
//         </p>
//       </div>
//     );
//   }

//   // ========================================
//   // PROFILE ERROR
//   // ========================================

//   if (!profile) {
//     return (
//       <div className="mx-auto max-w-2xl px-5 py-16 text-center">
//         <AlertCircle
//           className="mx-auto text-rose-500"
//           size={32}
//         />

//         <h2 className="mt-3 text-lg font-bold text-gray-900">
//           Unable to load your profile
//         </h2>

//         <p className="mt-2 text-sm text-gray-500">
//           {error || "Please try again."}
//         </p>

//         <button
//           type="button"
//           onClick={loadProfile}
//           className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
//         >
//           <RefreshCw size={16} />
//           Try Again
//         </button>
//       </div>
//     );
//   }

//   // ========================================
//   // MAIN UI
//   // ========================================

//   return (
//     <div className="min-h-screen bg-gray-50/70 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-6xl space-y-7">

//         {/* PAGE HEADING */}

//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
//               <UserRound size={16} />
//               <span>Owner Dashboard</span>
//               <ChevronRight size={14} />
//               <span className="text-blue-600">Profile</span>
//             </div>

//             <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
//               Owner Profile
//             </h1>

//             <p className="mt-2 text-sm text-gray-500">
//               Manage your personal details, business information,
//               and equipment delivery address.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={loadProfile}
//             disabled={saving || loading}
//             className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-50"
//           >
//             <RefreshCw size={16} />
//             Reload Profile
//           </button>
//         </div>

//         {/* PROFILE OVERVIEW */}

//         <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
//           <div className="h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 sm:h-36" />

//           <div className="px-5 pb-6 sm:px-8">
//             <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">

//               <div className="flex items-end gap-4">
//                 <OwnerAvatar
//                   name={profile.name}
//                   image={profile.avatarUrl}
//                 />

//                 <div className="min-w-0 pb-1">
//                   <h2 className="truncate text-xl font-bold text-gray-900">
//                     {profile.name || "Owner Name"}
//                   </h2>

//                   <p className="mt-1 truncate text-sm text-gray-500">
//                     {profile.email || "Add your contact email"}
//                   </p>

//                   <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
//                     <ShieldCheck size={15} />
//                     Owner Account
//                   </div>
//                 </div>
//               </div>

//               <div className="w-full max-w-xs pb-1 sm:w-64">
//                 <div className="mb-2 flex justify-between text-xs">
//                   <span className="font-semibold text-gray-600">
//                     Profile Completion
//                   </span>

//                   <span className="font-bold text-blue-600">
//                     {completion}%
//                   </span>
//                 </div>

//                 <div className="h-2 overflow-hidden rounded-full bg-gray-100">
//                   <div
//                     className="h-full rounded-full bg-blue-600 transition-all duration-500"
//                     style={{
//                       width: `${completion}%`,
//                     }}
//                   />
//                 </div>

//                 <p className="mt-2 text-xs text-gray-400">
//                   Complete your details to build customer confidence.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ERROR MESSAGE */}

//         {error && (
//           <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
//             <AlertCircle
//               size={19}
//               className="mt-0.5 shrink-0"
//             />
//             <p>{error}</p>
//           </div>
//         )}

//         {/* SUCCESS MESSAGE */}

//         {success && (
//           <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
//             <CheckCircle2
//               size={19}
//               className="mt-0.5 shrink-0"
//             />
//             <p>{success}</p>
//           </div>
//         )}

//         {/* PROFILE FORM */}

//         <form
//           onSubmit={handleSubmit}
//           className="space-y-6"
//         >

//           {/* PERSONAL INFORMATION */}

//           <Section
//             icon={UserRound}
//             title="Personal Information"
//             description="Your personal contact information and profile picture."
//           >
//             <Field
//               label="Full Name"
//               value={profile.name}
//               onChange={(value) => updateField("name", value)}
//               placeholder="Enter your full name"
//               required
//             />

//             <Field
//               label="Contact Email"
//               value={profile.email}
//               onChange={(value) => updateField("email", value)}
//               placeholder="you@example.com"
//               type="email"
//               required
//               hint="This is your profile contact email, not your login email."
//             />

//             <Field
//               label="Phone Number"
//               value={profile.phone}
//               onChange={(value) => updateField("phone", value)}
//               placeholder="+880 1XXXXXXXXX"
//               type="tel"
//               required
//             />

//             <Field
//               label="Avatar Image URL"
//               value={profile.avatarUrl}
//               onChange={(value) => updateField("avatarUrl", value)}
//               placeholder="https://example.com/avatar.jpg"
//               hint="Use a publicly accessible image URL."
//             />

//             {profile.avatarUrl && (
//               <div className="sm:col-span-2">
//                 <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
//                   <OwnerAvatar
//                     name={profile.name}
//                     image={profile.avatarUrl}
//                   />

//                   <div>
//                     <p className="text-sm font-semibold text-gray-800">
//                       Avatar Preview
//                     </p>

//                     <p className="mt-1 text-xs text-gray-500">
//                       This image will appear on your owner profile.
//                     </p>
//                   </div>

//                   <ImageIcon
//                     className="ml-auto text-gray-400"
//                     size={20}
//                   />
//                 </div>
//               </div>
//             )}
//           </Section>

//           {/* BUSINESS INFORMATION */}

//           <Section
//             icon={Building2}
//             title="Business Information"
//             description="Information customers can use to identify and contact your rental business."
//           >
//             <Field
//               label="Business / Company Name"
//               value={profile.businessName}
//               onChange={(value) => updateField("businessName", value)}
//               placeholder="Enter your business name"
//             />

//             <Field
//               label="Business Phone Number"
//               value={profile.businessPhone}
//               onChange={(value) => updateField("businessPhone", value)}
//               placeholder="+880 1XXXXXXXXX"
//               type="tel"
//             />

//             <div className="sm:col-span-2">
//               <Field
//                 label="Business Location"
//                 value={profile.businessLocation}
//                 onChange={(value) =>
//                   updateField("businessLocation", value)
//                 }
//                 placeholder="Example: Agrabad, Chattogram"
//               />
//             </div>

//             <div className="sm:col-span-2">
//               <TextAreaField
//                 label="Business Description"
//                 value={profile.businessDescription}
//                 onChange={(value) =>
//                   updateField("businessDescription", value)
//                 }
//                 placeholder="Describe your rental business, equipment services, and operating areas..."
//                 rows={4}
//               />
//             </div>
//           </Section>

//           {/* DELIVERY ADDRESS */}

//           <Section
//             icon={MapPin}
//             title="Default Delivery Address"
//             description="The primary address associated with your equipment rental operations."
//           >
//             <div className="sm:col-span-2">
//               <Field
//                 label="Street / House Address"
//                 value={profile.deliveryAddress.street}
//                 onChange={(value) =>
//                   updateAddress("street", value)
//                 }
//                 placeholder="House number, road, area..."
//               />
//             </div>

//             <Field
//               label="City"
//               value={profile.deliveryAddress.city}
//               onChange={(value) =>
//                 updateAddress("city", value)
//               }
//               placeholder="Chattogram"
//             />

//             <Field
//               label="District"
//               value={profile.deliveryAddress.district}
//               onChange={(value) =>
//                 updateAddress("district", value)
//               }
//               placeholder="Chattogram"
//             />

//             <Field
//               label="Postal Code"
//               value={profile.deliveryAddress.postalCode}
//               onChange={(value) =>
//                 updateAddress("postalCode", value)
//               }
//               placeholder="4000"
//             />

//             <div className="sm:col-span-2">
//               <TextAreaField
//                 label="Additional Delivery Instructions"
//                 value={profile.deliveryAddress.instructions}
//                 onChange={(value) =>
//                   updateAddress("instructions", value)
//                 }
//                 placeholder="Landmark, preferred delivery instructions, or other helpful details..."
//                 rows={3}
//               />
//             </div>
//           </Section>

//           {/* ACCOUNT INFORMATION */}

//           <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
//             <div className="flex items-center gap-3">
//               <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
//                 <ShieldCheck size={20} />
//               </div>

//               <div>
//                 <h2 className="font-bold text-gray-900">
//                   Account Information
//                 </h2>

//                 <p className="mt-1 text-sm text-gray-500">
//                   Basic information about your owner account.
//                 </p>
//               </div>
//             </div>

//             <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-xs font-medium text-gray-500">
//                   Account Type
//                 </p>

//                 <p className="mt-2 flex items-center gap-2 font-semibold text-gray-800">
//                   <Store
//                     size={17}
//                     className="text-blue-600"
//                   />
//                   Equipment Owner
//                 </p>
//               </div>

//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-xs font-medium text-gray-500">
//                   Profile Last Updated
//                 </p>

//                 <p className="mt-2 flex items-center gap-2 font-semibold text-gray-800">
//                   <Clock3
//                     size={17}
//                     className="text-blue-600"
//                   />

//                   {profile.updatedAt
//                     ? new Date(profile.updatedAt).toLocaleDateString()
//                     : "Not available"}
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* SAVE ACTIONS */}

//           <div className="sticky bottom-3 z-10 flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:px-6">
//             <p className="text-xs text-gray-500">
//               Review your information before saving your changes.
//             </p>

//             <div className="flex flex-col-reverse gap-2 sm:flex-row">
//               <button
//                 type="button"
//                 onClick={loadProfile}
//                 disabled={saving || loading}
//                 className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
//               >
//                 Discard Changes
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {saving ? (
//                   <>
//                     <Loader2
//                       size={17}
//                       className="animate-spin"
//                     />
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <Save size={17} />
//                     Save Changes
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }



"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Image as ImageIcon,
  Loader2,
  MapPin,
  RefreshCw,
  Save,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

import {
  getOwnerProfile,
  updateOwnerProfile,
  type OwnerProfile,
} from "@/lib/api/owner";

// ==========================================
// DEFAULT PROFILE
// ==========================================

const createEmptyProfile = (ownerId: string): OwnerProfile => ({
  ownerId,
  name: "",
  email: "",
  phone: "",
  avatarUrl: "",
  businessName: "",
  businessDescription: "",
  businessPhone: "",
  businessLocation: "",
  deliveryAddress: {
    street: "",
    city: "",
    district: "",
    postalCode: "",
    instructions: "",
  },
});

// ==========================================
// REUSABLE INPUT
// ==========================================

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">
        {label}
        {required && (
          <span className="ml-1 text-rose-500">*</span>
        )}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      />

      {hint && (
        <p className="text-xs text-gray-400">{hint}</p>
      )}
    </div>
  );
}

// ==========================================
// REUSABLE TEXTAREA
// ==========================================

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      />
    </div>
  );
}

// ==========================================
// REUSABLE SECTION
// ==========================================

function Section({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof UserRound;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <Icon size={20} />
        </div>

        <div>
          <h2 className="font-bold text-gray-900">
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-2 sm:px-7">
        {children}
      </div>
    </section>
  );
}

// ==========================================
// AVATAR
// ==========================================

function OwnerAvatar({
  name,
  image,
}: {
  name: string;
  image: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [image]);

  return (
    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm sm:h-28 sm:w-28">
      {image && !imageFailed ? (
        <img
          src={image}
          alt="Owner profile"
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        name.trim().charAt(0).toUpperCase() || "O"
      )}
    </div>
  );
}

// ==========================================
// PROFILE COMPLETION
// ==========================================

function getCompletion(profile: OwnerProfile) {
  const fields = [
    profile.name,
    profile.email,
    profile.phone,
    profile.avatarUrl,
    profile.businessName,
    profile.businessDescription,
    profile.businessPhone,
    profile.businessLocation,
    profile.deliveryAddress.street,
    profile.deliveryAddress.city,
    profile.deliveryAddress.district,
    profile.deliveryAddress.postalCode,
  ];

  const completed = fields.filter(
    (value) =>
      typeof value === "string" &&
      value.trim().length > 0
  ).length;

  return Math.round((completed / fields.length) * 100);
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function OwnerProfilePage() {
  const {
    data: session,
    isPending: sessionLoading,
  } = authClient.useSession();

  const ownerId = session?.user?.id;

  const [profile, setProfile] = useState<OwnerProfile | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const completion = useMemo(
    () => (profile ? getCompletion(profile) : 0),
    [profile]
  );

  // ========================================
  // LOAD PROFILE
  // ========================================

  const loadProfile = useCallback(async () => {
    if (!ownerId) return;

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      // JWT is attached automatically by apiFetch.
      const result = await getOwnerProfile();

      const defaults = createEmptyProfile(ownerId);

      setProfile({
        ...defaults,
        ...result.data,
        deliveryAddress: {
          ...defaults.deliveryAddress,
          ...(result.data?.deliveryAddress || {}),
        },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your profile."
      );

      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [ownerId]);

  useEffect(() => {
    if (sessionLoading) return;

    if (!ownerId) {
      setLoading(false);
      setProfile(null);
      return;
    }

    loadProfile();
  }, [ownerId, sessionLoading, loadProfile]);

  // ========================================
  // UPDATE PROFILE FIELDS
  // ========================================

  const updateField = <K extends keyof OwnerProfile>(
    key: K,
    value: OwnerProfile[K]
  ) => {
    setProfile((previous) =>
      previous
        ? {
            ...previous,
            [key]: value,
          }
        : previous
    );

    setSuccess("");
  };

  // ========================================
  // UPDATE DELIVERY ADDRESS
  // ========================================

  const updateAddress = (
    key: keyof OwnerProfile["deliveryAddress"],
    value: string
  ) => {
    setProfile((previous) =>
      previous
        ? {
            ...previous,
            deliveryAddress: {
              ...previous.deliveryAddress,
              [key]: value,
            },
          }
        : previous
    );

    setSuccess("");
  };

  // ========================================
  // VALIDATE PROFILE
  // ========================================

  const validateProfile = () => {
    if (!profile) {
      return "Profile is not available.";
    }

    if (profile.name.trim().length < 3) {
      return "Your name must contain at least 3 characters.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        profile.email.trim()
      )
    ) {
      return "Please enter a valid contact email.";
    }

    if (!profile.phone.trim()) {
      return "Please enter your phone number.";
    }

    if (profile.avatarUrl.trim()) {
      try {
        const url = new URL(profile.avatarUrl.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          return "Please enter a valid HTTP or HTTPS avatar URL.";
        }
      } catch {
        return "Please enter a valid avatar image URL.";
      }
    }

    return null;
  };

  // ========================================
  // SAVE PROFILE
  // ========================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!profile || !ownerId) return;

    setError("");
    setSuccess("");

    const validationError = validateProfile();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);

      const profileData = {
        name: profile.name.trim(),
        email: profile.email.trim(),
        phone: profile.phone.trim(),
        avatarUrl: profile.avatarUrl.trim(),
        businessName: profile.businessName.trim(),
        businessDescription: profile.businessDescription.trim(),
        businessPhone: profile.businessPhone.trim(),
        businessLocation: profile.businessLocation.trim(),

        deliveryAddress: {
          street: profile.deliveryAddress.street.trim(),
          city: profile.deliveryAddress.city.trim(),
          district: profile.deliveryAddress.district.trim(),
          postalCode: profile.deliveryAddress.postalCode.trim(),
          instructions: profile.deliveryAddress.instructions.trim(),
        },
      };

      // JWT is attached automatically by apiFetch.
      const result = await updateOwnerProfile(profileData);

      const defaults = createEmptyProfile(ownerId);

      setProfile({
        ...defaults,
        ...result.data,
        deliveryAddress: {
          ...defaults.deliveryAddress,
          ...(result.data?.deliveryAddress || {}),
        },
      });

      setSuccess(
        result.message ||
          "Your profile has been updated successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // LOADING
  // ========================================

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2
            className="mx-auto animate-spin text-blue-600"
            size={34}
          />

          <p className="mt-3 text-sm text-gray-500">
            Loading your owner profile...
          </p>
        </div>
      </div>
    );
  }

  // ========================================
  // AUTHENTICATION CHECK
  // ========================================

  if (!ownerId) {
    return (
      <div className="m-6 rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
        <AlertCircle
          className="mx-auto text-amber-600"
          size={30}
        />

        <h2 className="mt-3 font-bold text-gray-900">
          Authentication required
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Please log in to manage your owner profile.
        </p>
      </div>
    );
  }

  // ========================================
  // PROFILE ERROR
  // ========================================

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 text-center">
        <AlertCircle
          className="mx-auto text-rose-500"
          size={32}
        />

        <h2 className="mt-3 text-lg font-bold text-gray-900">
          Unable to load your profile
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "Please try again."}
        </p>

        <button
          type="button"
          onClick={loadProfile}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="min-h-screen bg-gray-50/70 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* PAGE HEADING */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <UserRound size={16} />
              <span>Owner Dashboard</span>
              <ChevronRight size={14} />
              <span className="text-blue-600">Profile</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Owner Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal details, business information,
              and equipment delivery address.
            </p>
          </div>

          <button
            type="button"
            onClick={loadProfile}
            disabled={saving || loading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Reload Profile
          </button>
        </div>

        {/* PROFILE OVERVIEW */}

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 sm:h-36" />

          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex items-end gap-4">
                <OwnerAvatar
                  name={profile.name}
                  image={profile.avatarUrl}
                />

                <div className="min-w-0 pb-1">
                  <h2 className="truncate text-xl font-bold text-gray-900">
                    {profile.name || "Owner Name"}
                  </h2>

                  <p className="mt-1 truncate text-sm text-gray-500">
                    {profile.email || "Add your contact email"}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <ShieldCheck size={15} />
                    Owner Account
                  </div>
                </div>
              </div>

              <div className="w-full max-w-xs pb-1 sm:w-64">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-semibold text-gray-600">
                    Profile Completion
                  </span>

                  <span className="font-bold text-blue-600">
                    {completion}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-500"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Complete your details to build customer confidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* SUCCESS MESSAGE */}

        {success && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            <p>{success}</p>
          </div>
        )}

        {/* PROFILE FORM */}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* PERSONAL INFORMATION */}

          <Section
            icon={UserRound}
            title="Personal Information"
            description="Your personal contact information and profile picture."
          >
            <Field
              label="Full Name"
              value={profile.name}
              onChange={(value) => updateField("name", value)}
              placeholder="Enter your full name"
              required
            />

            <Field
              label="Contact Email"
              value={profile.email}
              onChange={(value) => updateField("email", value)}
              placeholder="you@example.com"
              type="email"
              required
              hint="This is your profile contact email, not your login email."
            />

            <Field
              label="Phone Number"
              value={profile.phone}
              onChange={(value) => updateField("phone", value)}
              placeholder="+880 1XXXXXXXXX"
              type="tel"
              required
            />

            <Field
              label="Avatar Image URL"
              value={profile.avatarUrl}
              onChange={(value) => updateField("avatarUrl", value)}
              placeholder="https://example.com/avatar.jpg"
              hint="Use a publicly accessible image URL."
            />

            {profile.avatarUrl && (
              <div className="sm:col-span-2">
                <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <OwnerAvatar
                    name={profile.name}
                    image={profile.avatarUrl}
                  />

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Avatar Preview
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      This image will appear on your owner profile.
                    </p>
                  </div>

                  <ImageIcon className="ml-auto text-gray-400" size={20} />
                </div>
              </div>
            )}
          </Section>

          {/* BUSINESS INFORMATION */}

          <Section
            icon={Building2}
            title="Business Information"
            description="Information customers can use to identify and contact your rental business."
          >
            <Field
              label="Business / Company Name"
              value={profile.businessName}
              onChange={(value) => updateField("businessName", value)}
              placeholder="Enter your business name"
            />

            <Field
              label="Business Phone Number"
              value={profile.businessPhone}
              onChange={(value) => updateField("businessPhone", value)}
              placeholder="+880 1XXXXXXXXX"
              type="tel"
            />

            <div className="sm:col-span-2">
              <Field
                label="Business Location"
                value={profile.businessLocation}
                onChange={(value) => updateField("businessLocation", value)}
                placeholder="Example: Agrabad, Chattogram"
              />
            </div>

            <div className="sm:col-span-2">
              <TextAreaField
                label="Business Description"
                value={profile.businessDescription}
                onChange={(value) => updateField("businessDescription", value)}
                placeholder="Describe your rental business, equipment services, and operating areas..."
                rows={4}
              />
            </div>
          </Section>

          {/* DELIVERY ADDRESS */}

          <Section
            icon={MapPin}
            title="Default Delivery Address"
            description="The primary address associated with your equipment rental operations."
          >
            <div className="sm:col-span-2">
              <Field
                label="Street / House Address"
                value={profile.deliveryAddress.street}
                onChange={(value) => updateAddress("street", value)}
                placeholder="House number, road, area..."
              />
            </div>

            <Field
              label="City"
              value={profile.deliveryAddress.city}
              onChange={(value) => updateAddress("city", value)}
              placeholder="Chattogram"
            />

            <Field
              label="District"
              value={profile.deliveryAddress.district}
              onChange={(value) => updateAddress("district", value)}
              placeholder="Chattogram"
            />

            <Field
              label="Postal Code"
              value={profile.deliveryAddress.postalCode}
              onChange={(value) => updateAddress("postalCode", value)}
              placeholder="4000"
            />

            <div className="sm:col-span-2">
              <TextAreaField
                label="Additional Delivery Instructions"
                value={profile.deliveryAddress.instructions}
                onChange={(value) => updateAddress("instructions", value)}
                placeholder="Landmark, preferred delivery instructions, or other helpful details..."
                rows={3}
              />
            </div>
          </Section>

          {/* ACCOUNT INFORMATION */}

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Account Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Basic information about your owner account.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-medium text-gray-500">
                  Account Type
                </p>

                <p className="mt-2 flex items-center gap-2 font-semibold text-gray-800">
                  <Store size={17} className="text-blue-600" />
                  Equipment Owner
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-medium text-gray-500">
                  Profile Last Updated
                </p>

                <p className="mt-2 flex items-center gap-2 font-semibold text-gray-800">
                  <Clock3 size={17} className="text-blue-600" />

                  {profile.updatedAt
                    ? new Date(profile.updatedAt).toLocaleDateString()
                    : "Not available"}
                </p>
              </div>
            </div>
          </section>

          {/* SAVE ACTIONS */}

          <div className="sticky bottom-3 z-10 flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:px-6">
            <p className="text-xs text-gray-500">
              Review your information before saving your changes.
            </p>

            <div className="flex flex-col-reverse gap-2 sm:flex-row">
              <button
                type="button"
                onClick={loadProfile}
                disabled={saving || loading}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Discard Changes
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
