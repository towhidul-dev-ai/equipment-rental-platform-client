
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Upload,
//   ImagePlus,
//   Loader2,
//   PackagePlus,
//   X,
// } from "lucide-react";
// import { toast } from "sonner";
// // import { addEquipment } from "@/lib/api/owner";
// import { authClient } from "@/lib/auth-client";
// import { addEquipment } from "@/lib/api/owner";

// const categories = [
//   "Construction",
//   "Agriculture",
//   "Transportation",
//   "Industrial",
//   "Tools",
//   "Electronics",
//   "Event Equipment",
//   "Cleaning Equipment",
//   "Other",
// ];

// const AddEquipmentPage = () => {
//   const router = useRouter();
//   const { data: session, isPending } = authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     category: "",
//     location: "",
//     price: "",
//     rentalType: "daily",
//     quantity: "1",
//     condition: "good",
//     brand: "",
//     model: "",
//     image: "",
//     terms: "",
//   });

//   const [uploading, setUploading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Upload image to imgbb
//   const handleImageUpload = async (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       toast.error("Please select an image file");
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("Image must be smaller than 5MB");
//       return;
//     }

//     const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

//     if (!apiKey) {
//       toast.error("Image upload configuration is missing");
//       return;
//     }

//     setUploading(true);

//     try {
//       const body = new FormData();
//       body.append("image", file);

//       const res = await fetch(
//         `https://api.imgbb.com/1/upload?key=${apiKey}`,
//         {
//           method: "POST",
//           body,
//         }
//       );

//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         throw new Error("Image upload failed");
//       }

//       setFormData((prev) => ({
//         ...prev,
//         image: data.data.url,
//       }));

