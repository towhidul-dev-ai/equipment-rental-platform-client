
// "use client";

// import { useCallback, useEffect, useState } from "react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import {
//   Search,
//   SlidersHorizontal,
//   X,
//   RefreshCw,
//   Package,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// import {
//   getAllEquipment,
//   type Equipment,
//   type EquipmentPagination,
// } from "@/lib/api/equipment";

// import EquipmentCard from "./EquipmentCard";

// const categories = [
//   "Agriculture Equipment",
//   "Cleaning Equipment",
//   "Construction Equipment",
//   "Electronics",
//   "Event Equipment",
//   "Photography Equipment",
//   "Vehicles & Transportation",
//   "Material Handling",
//   "Power Equipment",
// ];

// const rentalTypes = ["daily", "weekly", "monthly"];

// const initialPagination: EquipmentPagination = {
//   currentPage: 1,
//   limit: 9,
//   totalEquipment: 0,
//   totalPages: 0,
// };

// export default function EquipmentListingClient() {
//   const router = useRouter();
//   const pathname = usePathname();
//   const searchParams = useSearchParams();

//   const queryString = searchParams.toString();

//   const [equipment, setEquipment] = useState<Equipment[]>([]);
//   const [pagination, setPagination] =
//     useState<EquipmentPagination>(initialPagination);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Local input values.
//   const [searchInput, setSearchInput] = useState(
//     searchParams.get("search") || ""
//   );

//   const [category, setCategory] = useState(
//     searchParams.get("category") || ""
//   );

//   const [rentalType, setRentalType] = useState(
//     searchParams.get("rentalType") || ""
//   );

//   const [minPrice, setMinPrice] = useState(
//     searchParams.get("minPrice") || ""
//   );

//   const [maxPrice, setMaxPrice] = useState(
//     searchParams.get("maxPrice") || ""
//   );

//   const [availability, setAvailability] = useState(
//     searchParams.get("availability") || ""
//   );

//   const [sort, setSort] = useState(
//     searchParams.get("sort") || "recent"
//   );

//   // Update local fields when browser back/forward changes URL.
//   useEffect(() => {
//     setSearchInput(searchParams.get("search") || "");
//     setCategory(searchParams.get("category") || "");
//     setRentalType(searchParams.get("rentalType") || "");
//     setMinPrice(searchParams.get("minPrice") || "");
//     setMaxPrice(searchParams.get("maxPrice") || "");
//     setAvailability(searchParams.get("availability") || "");
//     setSort(searchParams.get("sort") || "recent");
//   }, [queryString]);

//   // Fetch equipment whenever the URL changes.
//   useEffect(() => {
//     let cancelled = false;

//     const fetchEquipment = async () => {
//       setLoading(true);
//       setError("");

//       try {
//         const result = await getAllEquipment(queryString);

//         if (cancelled) return;

//         setEquipment(result.data);
//         setPagination(result.pagination);
//       } catch (err) {
//         if (cancelled) return;

//         setEquipment([]);
//         setError(
//           err instanceof Error
//             ? err.message
//             : "Something went wrong."
//         );
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchEquipment();

//     return () => {
//       cancelled = true;
//     };
//   }, [queryString]);

//   // Update URL while preserving existing parameters.
//   const updateUrl = useCallback(
//     (updates: Record<string, string>) => {
//       const params = new URLSearchParams(queryString);

//       Object.entries(updates).forEach(([key, value]) => {
//         if (value.trim()) {
//           params.set(key, value.trim());
//         } else {
//           params.delete(key);
//         }
//       });

//       // Every filter change returns to page 1 unless page is explicitly set.
//       if (!Object.prototype.hasOwnProperty.call(updates, "page")) {
//         params.set("page", "1");
//       }

//       const query = params.toString();

//       router.push(query ? `${pathname}?${query}` : pathname, {
//         scroll: false,
//       });
//     },
//     [pathname, queryString, router]
//   );

//   const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     updateUrl({
//       search: searchInput,
//     });
//   };

//   const handleApplyFilters = () => {
//     updateUrl({
//       category,
//       rentalType,
//       minPrice,
//       maxPrice,
//       availability,
//     });
//   };

//   const handleClearFilters = () => {
//     setSearchInput("");
//     setCategory("");
//     setRentalType("");
//     setMinPrice("");
//     setMaxPrice("");
//     setAvailability("");
//     setSort("recent");

