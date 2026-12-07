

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

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [additionalImageUrls, setAdditionalImageUrls] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const ownerId = session?.user?.id;
  const userRole = session?.user?.role;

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

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!ownerId || userRole !== "owner") {
      toast.error("Only logged-in owners can add equipment.");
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
      toast.error(
        "Please enter a valid image URL starting with http or https."
      );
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
      // Do not send ownerId from the frontend.
      // The backend gets the authenticated owner from req.user.id.
      const equipmentData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        category: formData.category,
        location: formData.location,
        price,
        rentalType: formData.rentalType,
        quantity,
        condition: formData.condition,
        brand: formData.brand.trim(),
        model: formData.model.trim(),
        image: formData.image.trim(),
        additionalImages,
        terms: formData.terms.trim(),
      };

      // apiFetch automatically attaches the Better Auth JWT.
      await addEquipment(equipmentData);

      toast.success(
        "Equipment submitted successfully for admin review."
      );

      setFormData(initialFormData);
      setAdditionalImageUrls("");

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

  if (userRole !== "owner") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <Package className="mb-4 h-14 w-14 text-red-600" />

        <h2 className="text-2xl font-bold text-gray-900">
          Access Denied
        </h2>

        <p className="mt-2 text-gray-500">
          Only owner accounts can add equipment.
        </p>

        <Link
          href="/"
          className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-800"
        >
          Back to Home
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

// const isValidImageUrl = (value: string) => {
//   try {
//     const url = new URL(value);
//     return url.protocol === "http:" || url.protocol === "https:";
//   } catch {
//     return false;
//   }
// };

// const AddEquipmentPage = () => {
//   const router = useRouter();
//   const { data: session, isPending } = authClient.useSession();

//   const ownerId = session?.user?.id;

//   const [formData, setFormData] = useState<FormData>(initialFormData);
//   const [additionalImageUrls, setAdditionalImageUrls] = useState("");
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

//   const removeMainImage = () => {
//     setFormData((prev) => ({
//       ...prev,
//       image: "",
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!ownerId) {
//       toast.error("Please login to add equipment.");
//       return;
//     }

//     if (!formData.name.trim() || !formData.description.trim()) {
//       toast.error("Please provide the equipment name and description.");
//       return;
//     }

//     if (!formData.category) {
//       toast.error("Please select an equipment category.");
//       return;
//     }

//     if (!formData.location) {
//       toast.error("Please select an equipment location.");
//       return;
//     }

//     if (!formData.image.trim()) {
//       toast.error("Please provide a main equipment image URL.");
//       return;
//     }

//     if (!isValidImageUrl(formData.image.trim())) {
//       toast.error("Please enter a valid image URL starting with http or https.");
//       return;
//     }

//     const price = Number(formData.price);
//     const quantity = Number(formData.quantity);

//     if (!Number.isFinite(price) || price <= 0) {
//       toast.error("Rental price must be greater than zero.");
//       return;
//     }

//     if (!Number.isInteger(quantity) || quantity < 1) {
//       toast.error("Quantity must be a whole number of at least 1.");
//       return;
//     }

//     const additionalImages = additionalImageUrls
//       .split("\n")
//       .map((url) => url.trim())
//       .filter(Boolean);

//     const invalidAdditionalImages = additionalImages.filter(
//       (url) => !isValidImageUrl(url)
//     );

//     if (invalidAdditionalImages.length > 0) {
//       toast.error("Please check your additional image URLs.");
//       return;
//     }

//     setSubmitting(true);

//     try {
//       const equipmentData = {
//         ...formData,
//         name: formData.name.trim(),
//         description: formData.description.trim(),
//         image: formData.image.trim(),
//         brand: formData.brand.trim(),
//         model: formData.model.trim(),
//         terms: formData.terms.trim(),
//         price,
//         quantity,
//         additionalImages,
//         ownerId,
//       };

//       await addEquipment(ownerId, equipmentData);

//       toast.success("Equipment submitted successfully for admin review.");

//       setFormData(initialFormData);
//       setAdditionalImageUrls("");

//       // Correct route: route groups are not included in the URL.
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

//   if (isPending) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-green-700" />
//       </div>
//     );
//   }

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
//           href="/owner/dashboard"
//           aria-label="Back to owner dashboard"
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

//             <div>
//               <label htmlFor="location" className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
//                 <MapPin size={16} />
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

//             <div>
//               <label htmlFor="quantity" className="mb-2 block text-sm font-medium text-gray-700">
//                 Quantity <span className="text-red-500">*</span>
//               </label>
//               <input
//                 id="quantity"
//                 name="quantity"
//                 type="number"
//                 min="1"
//                 step="1"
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

//             <div>
//               <label htmlFor="condition" className="mb-2 block text-sm font-medium text-gray-700">
//                 Condition <span className="text-red-500">*</span>
//               </label>
//               <select
//                 id="condition"
//                 name="condition"
//                 required
//                 value={formData.condition}
//                 onChange={handleChange}
//                 className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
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
//                 Add publicly accessible image URLs.
//               </p>
//             </div>
//           </div>

//           <div>
//             <label htmlFor="mainImageUrl" className="mb-2 block text-sm font-medium text-gray-700">
//               Main Equipment Image URL <span className="text-red-500">*</span>
//             </label>
//             <input
//               id="mainImageUrl"
//               type="url"
//               required
//               value={formData.image}
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   image: e.target.value,
//                 }))
//               }
//               placeholder="https://example.com/equipment-image.jpg"
//               className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//             />
//             <p className="mt-2 text-sm text-gray-500">
//               Paste a publicly accessible image URL. ImgBB upload is not required.
//             </p>
//           </div>

//           {formData.image && (
//             <div className="relative mt-4 max-w-md overflow-hidden rounded-2xl border border-gray-200">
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
//                 aria-label="Remove main image"
//                 className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
//               >
//                 <X size={18} />
//               </button>
//             </div>
//           )}

//           <div className="mt-8">
//             <label htmlFor="additionalImages" className="mb-2 block text-sm font-medium text-gray-700">
//               Additional Image URLs
//             </label>
//             <textarea
//               id="additionalImages"
//               rows={5}
//               value={additionalImageUrls}
//               onChange={(e) => setAdditionalImageUrls(e.target.value)}
//               placeholder={`https://example.com/image1.jpg\nhttps://example.com/image2.jpg`}
//               className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//             />
//             <p className="mt-2 text-sm text-gray-500">
//               Paste additional image URLs, one URL per line.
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

//           <label htmlFor="terms" className="mb-2 block text-sm font-medium text-gray-700">
//             Rental Terms & Conditions
//           </label>
//           <textarea
//             id="terms"
//             name="terms"
//             rows={4}
//             value={formData.terms}
//             onChange={handleChange}
//             placeholder="Enter rental terms, deposit requirements, delivery conditions, usage restrictions, etc."
//             className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//           />
//         </section>

//         {/* Review Notice */}
//         <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
//           <div className="flex gap-3">
//             <Package className="mt-0.5 shrink-0 text-amber-700" size={20} />
//             <div>
//               <h3 className="font-semibold text-amber-900">
//                 Admin Review Required
//               </h3>
//               <p className="mt-1 text-sm text-amber-800">
//                 Your equipment listing will be submitted for admin review.
//                 It may not be publicly available until approved.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Submit Buttons */}
//         <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//           <Link
//             href="/owner/dashboard/my-equipment"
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