//       toast.success("Image uploaded successfully");
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to upload image");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // Add equipment
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     if (!ownerId) {
//       toast.error("Please sign in to continue");
//       return;
//     }

//     if (!formData.image) {
//       toast.error("Please upload an equipment image");
//       return;
//     }

//     if (Number(formData.price) <= 0) {
//       toast.error("Rental price must be greater than zero");
//       return;
//     }

//     if (Number(formData.quantity) < 1) {
//       toast.error("Quantity must be at least 1");
//       return;
//     }

//     setSubmitting(true);

//     try {
//       await addEquipment(ownerId, {
//         ...formData,
//         price: Number(formData.price),
//         quantity: Number(formData.quantity),
//         rentalType: formData.rentalType as
//           | "daily"
//           | "weekly"
//           | "monthly",
//         condition: formData.condition as
//           | "new"
//           | "like-new"
//           | "good"
//           | "fair",
//         ownerId,
//       });

//       toast.success("Equipment submitted for review");

//       router.push("/owner/dashboard/my-equipment");
//     } catch (error) {
//       console.error(error);
//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Failed to add equipment"
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (isPending) {
//     return (
//       <div className="flex min-h-[50vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-green-700" />
//       </div>
//     );
//   }

//   if (!ownerId) {
//     return (
//       <div className="p-8 text-center">
//         <p>Please sign in to add equipment.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
//       <div className="mx-auto max-w-5xl space-y-6">

//         {/* Header */}
//         <div className="space-y-4">
//           <Link
//             href="/owner/dashboard"
//             className="inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Dashboard
//           </Link>

//           <div>
//             <div className="mb-2 flex items-center gap-2 text-green-700">
//               <PackagePlus className="h-5 w-5" />
//               <span className="text-sm font-semibold">
//                 OWNER WORKSPACE
//               </span>
//             </div>

//             <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//               Add New Equipment
//             </h1>

//             <p className="mt-2 text-sm text-gray-500 sm:text-base">
//               Create an equipment listing and submit it for review.
//             </p>
//           </div>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">

//           {/* Basic Information */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Basic Information
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Provide the equipment name and description.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-2">
//               <div className="md:col-span-2">
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Equipment Name *
//                 </label>

//                 <input
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="e.g. Professional Excavator"
//                   required
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               <div className="md:col-span-2">
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Description *
//                 </label>

//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={5}
//                   required
//                   placeholder="Describe your equipment, features and use cases..."
//                   className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Category *
//                 </label>

//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="">Select category</option>
//                   {categories.map((category) => (
//                     <option key={category} value={category}>
//                       {category}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Location *
//                 </label>

//                 <input
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   required
//                   placeholder="City, area or address"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Pricing */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Pricing & Availability
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Set the rental rate and available quantity.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-3">
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Rental Price (BDT) *
//                 </label>

//                 <input
//                   name="price"
//                   type="number"
//                   min="1"
//                   value={formData.price}
//                   onChange={handleChange}
//                   required
//                   placeholder="5000"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Rental Type *
//                 </label>

//                 <select
//                   name="rentalType"
//                   value={formData.rentalType}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="daily">Daily</option>
//                   <option value="weekly">Weekly</option>
//                   <option value="monthly">Monthly</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Available Quantity *
//                 </label>

//                 <input
//                   name="quantity"
//                   type="number"
//                   min="1"
//                   step="1"
//                   value={formData.quantity}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Equipment Details */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Equipment Details
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Additional information about the equipment.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-3">
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Condition *
//                 </label>

//                 <select
//                   name="condition"
//                   value={formData.condition}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="new">New</option>
//                   <option value="like-new">Like New</option>
//                   <option value="good">Good</option>
//                   <option value="fair">Fair</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Brand
//                 </label>

//                 <input
//                   name="brand"
//                   value={formData.brand}
//                   onChange={handleChange}
//                   placeholder="Equipment brand"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Model
//                 </label>

//                 <input
//                   name="model"
//                   value={formData.model}
//                   onChange={handleChange}
//                   placeholder="Model number"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Image Upload */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Equipment Image
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Upload a clear image of your equipment.
//               </p>
//             </div>

//             <div className="space-y-4">
//               {formData.image ? (
//                 <div className="relative max-w-sm overflow-hidden rounded-xl border">
//                   <img
//                     src={formData.image}
//                     alt="Equipment preview"
//                     className="h-64 w-full object-cover"
//                   />

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setFormData((prev) => ({
//                         ...prev,
//                         image: "",
//                       }))
//                     }
//                     className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow hover:bg-red-50"
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               ) : (
//                 <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 transition hover:border-green-600 hover:bg-green-50">
//                   <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
//                     <ImagePlus className="h-7 w-7" />
//                   </div>

//                   <span className="font-semibold text-gray-800">
//                     Upload equipment image
//                   </span>

//                   <span className="mt-2 text-center text-sm text-gray-500">
//                     PNG, JPG or WEBP · Maximum 5MB
//                   </span>

//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageUpload}
//                     className="hidden"
//                   />
//                 </label>
//               )}

//               {uploading && (
//                 <div className="flex items-center gap-2 text-sm text-green-700">
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                   Uploading image...
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Rental Terms */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Rental Terms & Conditions
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Optional conditions renters should follow.
//               </p>
//             </div>

//             <textarea
//               name="terms"
//               value={formData.terms}
//               onChange={handleChange}
//               rows={4}
//               placeholder="Enter your rental conditions, delivery rules or usage instructions..."
//               className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//             />
//           </div>

//           {/* Submission */}
//           <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//             <Link
//               href="/dashboard/owner/my-equipment"
//               className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
//             >
//               Cancel
//             </Link>

//             <button
//               type="submit"
//               disabled={submitting || uploading}
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {submitting ? (
//                 <>
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                   Submitting...
//                 </>
//               ) : (
//                 <>
//                   <Upload className="h-4 w-4" />
//                   Submit Equipment
//                 </>
//               )}
//             </button>
//           </div>

//           <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
//             <strong>Review process:</strong> Your listing will be
//             submitted with Pending status. It will become publicly
//             available after approval.
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddEquipmentPage;



// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Upload,
//   ImagePlus,
//   Loader2,
//   PackagePlus,
//   X,
//   MapPin,
// } from "lucide-react";
// import { toast } from "sonner";
// import { authClient } from "@/lib/auth-client";
// import { addEquipment } from "@/lib/api/owner";

// const categories = [
//   "Construction",
//   "Agriculture",
//   "Transportation",
//   "Industrial",
//   "Tools",
//   "Electronics",
//   "Event Equipment",
//   "Cleaning Equipment",
//   "Other",
// ];

// const locations = [
//   "Chattogram",
//   "Dhaka",
//   "Cox's Bazar",
//   "Sylhet",
//   "Khulna",
//   "Rajshahi",
//   "Barishal",
//   "Rangpur",
//   "Cumilla",
//   "Mymensingh",
//   "Narayanganj",
//   "Gazipur",
//   "Bogura",
//   "Jessore",
//   "Other",
// ];

// const AddEquipmentPage = () => {
//   const router = useRouter();
//   const { data: session, isPending } = authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     category: "",
//     location: "",
//     price: "",
//     rentalType: "daily",
//     quantity: "1",
//     condition: "good",
//     brand: "",
//     model: "",
//     image: "",
//     terms: "",
//   });

//   const [additionalImageUrls, setAdditionalImageUrls] = useState("");

//   const [uploading, setUploading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   // Handle form field changes
//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Upload main image to ImgBB
//   const handleImageUpload = async (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = e.target.files?.[0];

//     // Allow selecting the same file again
//     e.target.value = "";

//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       toast.error("Please select an image file");
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("Image must be smaller than 5MB");
//       return;
//     }

//     const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

//     if (!apiKey) {
//       toast.error("Image upload configuration is missing");
//       return;
//     }

//     setUploading(true);

//     try {
//       const body = new FormData();
//       body.append("image", file);

//       const res = await fetch(
//         `https://api.imgbb.com/1/upload?key=${apiKey}`,
//         {
//           method: "POST",
//           body,
//         }
//       );

//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         throw new Error(
//           data.error?.message || "Image upload failed"
//         );
//       }

//       setFormData((prev) => ({
//         ...prev,
//         image: data.data.url,
//       }));

//       toast.success("Image uploaded successfully");
//     } catch (error) {
//       console.error("ImgBB upload error:", error);

//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Failed to upload image"
//       );
//     } finally {
//       setUploading(false);
//     }
//   };

//   // Remove uploaded main image
//   const handleRemoveImage = () => {
//     setFormData((prev) => ({
//       ...prev,
//       image: "",
//     }));
//   };

//   // Submit equipment
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     if (!ownerId) {
//       toast.error("Please sign in to continue");
//       return;
//     }

//     if (!formData.image) {
//       toast.error("Please upload a main equipment image");
//       return;
//     }

//     if (!formData.category) {
//       toast.error("Please select an equipment category");
//       return;
//     }

//     if (!formData.location) {
//       toast.error("Please select an equipment location");
//       return;
//     }

//     if (Number(formData.price) <= 0) {
//       toast.error("Rental price must be greater than zero");
//       return;
//     }

//     if (Number(formData.quantity) < 1) {
//       toast.error("Quantity must be at least 1");
//       return;
//     }

//     // Convert textarea lines into an array of image URLs
//     const additionalImages = additionalImageUrls
//       .split("\n")
//       .map((url) => url.trim())
//       .filter((url) => url.length > 0);

//     // Validate manually added URLs
//     const invalidUrls = additionalImages.filter((url) => {
//       try {
//         const parsedUrl = new URL(url);
//         return (
//           parsedUrl.protocol !== "http:" &&
//           parsedUrl.protocol !== "https:"
//         );
//       } catch {
//         return true;
//       }
//     });

//     if (invalidUrls.length > 0) {
//       toast.error("Please enter valid image URLs");
//       return;
//     }

//     setSubmitting(true);

//     try {
//       await addEquipment(ownerId, {
//         ...formData,
//         price: Number(formData.price),
//         quantity: Number(formData.quantity),
//         rentalType: formData.rentalType as
//           | "daily"
//           | "weekly"
//           | "monthly",
//         condition: formData.condition as
//           | "new"
//           | "like-new"
//           | "good"
//           | "fair",
//         additionalImages,
//         ownerId,
//       });

//       toast.success("Equipment submitted for review");

//       router.push("/dashboard/owner/my-equipment");
//     } catch (error) {
//       console.error("Add equipment error:", error);

//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Failed to add equipment"
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Loading session
//   if (isPending) {
//     return (
//       <div className="flex min-h-[50vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-green-700" />
//       </div>
//     );
//   }

//   // User not authenticated
//   if (!ownerId) {
//     return (
//       <div className="flex min-h-[50vh] items-center justify-center p-8">
//         <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
//           <h2 className="text-xl font-bold text-gray-900">
//             Authentication Required
//           </h2>

//           <p className="mt-2 text-gray-500">
//             Please sign in to add your equipment.
//           </p>

//           <Link
//             href="/signin"
//             className="mt-5 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white hover:bg-green-700"
//           >
//             Sign In
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
//       <div className="mx-auto max-w-5xl space-y-6">

//         {/* Header */}
//         <div className="space-y-4">
//           <Link
//             href="/dashboard/owner"
//             className="inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Dashboard
//           </Link>

//           <div>
//             <div className="mb-2 flex items-center gap-2 text-green-700">
//               <PackagePlus className="h-5 w-5" />

//               <span className="text-sm font-semibold">
//                 OWNER WORKSPACE
//               </span>
//             </div>

//             <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//               Add New Equipment
//             </h1>

//             <p className="mt-2 text-sm text-gray-500 sm:text-base">
//               Create an equipment listing and submit it for review.
//             </p>
//           </div>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">

//           {/* Basic Information */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Basic Information
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Provide the equipment name and description.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-2">

//               {/* Equipment Name */}
//               <div className="md:col-span-2">
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Equipment Name *
//                 </label>

//                 <input
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="e.g. Professional Excavator"
//                   required
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               {/* Description */}
//               <div className="md:col-span-2">
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Description *
//                 </label>

//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={5}
//                   required
//                   placeholder="Describe your equipment, features and use cases..."
//                   className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               {/* Category */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Category *
//                 </label>

//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="">Select category</option>

//                   {categories.map((category) => (
//                     <option key={category} value={category}>
//                       {category}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Location */}
//               <div>
//                 <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
//                   <MapPin className="h-4 w-4 text-green-700" />
//                   Location *
//                 </label>

//                 <select
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="">Select location</option>

//                   {locations.map((location) => (
//                     <option key={location} value={location}>
//                       {location}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//             </div>
//           </div>

//           {/* Pricing & Availability */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Pricing & Availability
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Set the rental rate and available quantity.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-3">

//               {/* Rental Price */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Rental Price (BDT) *
//                 </label>

//                 <input
//                   name="price"
//                   type="number"
//                   min="1"
//                   value={formData.price}
//                   onChange={handleChange}
//                   required
//                   placeholder="5000"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               {/* Rental Type */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Rental Type *
//                 </label>

//                 <select
//                   name="rentalType"
//                   value={formData.rentalType}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="daily">Daily</option>
//                   <option value="weekly">Weekly</option>
//                   <option value="monthly">Monthly</option>
//                 </select>
//               </div>

//               {/* Quantity */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Available Quantity *
//                 </label>

//                 <input
//                   name="quantity"
//                   type="number"
//                   min="1"
//                   step="1"
//                   value={formData.quantity}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//             </div>
//           </div>

//           {/* Equipment Details */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Equipment Details
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Additional information about the equipment.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-3">

//               {/* Condition */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Condition *
//                 </label>

//                 <select
//                   name="condition"
//                   value={formData.condition}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 >
//                   <option value="new">New</option>
//                   <option value="like-new">Like New</option>
//                   <option value="good">Good</option>
//                   <option value="fair">Fair</option>
//                 </select>
//               </div>

//               {/* Brand */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Brand
//                 </label>

//                 <input
//                   name="brand"
//                   value={formData.brand}
//                   onChange={handleChange}
//                   placeholder="Equipment brand"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//               {/* Model */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Model
//                 </label>

//                 <input
//                   name="model"
//                   value={formData.model}
//                   onChange={handleChange}
//                   placeholder="Model number"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />
//               </div>

//             </div>
//           </div>

//           {/* Image Upload */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Equipment Images
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Upload a main image and optionally add more image URLs.
//               </p>
//             </div>

//             <div className="space-y-4">

//               {/* Main image preview */}
//               {formData.image ? (
//                 <div className="relative max-w-sm overflow-hidden rounded-xl border">
//                   <img
//                     src={formData.image}
//                     alt="Equipment preview"
//                     className="h-64 w-full object-cover"
//                   />

//                   <button
//                     type="button"
//                     onClick={handleRemoveImage}
//                     aria-label="Remove uploaded image"
//                     className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
//                   >
//                     <X className="h-4 w-4" />
//                   </button>

//                   <div className="border-t bg-green-50 px-3 py-2 text-sm text-green-700">
//                     Main image uploaded successfully
//                   </div>
//                 </div>
//               ) : (
//                 <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 transition hover:border-green-600 hover:bg-green-50">
//                   <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
//                     <ImagePlus className="h-7 w-7" />
//                   </div>

//                   <span className="font-semibold text-gray-800">
//                     Upload main equipment image
//                   </span>

//                   <span className="mt-2 text-center text-sm text-gray-500">
//                     PNG, JPG or WEBP · Maximum 5MB
//                   </span>

//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageUpload}
//                     className="hidden"
//                   />
//                 </label>
//               )}

//               {/* Upload loading */}
//               {uploading && (
//                 <div className="flex items-center gap-2 text-sm text-green-700">
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                   Uploading image...
//                 </div>
//               )}

//               {/* Additional Image URLs */}
//               <div className="space-y-3 border-t pt-5">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Or add additional image URLs manually (one per line)
//                 </label>

//                 <textarea
//                   value={additionalImageUrls}
//                   onChange={(e) =>
//                     setAdditionalImageUrls(e.target.value)
//                   }
//                   rows={4}
//                   placeholder={`https://example.com/image-1.jpg\nhttps://example.com/image-2.jpg\nhttps://example.com/image-3.jpg`}
//                   className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
//                 />

//                 <p className="text-xs text-gray-500">
//                   Paste additional image URLs, one URL per line.
//                   These images will be saved with your equipment
//                   listing.
//                 </p>
//               </div>

//             </div>
//           </div>

//           {/* Rental Terms */}
//           <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
//             <div className="mb-6 border-b pb-4">
//               <h2 className="text-lg font-bold text-gray-900">
//                 Rental Terms & Conditions
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Optional conditions renters should follow.
//               </p>
//             </div>

//             <textarea
//               name="terms"
//               value={formData.terms}
//               onChange={handleChange}
//               rows={4}
//               placeholder="Enter your rental conditions, delivery rules or usage instructions..."
//               className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
//             />
//           </div>

//           {/* Submission */}
//           <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//             <Link
//               href="/dashboard/owner/my-equipment"
//               className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
//             >
//               Cancel
//             </Link>

//             <button
//               type="submit"
//               disabled={submitting || uploading}
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {submitting ? (
//                 <>
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                   Submitting...
//                 </>
//               ) : (
//                 <>
//                   <Upload className="h-4 w-4" />
//                   Submit Equipment
//                 </>
//               )}
//             </button>
//           </div>

//           {/* Review notice */}
//           <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
//             <strong>Review process:</strong> Your listing will be
//             submitted with Pending status. It will become publicly
//             available after approval.
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddEquipmentPage;



// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// import {
//   ArrowLeft,
//   ImagePlus,
//   X,
//   Loader2,
//   Package,
//   DollarSign,
//   FileText,
//   Link as LinkIcon,
// } from "lucide-react";

// import { toast } from "sonner";
// import { authClient } from "@/lib/auth-client";
// import { addEquipment } from "@/lib/api/owner";

// const categories = [
//   "Construction",
//   "Agriculture",
//   "Transportation",
//   "Industrial",
//   "Tools",
//   "Electronics",
//   "Event Equipment",
//   "Cleaning Equipment",
//   "Other",
// ];

// const locations = [
//   "Chattogram",
//   "Dhaka",
//   "Cox's Bazar",
//   "Sylhet",
//   "Khulna",
//   "Rajshahi",
//   "Barishal",
//   "Rangpur",
//   "Cumilla",
//   "Mymensingh",
//   "Narayanganj",
//   "Gazipur",
//   "Bogura",
//   "Jessore",
//   "Other",
// ];

// type FormData = {
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: string;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: string;
//   condition: "new" | "like-new" | "good" | "fair";
//   brand: string;
//   model: string;
//   image: string;
//   terms: string;
// };

// const initialFormData: FormData = {
//   name: "",
//   description: "",
//   category: "",
//   location: "",
//   price: "",
//   rentalType: "daily",
//   quantity: "1",
//   condition: "good",
//   brand: "",
//   model: "",
//   image: "",
//   terms: "",
// };

// const AddEquipmentPage = () => {
//   const router = useRouter();

//   const { data: session, isPending } = authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [formData, setFormData] =
//     useState<FormData>(initialFormData);

//   const [additionalImageUrls, setAdditionalImageUrls] =
//     useState("");

//   const [submitting, setSubmitting] = useState(false);

//   // Handle form inputs
//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Handle main image URL
//   const handleImageUrlChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setFormData((prev) => ({
//       ...prev,
//       image: e.target.value,
//     }));
//   };

//   // Remove main image
//   const removeMainImage = () => {
//     setFormData((prev) => ({
//       ...prev,
//       image: "",
//     }));
//   };

//   /*
//    ==========================================
//    FUTURE FEATURE: ImgBB Image Upload
//    ==========================================

//    Later you can implement image upload here.

//    Steps:
//    1. Select an image file.
//    2. Validate image type and size.
//    3. Upload image to ImgBB.
//    4. Get the uploaded image URL.
//    5. Save the returned URL in formData.image.

//    Example:

//    const handleImageUpload = async (
//      e: React.ChangeEvent<HTMLInputElement>
//    ) => {
//      const file = e.target.files?.[0];

//      if (!file) return;

//      const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

//      const uploadData = new FormData();
//      uploadData.append("image", file);

//      const response = await fetch(
//        `https://api.imgbb.com/1/upload?key=${apiKey}`,
//        {
//          method: "POST",
//          body: uploadData,
//        }
//      );

//      const result = await response.json();

//      if (result.success) {
//        setFormData((prev) => ({
//          ...prev,
//          image: result.data.url,
//        }));
//      }
//    };

//   */

//   // Validate image URL
//   const isValidImageUrl = (url: string) => {
//     try {
//       const parsedUrl = new URL(url);

//       return (
//         ["http:", "https:"].includes(parsedUrl.protocol)
//       );
//     } catch {
//       return false;
//     }
//   };

//   // Submit equipment
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     if (!ownerId) {
//       toast.error("Please login to add equipment.");
//       return;
//     }

//     if (!formData.image.trim()) {
//       toast.error("Please provide an equipment image URL.");
//       return;
//     }

//     if (!isValidImageUrl(formData.image.trim())) {
//       toast.error("Please provide a valid image URL.");
//       return;
//     }

//     if (!formData.category || !formData.location) {
//       toast.error("Please select category and location.");
//       return;
//     }

//     if (
//       !Number.isFinite(Number(formData.price)) ||
//       Number(formData.price) <= 0
//     ) {
//       toast.error("Rental price must be greater than zero.");
//       return;
//     }

//     if (
//       !Number.isInteger(Number(formData.quantity)) ||
//       Number(formData.quantity) < 1
//     ) {
//       toast.error("Quantity must be at least 1.");
//       return;
//     }

//     // Additional image URLs
//     const additionalImages = additionalImageUrls
//       .split("\n")
//       .map((url) => url.trim())
//       .filter(Boolean);

//     // Validate additional image URLs
//     if (!additionalImages.every(isValidImageUrl)) {
//       toast.error("Please provide valid additional image URLs.");
//       return;
//     }

//     setSubmitting(true);

//     try {
//       const equipmentData = {
//         ...formData,

//         image: formData.image.trim(),

//         price: Number(formData.price),
//         quantity: Number(formData.quantity),

//         additionalImages,

//         // Owner information
//         ownerId,
//         ownerName: session?.user?.name || "",
//         ownerEmail: session?.user?.email || "",

//         // Backend must enforce pending status
//         status: "pending" as const,
//       };

//       // API request
//       await addEquipment(ownerId, equipmentData);

//       toast.success("Equipment added successfully!");

//       // Reset form
//       setFormData(initialFormData);
//       setAdditionalImageUrls("");

//       // Redirect
//       router.push("/owner/dashboard/my-equipment");
//       router.refresh();

//     } catch (error) {
//       console.error("Add equipment error:", error);

//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Failed to add equipment."
//       );

//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Loading state
//   if (isPending) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-green-700" />
//       </div>
//     );
//   }

//   // Authentication state
//   if (!session || !ownerId) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
//         <Package className="mb-4 h-14 w-14 text-green-700" />

//         <h2 className="text-2xl font-bold text-gray-900">
//           Login Required
//         </h2>

//         <p className="mt-2 text-gray-500">
//           You need to login before adding equipment.
//         </p>

//         <Link
//           href="/signin"
//           className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-800"
//         >
//           Login Now
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-5xl space-y-6 pb-10">

//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
//         <Link
//           href="/owner/dashboard/my-equipment"
//           className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
//         >
//           <ArrowLeft size={20} />
//         </Link>

//         <div>
//           <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//             Add New Equipment
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             List your equipment and make it available for rental.
//           </p>
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">

//         {/* Basic Information */}
//         <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

//           <div className="mb-6 flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
//               <Package size={22} />
//             </div>

//             <div>
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Basic Information
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Provide the basic details about your equipment.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//             {/* Equipment Name */}
//             <div className="md:col-span-2">
//               <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
//                 Equipment Name <span className="text-red-500">*</span>
//               </label>

//               <input
//                 id="name"
//                 name="name"
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="e.g. Heavy Duty Excavator"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//             {/* Description */}
//             <div className="md:col-span-2">
//               <label htmlFor="description" className="mb-2 block text-sm font-medium text-gray-700">
//                 Description <span className="text-red-500">*</span>
//               </label>

//               <textarea
//                 id="description"
//                 name="description"
//                 required
//                 rows={4}
//                 value={formData.description}
//                 onChange={handleChange}
//                 placeholder="Describe your equipment, features and capabilities..."
//                 className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//             {/* Category */}
//             <div>
//               <label htmlFor="category" className="mb-2 block text-sm font-medium text-gray-700">
//                 Category <span className="text-red-500">*</span>
//               </label>

//               <select
//                 id="category"
//                 name="category"
//                 required
//                 value={formData.category}
//                 onChange={handleChange}
//                 className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               >
//                 <option value="">Select category</option>

//                 {categories.map((category) => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Location */}
//             <div>
//               <label htmlFor="location" className="mb-2 block text-sm font-medium text-gray-700">
//                 Location <span className="text-red-500">*</span>
//               </label>

//               <select
//                 id="location"
//                 name="location"
//                 required
//                 value={formData.location}
//                 onChange={handleChange}
//                 className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               >
//                 <option value="">Select location</option>

//                 {locations.map((location) => (
//                   <option key={location} value={location}>
//                     {location}
//                   </option>
//                 ))}
//               </select>
//             </div>

//           </div>
//         </section>

//         {/* Rental & Pricing */}
//         <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

//           <div className="mb-6 flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
//               <DollarSign size={22} />
//             </div>

//             <div>
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Rental & Pricing
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Set your rental price and availability.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

//             {/* Price */}
//             <div>
//               <label htmlFor="price" className="mb-2 block text-sm font-medium text-gray-700">
//                 Rental Price (BDT) <span className="text-red-500">*</span>
//               </label>

//               <input
//                 id="price"
//                 name="price"
//                 type="number"
//                 min="1"
//                 required
//                 value={formData.price}
//                 onChange={handleChange}
//                 placeholder="e.g. 1500"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//             {/* Rental Type */}
//             <div>
//               <label htmlFor="rentalType" className="mb-2 block text-sm font-medium text-gray-700">
//                 Rental Period <span className="text-red-500">*</span>
//               </label>

//               <select
//                 id="rentalType"
//                 name="rentalType"
//                 required
//                 value={formData.rentalType}
//                 onChange={handleChange}
//                 className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               >
//                 <option value="daily">Daily</option>
//                 <option value="weekly">Weekly</option>
//                 <option value="monthly">Monthly</option>
//               </select>
//             </div>

//             {/* Quantity */}
//             <div>
//               <label htmlFor="quantity" className="mb-2 block text-sm font-medium text-gray-700">
//                 Available Quantity <span className="text-red-500">*</span>
//               </label>

//               <input
//                 id="quantity"
//                 name="quantity"
//                 type="number"
//                 min="1"
//                 required
//                 value={formData.quantity}
//                 onChange={handleChange}
//                 placeholder="1"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//           </div>
//         </section>

//         {/* Equipment Details */}
//         <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

//           <div className="mb-6">
//             <h2 className="text-xl font-semibold text-gray-900">
//               Equipment Details
//             </h2>

//             <p className="text-sm text-gray-500">
//               Add additional information about your equipment.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

//             {/* Brand */}
//             <div>
//               <label htmlFor="brand" className="mb-2 block text-sm font-medium text-gray-700">
//                 Brand
//               </label>

//               <input
//                 id="brand"
//                 name="brand"
//                 type="text"
//                 value={formData.brand}
//                 onChange={handleChange}
//                 placeholder="e.g. Caterpillar"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//             {/* Model */}
//             <div>
//               <label htmlFor="model" className="mb-2 block text-sm font-medium text-gray-700">
//                 Model
//               </label>

//               <input
//                 id="model"
//                 name="model"
//                 type="text"
//                 value={formData.model}
//                 onChange={handleChange}
//                 placeholder="e.g. CAT 320D"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//             {/* Condition */}
//             <div>
//               <label htmlFor="condition" className="mb-2 block text-sm font-medium text-gray-700">
//                 Equipment Condition <span className="text-red-500">*</span>
//               </label>

//               <select
//                 id="condition"
//                 name="condition"
//                 required
//                 value={formData.condition}
//                 onChange={handleChange}
//                 className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               >
//                 <option value="new">New</option>
//                 <option value="like-new">Like New</option>
//                 <option value="good">Good</option>
//                 <option value="fair">Fair</option>
//               </select>
//             </div>

//           </div>
//         </section>

//         {/* Equipment Images */}
//         <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

//           <div className="mb-6 flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
//               <ImagePlus size={22} />
//             </div>

//             <div>
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Equipment Images
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Add images using publicly accessible image URLs.
//               </p>
//             </div>
//           </div>

//           {/* Main Image URL */}
//           <div>
//             <label htmlFor="mainImageUrl" className="mb-2 block text-sm font-medium text-gray-700">
//               Main Equipment Image URL <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <LinkIcon
//                 size={18}
//                 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//               />

//               <input
//                 id="mainImageUrl"
//                 type="url"
//                 required
//                 value={formData.image}
//                 onChange={handleImageUrlChange}
//                 placeholder="https://example.com/equipment-image.jpg"
//                 className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//               />
//             </div>

//             <p className="mt-2 text-sm text-gray-500">
//               Paste a publicly accessible image URL.
//             </p>
//           </div>

//           {/* Main Image Preview */}
//           {formData.image && (
//             <div className="relative mt-5 max-w-md overflow-hidden rounded-xl border border-gray-200">

//               <img
//                 src={formData.image}
//                 alt="Equipment preview"
//                 className="h-64 w-full object-cover"
//                 onError={(e) => {
//                   e.currentTarget.style.display = "none";
//                 }}
//               />

//               <button
//                 type="button"
//                 onClick={removeMainImage}
//                 className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
//                 aria-label="Remove main image"
//               >
//                 <X size={18} />
//               </button>

//             </div>
//           )}

//           {/*
//             FUTURE FEATURE: ImgBB Image Upload

//             Later add:
//             - File input
//             - Image validation
//             - ImgBB API integration
//             - Upload progress
//             - Save uploaded image URL
//           */}

//           {/* Additional Images */}
//           <div className="mt-8">

//             <label htmlFor="additionalImages" className="mb-2 block text-sm font-medium text-gray-700">
//               Additional Image URLs
//             </label>

//             <textarea
//               id="additionalImages"
//               rows={4}
//               value={additionalImageUrls}
//               onChange={(e) => setAdditionalImageUrls(e.target.value)}
//               placeholder={`https://example.com/image1.jpg\nhttps://example.com/image2.jpg`}
//               className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//             />

//             <p className="mt-2 text-sm text-gray-500">
//               Paste additional image URLs, one per line.
//             </p>

//           </div>

//         </section>

//         {/* Rental Terms */}
//         <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

//           <div className="mb-6 flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
//               <FileText size={22} />
//             </div>

//             <div>
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Rental Terms
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Specify your rental rules and requirements.
//               </p>
//             </div>
//           </div>

//           <div>
//             <label htmlFor="terms" className="mb-2 block text-sm font-medium text-gray-700">
//               Rental Terms & Conditions
//             </label>

//             <textarea
//               id="terms"
//               name="terms"
//               rows={4}
//               value={formData.terms}
//               onChange={handleChange}
//               placeholder="Enter rental terms, deposit requirements, delivery conditions, usage restrictions, etc."
//               className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//             />
//           </div>

//         </section>

//         {/* Admin Approval Notice */}
//         <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">

//           <div className="flex gap-3">
//             <Package className="mt-0.5 shrink-0 text-amber-700" size={20} />

//             <div>
//               <h3 className="font-semibold text-amber-900">
//                 Admin Review Required
//               </h3>

//               <p className="mt-1 text-sm text-amber-800">
//                 Your equipment listing will be submitted for admin review.
//                 It will not be publicly available until approved.
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Submit Buttons */}
//         <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

//           <Link
//             href="/dashboard/owner/my-equipment"
//             className="rounded-xl border border-gray-300 px-6 py-3 text-center font-medium text-gray-700 transition hover:bg-gray-100"
//           >
//             Cancel
//           </Link>

//           <button
//             type="submit"
//             disabled={submitting}
//             className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {submitting ? (
//               <>
//                 <Loader2 size={18} className="animate-spin" />
//                 Submitting...
//               </>
//             ) : (
//               <>
//                 <Package size={18} />
//                 Add Equipment
//               </>
//             )}
//           </button>

//         </div>

//       </form>
//     </div>
//   );
// };

// export default AddEquipmentPage;



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  X,
  Loader2,
  Package,
  DollarSign,
  FileText,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { addEquipment } from "@/lib/api/owner";

const categories = [
  "Construction",
  "Agriculture",
  "Transportation",
  "Industrial",
  "Tools",
  "Electronics",
  "Event Equipment",
  "Cleaning Equipment",
  "Other",
];

const locations = [
  "Chattogram",
  "Dhaka",
  "Cox's Bazar",
  "Sylhet",
  "Khulna",
  "Rajshahi",
  "Barishal",
  "Rangpur",
  "Cumilla",
  "Mymensingh",
  "Narayanganj",
  "Gazipur",
  "Bogura",
  "Jessore",
  "Other",
];

type FormData = {
  name: string;
  description: string;
  category: string;
  location: string;
  price: string;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: string;
  condition: "new" | "like-new" | "good" | "fair";
  brand: string;
  model: string;
  image: string;
  terms: string;
};

const initialFormData: FormData = {
  name: "",
  description: "",
  category: "",
  location: "",
  price: "",
  rentalType: "daily",
  quantity: "1",
  condition: "good",
  brand: "",
  model: "",
  image: "",
  terms: "",
};

const isValidImageUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const AddEquipmentPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const ownerId = session?.user?.id;

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [additionalImageUrls, setAdditionalImageUrls] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const removeMainImage = () => {
    setFormData((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!ownerId) {
      toast.error("Please login to add equipment.");
      return;
    }

    if (!formData.name.trim() || !formData.description.trim()) {
      toast.error("Please provide the equipment name and description.");
      return;
    }

    if (!formData.category) {
      toast.error("Please select an equipment category.");
      return;
    }

    if (!formData.location) {
      toast.error("Please select an equipment location.");
      return;
    }

    if (!formData.image.trim()) {
      toast.error("Please provide a main equipment image URL.");
      return;
    }

    if (!isValidImageUrl(formData.image.trim())) {
      toast.error("Please enter a valid image URL starting with http or https.");
      return;
    }

    const price = Number(formData.price);
    const quantity = Number(formData.quantity);

    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Rental price must be greater than zero.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      toast.error("Quantity must be a whole number of at least 1.");
      return;
    }

    const additionalImages = additionalImageUrls
      .split("\n")
      .map((url) => url.trim())
      .filter(Boolean);

    const invalidAdditionalImages = additionalImages.filter(
      (url) => !isValidImageUrl(url)
    );

    if (invalidAdditionalImages.length > 0) {
      toast.error("Please check your additional image URLs.");
      return;
    }

    setSubmitting(true);

    try {
      const equipmentData = {
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        image: formData.image.trim(),
        brand: formData.brand.trim(),
        model: formData.model.trim(),
        terms: formData.terms.trim(),
        price,
        quantity,
        additionalImages,
        ownerId,
      };

      await addEquipment(ownerId, equipmentData);

      toast.success("Equipment submitted successfully for admin review.");

      setFormData(initialFormData);
      setAdditionalImageUrls("");

      // Correct route: route groups are not included in the URL.
      router.push("/owner/dashboard/my-equipment");
      router.refresh();
    } catch (error) {
      console.error("Add equipment error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to add equipment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-green-700" />
      </div>
    );
  }

  if (!session || !ownerId) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <Package className="mb-4 h-14 w-14 text-green-700" />

        <h2 className="text-2xl font-bold text-gray-900">
          Login Required
        </h2>

        <p className="mt-2 text-gray-500">
          You need to login before adding equipment.
        </p>

        <Link
          href="/signin"
          className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-800"
        >
          Login Now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link
          href="/owner/dashboard"
          aria-label="Back to owner dashboard"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Add New Equipment
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            List your equipment and make it available for rental.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <Package size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Basic Information
              </h2>
              <p className="text-sm text-gray-500">
                Provide the basic details about your equipment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                Equipment Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Heavy Duty Excavator"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="description" className="mb-2 block text-sm font-medium text-gray-700">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your equipment, features and capabilities..."
                className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-medium text-gray-700">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="location" className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <MapPin size={16} />
                Location <span className="text-red-500">*</span>
              </label>
              <select
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              >
                <option value="">Select location</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Rental & Pricing */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <DollarSign size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Rental & Pricing
              </h2>
              <p className="text-sm text-gray-500">
                Set your rental price and availability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="price" className="mb-2 block text-sm font-medium text-gray-700">
                Rental Price (BDT) <span className="text-red-500">*</span>
              </label>
              <input
                id="price"
                name="price"
                type="number"
                min="1"
                required
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 1500"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="rentalType" className="mb-2 block text-sm font-medium text-gray-700">
                Rental Period <span className="text-red-500">*</span>
              </label>
              <select
                id="rentalType"
                name="rentalType"
                required
                value={formData.rentalType}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label htmlFor="quantity" className="mb-2 block text-sm font-medium text-gray-700">
                Quantity <span className="text-red-500">*</span>
              </label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                step="1"
                required
                value={formData.quantity}
                onChange={handleChange}
                placeholder="1"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </section>

        {/* Equipment Details */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Equipment Details
            </h2>
            <p className="text-sm text-gray-500">
              Add additional information about your equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="brand" className="mb-2 block text-sm font-medium text-gray-700">
                Brand
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                value={formData.brand}
                onChange={handleChange}
                placeholder="e.g. Caterpillar"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="model" className="mb-2 block text-sm font-medium text-gray-700">
                Model
              </label>
              <input
                id="model"
                name="model"
                type="text"
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g. CAT 320D"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="condition" className="mb-2 block text-sm font-medium text-gray-700">
                Condition <span className="text-red-500">*</span>
              </label>
              <select
                id="condition"
                name="condition"
                required
                value={formData.condition}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              >
                <option value="new">New</option>
                <option value="like-new">Like New</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
              </select>
            </div>
          </div>
        </section>

        {/* Equipment Images */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <ImagePlus size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Equipment Images
              </h2>
              <p className="text-sm text-gray-500">
                Add publicly accessible image URLs.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="mainImageUrl" className="mb-2 block text-sm font-medium text-gray-700">
              Main Equipment Image URL <span className="text-red-500">*</span>
            </label>
            <input
              id="mainImageUrl"
              type="url"
              required
              value={formData.image}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  image: e.target.value,
                }))
              }
              placeholder="https://example.com/equipment-image.jpg"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
            <p className="mt-2 text-sm text-gray-500">
              Paste a publicly accessible image URL. ImgBB upload is not required.
            </p>
          </div>

          {formData.image && (
            <div className="relative mt-4 max-w-md overflow-hidden rounded-2xl border border-gray-200">
              <img
                src={formData.image}
                alt="Equipment preview"
                className="h-64 w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <button
                type="button"
                onClick={removeMainImage}
                aria-label="Remove main image"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
              >
                <X size={18} />
              </button>
            </div>
          )}

          <div className="mt-8">
            <label htmlFor="additionalImages" className="mb-2 block text-sm font-medium text-gray-700">
              Additional Image URLs
            </label>
            <textarea
              id="additionalImages"
              rows={5}
              value={additionalImageUrls}
              onChange={(e) => setAdditionalImageUrls(e.target.value)}
              placeholder={`https://example.com/image1.jpg\nhttps://example.com/image2.jpg`}
              className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
            <p className="mt-2 text-sm text-gray-500">
              Paste additional image URLs, one URL per line.
            </p>
          </div>
        </section>

        {/* Rental Terms */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <FileText size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Rental Terms
              </h2>
              <p className="text-sm text-gray-500">
                Specify your rental rules and requirements.
              </p>
            </div>
          </div>

          <label htmlFor="terms" className="mb-2 block text-sm font-medium text-gray-700">
            Rental Terms & Conditions
          </label>
          <textarea
            id="terms"
            name="terms"
            rows={4}
            value={formData.terms}
            onChange={handleChange}
            placeholder="Enter rental terms, deposit requirements, delivery conditions, usage restrictions, etc."
            className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />
        </section>

        {/* Review Notice */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex gap-3">
            <Package className="mt-0.5 shrink-0 text-amber-700" size={20} />
            <div>
              <h3 className="font-semibold text-amber-900">
                Admin Review Required
              </h3>
              <p className="mt-1 text-sm text-amber-800">
                Your equipment listing will be submitted for admin review.
                It may not be publicly available until approved.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/owner/dashboard/my-equipment"
            className="rounded-xl border border-gray-300 px-6 py-3 text-center font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Package size={18} />
                Add Equipment
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEquipmentPage;