//     router.push(pathname, { scroll: false });
//   };

//   const handlePageChange = (page: number) => {
//     updateUrl({
//       page: String(page),
//     });
//   };

//   const hasFilters =
//     Boolean(searchParams.get("search")) ||
//     Boolean(searchParams.get("category")) ||
//     Boolean(searchParams.get("rentalType")) ||
//     Boolean(searchParams.get("minPrice")) ||
//     Boolean(searchParams.get("maxPrice")) ||
//     Boolean(searchParams.get("availability"));

//   return (
//     <main className="min-h-screen bg-slate-50">

//       {/* Page Header */}
//       <section className="relative overflow-hidden bg-[#0B1F16] px-4 py-14 sm:px-6 lg:px-8">
//         <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green-400">
//             Explore & Rent
//           </p>

//           <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
//             All Equipment
//           </h1>

//           <p className="mt-4 max-w-xl text-base leading-7 text-green-100/70">
//             Discover quality equipment for your projects.
//             Compare rental options and find the right equipment
//             for your needs.
//           </p>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

//         {/* Search and Sort */}
//         <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

//           <form
//             onSubmit={handleSearch}
//             className="flex w-full max-w-2xl items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm focus-within:border-green-500"
//           >
//             <Search className="ml-2 shrink-0 text-slate-400" size={20} />

//             <input
//               type="search"
//               value={searchInput}
//               onChange={(event) => setSearchInput(event.target.value)}
//               placeholder="Search by equipment name or location..."
//               className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
//             />

//             <button
//               type="submit"
//               className="rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
//             >
//               Search
//             </button>
//           </form>

//           <div className="flex items-center gap-3">
//             <label
//               htmlFor="equipment-sort"
//               className="shrink-0 text-sm font-medium text-slate-600"
//             >
//               Sort by:
//             </label>

//             <select
//               id="equipment-sort"
//               value={sort}
//               onChange={(event) => {
//                 setSort(event.target.value);
//                 updateUrl({
//                   sort: event.target.value,
//                 });
//               }}
//               className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-green-600"
//             >
//               <option value="recent">Recently Added</option>
//               <option value="price-asc">Price: Low to High</option>
//               <option value="price-desc">Price: High to Low</option>
//             </select>
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_1fr]">

//           {/* Filters Sidebar */}
//           <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-2">
//                 <SlidersHorizontal size={19} className="text-green-700" />
//                 <h2 className="font-bold text-slate-900">
//                   Filters
//                 </h2>
//               </div>

//               {hasFilters && (
//                 <button
//                   type="button"
//                   onClick={handleClearFilters}
//                   className="text-xs font-semibold text-green-700 hover:text-green-900"
//                 >
//                   Clear all
//                 </button>
//               )}
//             </div>

//             {/* Category */}
//             <div className="border-b border-slate-100 py-5">
//               <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
//                 Category
//               </h3>

//               <select
//                 value={category}
//                 onChange={(event) => setCategory(event.target.value)}
//                 className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-green-600"
//               >
//                 <option value="">All Categories</option>

//                 {categories.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Rental Type */}
//             <div className="border-b border-slate-100 py-5">
//               <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
//                 Rental Type
//               </h3>

//               <div className="space-y-3">
//                 {rentalTypes.map((type) => (
//                   <label
//                     key={type}
//                     className="flex cursor-pointer items-center gap-3 text-sm capitalize text-slate-600"
//                   >
//                     <input
//                       type="radio"
//                       name="rentalType"
//                       checked={rentalType === type}
//                       onChange={() => setRentalType(type)}
//                       className="h-4 w-4 accent-green-700"
//                     />
//                     {type}
//                   </label>
//                 ))}

//                 <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">
//                   <input
//                     type="radio"
//                     name="rentalType"
//                     checked={rentalType === ""}
//                     onChange={() => setRentalType("")}
//                     className="h-4 w-4 accent-green-700"
//                   />
//                   All rental types
//                 </label>
//               </div>
//             </div>

//             {/* Price Range */}
//             <div className="border-b border-slate-100 py-5">
//               <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
//                 Price Range (৳)
//               </h3>

//               <div className="grid grid-cols-2 gap-2">
//                 <input
//                   type="number"
//                   min="0"
//                   placeholder="Min"
//                   value={minPrice}
//                   onChange={(event) => setMinPrice(event.target.value)}
//                   className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
//                 />

//                 <input
//                   type="number"
//                   min="0"
//                   placeholder="Max"
//                   value={maxPrice}
//                   onChange={(event) => setMaxPrice(event.target.value)}
//                   className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
//                 />
//               </div>
//             </div>

//             {/* Availability */}
//             <div className="py-5">
//               <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
//                 Availability
//               </h3>

//               <select
//                 value={availability}
//                 onChange={(event) => setAvailability(event.target.value)}
//                 className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-green-600"
//               >
//                 <option value="">All Equipment</option>
//                 <option value="available">Available</option>
//                 <option value="unavailable">Unavailable</option>
//               </select>
//             </div>

//             <button
//               type="button"
//               onClick={handleApplyFilters}
//               className="w-full rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
//             >
//               Apply Filters
//             </button>
//           </aside>

//           {/* Equipment Results */}
//           <div className="min-w-0">

//             <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//               <div>
//                 <h2 className="font-bold text-slate-900">
//                   Explore Equipment
//                 </h2>

//                 <p className="mt-1 text-sm text-slate-500">
//                   {loading
//                     ? "Loading equipment..."
//                     : `Showing ${
//                         equipment.length === 0
//                           ? 0
//                           : (pagination.currentPage - 1) *
//                               pagination.limit +
//                             1
//                       }–${
//                         (pagination.currentPage - 1) *
//                           pagination.limit +
//                         equipment.length
//                       } of ${pagination.totalEquipment} equipment`}
//                 </p>
//               </div>

//               {hasFilters && (
//                 <button
//                   type="button"
//                   onClick={handleClearFilters}
//                   className="inline-flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-900"
//                 >
//                   <X size={16} />
//                   Clear filters
//                 </button>
//               )}
//             </div>

//             {/* Loading */}
//             {loading && (
//               <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//                 {Array.from({ length: 6 }).map((_, index) => (
//                   <div
//                     key={index}
//                     className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
//                   >
//                     <div className="h-56 animate-pulse bg-slate-200" />
//                     <div className="space-y-3 p-5">
//                       <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
//                       <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
//                       <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
//                       <div className="h-10 animate-pulse rounded bg-slate-200" />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Error */}
//             {!loading && error && (
//               <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
//                 <p className="font-semibold text-red-700">
//                   {error}
//                 </p>

//                 <button
//                   type="button"
//                   onClick={() => router.refresh()}
//                   className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
//                 >
//                   <RefreshCw size={16} />
//                   Try Again
//                 </button>
//               </div>
//             )}

//             {/* Empty State */}
//             {!loading && !error && equipment.length === 0 && (
//               <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
//                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
//                   <Package size={30} className="text-green-700" />
//                 </div>

//                 <h3 className="mt-5 text-xl font-bold text-slate-900">
//                   No Equipment Found
//                 </h3>

//                 <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
//                   We couldn't find equipment matching your search
//                   or filters. Try changing your search criteria.
//                 </p>

//                 <button
//                   type="button"
//                   onClick={handleClearFilters}
//                   className="mt-6 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             )}

//             {/* Equipment Grid */}
//             {!loading && !error && equipment.length > 0 && (
//               <>
//                 <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//                   {equipment.map((item) => (
//                     <EquipmentCard
//                       key={item._id}
//                       equipment={item}
//                     />
//                   ))}
//                 </div>

//                 {/* Pagination */}
//                 {pagination.totalPages > 1 && (
//                   <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
//                     <button
//                       type="button"
//                       disabled={pagination.currentPage <= 1}
//                       onClick={() =>
//                         handlePageChange(
//                           pagination.currentPage - 1
//                         )
//                       }
//                       className="flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
//                     >
//                       <ChevronLeft size={17} />
//                       Previous
//                     </button>

//                     {Array.from(
//                       { length: pagination.totalPages },
//                       (_, index) => index + 1
//                     ).map((page) => (
//                       <button
//                         key={page}
//                         type="button"
//                         onClick={() => handlePageChange(page)}
//                         className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${
//                           pagination.currentPage === page
//                             ? "bg-green-700 text-white"
//                             : "border border-slate-200 bg-white text-slate-700 hover:bg-green-50"
//                         }`}
//                       >
//                         {page}
//                       </button>
//                     ))}

//                     <button
//                       type="button"
//                       disabled={
//                         pagination.currentPage >=
//                         pagination.totalPages
//                       }
//                       onClick={() =>
//                         handlePageChange(
//                           pagination.currentPage + 1
//                         )
//                       }
//                       className="flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
//                     >
//                       Next
//                       <ChevronRight size={17} />
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }



"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  RefreshCw,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getAllEquipment,
  type Equipment,
  type EquipmentPagination,
} from "@/lib/api/equipment";

import EquipmentCard from "./EquipmentCard";

const categories = [
  "Agriculture Equipment",
  "Cleaning Equipment",
  "Construction Equipment",
  "Electronics",
  "Event Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Material Handling",
  "Power Equipment",
];

const rentalTypes = ["daily", "weekly", "monthly"];

const initialPagination: EquipmentPagination = {
  currentPage: 1,
  limit: 9,
  totalEquipment: 0,
  totalPages: 0,
};

export default function EquipmentListingClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();

  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [pagination, setPagination] =
    useState<EquipmentPagination>(initialPagination);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Local input values
  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );

  const [rentalType, setRentalType] = useState(
    searchParams.get("rentalType") || ""
  );

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  const [availability, setAvailability] = useState(
    searchParams.get("availability") || ""
  );

  const [sort, setSort] = useState(
    searchParams.get("sort") || "recent"
  );

  // Update local fields when browser back/forward changes URL
  useEffect(() => {
    setSearchInput(searchParams.get("search") || "");
    setCategory(searchParams.get("category") || "");
    setRentalType(searchParams.get("rentalType") || "");
    setMinPrice(searchParams.get("minPrice") || "");
    setMaxPrice(searchParams.get("maxPrice") || "");
    setAvailability(searchParams.get("availability") || "");
    setSort(searchParams.get("sort") || "recent");
  }, [queryString]);

  // Fetch equipment whenever the URL changes
  useEffect(() => {
    let cancelled = false;

    const fetchEquipment = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await getAllEquipment(queryString);

        if (cancelled) return;

        const equipmentData = Array.isArray(result.data)
          ? result.data
          : [];

        setEquipment(equipmentData);

        // Safely handle missing pagination
        setPagination({
          currentPage: result.pagination?.currentPage ?? 1,
          limit: result.pagination?.limit ?? 9,
          totalEquipment:
            result.pagination?.totalEquipment ??
            result.totalEquipment ??
            equipmentData.length,
          totalPages:
            result.pagination?.totalPages ??
            (equipmentData.length > 0 ? 1 : 0),
        });
      } catch (err) {
        if (cancelled) return;

        setEquipment([]);
        setPagination(initialPagination);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchEquipment();

    return () => {
      cancelled = true;
    };
  }, [queryString]);

  // Update URL while preserving existing parameters
  const updateUrl = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(queryString);

      Object.entries(updates).forEach(([key, value]) => {
        if (value.trim()) {
          params.set(key, value.trim());
        } else {
          params.delete(key);
        }
      });

      // Every filter change returns to page 1 unless page is explicitly set
      if (!Object.prototype.hasOwnProperty.call(updates, "page")) {
        params.set("page", "1");
      }

      const query = params.toString();

      router.push(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, queryString, router]
  );

  const handleSearch = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    updateUrl({
      search: searchInput,
    });
  };

  const handleApplyFilters = () => {
    updateUrl({
      category,
      rentalType,
      minPrice,
      maxPrice,
      availability,
    });
  };

  const handleClearFilters = () => {
    setSearchInput("");
    setCategory("");
    setRentalType("");
    setMinPrice("");
    setMaxPrice("");
    setAvailability("");
    setSort("recent");

    router.push(pathname, { scroll: false });
  };

  const handlePageChange = (page: number) => {
    updateUrl({
      page: String(page),
    });
  };

  const hasFilters =
    Boolean(searchParams.get("search")) ||
    Boolean(searchParams.get("category")) ||
    Boolean(searchParams.get("rentalType")) ||
    Boolean(searchParams.get("minPrice")) ||
    Boolean(searchParams.get("maxPrice")) ||
    Boolean(searchParams.get("availability"));

  const startItem =
    equipment.length === 0
      ? 0
      : (pagination.currentPage - 1) * pagination.limit + 1;

  const endItem =
    (pagination.currentPage - 1) * pagination.limit +
    equipment.length;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F16] px-4 py-14 sm:px-6 lg:px-8">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green-400">
            Explore & Rent
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            All Equipment
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-green-100/70">
            Discover quality equipment for your projects.
            Compare rental options and find the right equipment
            for your needs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search and Sort */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-2xl items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm focus-within:border-green-500"
          >
            <Search
              className="ml-2 shrink-0 text-slate-400"
              size={20}
            />

            <input
              type="search"
              value={searchInput}
              onChange={(event) =>
                setSearchInput(event.target.value)
              }
              placeholder="Search by equipment name or location..."
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

            <button
              type="submit"
              className="rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-3">
            <label
              htmlFor="equipment-sort"
              className="shrink-0 text-sm font-medium text-slate-600"
            >
              Sort by:
            </label>

            <select
              id="equipment-sort"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                updateUrl({
                  sort: event.target.value,
                });
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-green-600"
            >
              <option value="recent">Recently Added</option>
              <option value="price-asc">
                Price: Low to High
              </option>
              <option value="price-desc">
                Price: High to Low
              </option>
            </select>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_1fr]">
          {/* Filters Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  size={19}
                  className="text-green-700"
                />
                <h2 className="font-bold text-slate-900">
                  Filters
                </h2>
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-green-700 hover:text-green-900"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Category */}
            <div className="border-b border-slate-100 py-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
                Category
              </h3>

              <select
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-green-600"
              >
                <option value="">All Categories</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Rental Type */}
            <div className="border-b border-slate-100 py-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
                Rental Type
              </h3>

              <div className="space-y-3">
                {rentalTypes.map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center gap-3 text-sm capitalize text-slate-600"
                  >
                    <input
                      type="radio"
                      name="rentalType"
                      checked={rentalType === type}
                      onChange={() => setRentalType(type)}
                      className="h-4 w-4 accent-green-700"
                    />
                    {type}
                  </label>
                ))}

                <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">
                  <input
                    type="radio"
                    name="rentalType"
                    checked={rentalType === ""}
                    onChange={() => setRentalType("")}
                    className="h-4 w-4 accent-green-700"
                  />
                  All rental types
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="border-b border-slate-100 py-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
                Price Range (৳)
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(event) =>
                    setMinPrice(event.target.value)
                  }
                  className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(event.target.value)
                  }
                  className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                />
              </div>
            </div>

            {/* Availability */}
            <div className="py-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
                Availability
              </h3>

              <select
                value={availability}
                onChange={(event) =>
                  setAvailability(event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-green-600"
              >
                <option value="">All Equipment</option>
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleApplyFilters}
              className="w-full rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Apply Filters
            </button>
          </aside>

          {/* Equipment Results */}
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Explore Equipment
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {loading
                    ? "Loading equipment..."
                    : `Showing ${startItem}–${endItem} of ${pagination.totalEquipment} equipment`}
                </p>
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-900"
                >
                  <X size={16} />
                  Clear filters
                </button>
              )}
            </div>

            {/* Loading */}
            {loading && (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <div className="h-56 animate-pulse bg-slate-200" />
                    <div className="space-y-3 p-5">
                      <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
                      <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                      <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                      <div className="h-10 animate-pulse rounded bg-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
                <p className="font-semibold text-red-700">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => router.refresh()}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && equipment.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                  <Package
                    size={30}
                    className="text-green-700"
                  />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  No Equipment Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  We couldn't find equipment matching your search
                  or filters. Try changing your search criteria.
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-6 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Equipment Grid */}
            {!loading && !error && equipment.length > 0 && (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {equipment.map((item) => (
                    <EquipmentCard
                      key={item._id}
                      equipment={item}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={pagination.currentPage <= 1}
                      onClick={() =>
                        handlePageChange(
                          pagination.currentPage - 1
                        )
                      }
                      className="flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft size={17} />
                      Previous
                    </button>

                    {Array.from(
                      { length: pagination.totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => handlePageChange(page)}
                        className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${
                          pagination.currentPage === page
                            ? "bg-green-700 text-white"
                            : "border border-slate-200 bg-white text-slate-700 hover:bg-green-50"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={
                        pagination.currentPage >=
                        pagination.totalPages
                      }
                      onClick={() =>
                        handlePageChange(
                          pagination.currentPage + 1
                        )
                      }
                      className="flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                      <ChevronRight size={17} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
