
// "use client";

// import { useState } from "react";
// import {
//   CalendarDays,
//   Loader2,
//   Package,
//   ShieldCheck,
//   ArrowRight,
// } from "lucide-react";
// import { toast } from "sonner";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// interface RentEquipmentFormProps {
//   equipmentId: string;
//   maxQuantity: number;
//   rentalType: "daily" | "weekly" | "monthly";
// }

// function getToday() {
//   const date = new Date();
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// }

// export default function RentEquipmentForm({
//   equipmentId,
//   maxQuantity,
//   rentalType,
// }: RentEquipmentFormProps) {
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [loading, setLoading] = useState(false);

//   const handleRent = async () => {
//     if (!startDate || !endDate) {
//       toast.error("Please select your rental dates.");
//       return;
//     }

//     if (startDate < getToday()) {
//       toast.error("Start date cannot be in the past.");
//       return;
//     }

//     if (endDate < startDate) {
//       toast.error("End date cannot be before start date.");
//       return;
//     }

//     if (
//       !Number.isInteger(quantity) ||
//       quantity < 1 ||
//       quantity > maxQuantity
//     ) {
//       toast.error("Please select a valid quantity.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_URL}/api/rent`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify({
//           equipmentId,
//           startDate,
//           endDate,
//           quantity,
//         }),
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Unable to create your rental."
//         );
//       }

//       // Only redirect when the backend returns a valid
//       // checkout URL from a configured payment provider.
//       if (result.data?.checkoutUrl) {
//         window.location.assign(result.data.checkoutUrl);
//         return;
//       }

//       // The booking may have been created without payment.
//       if (result.data?.rentalId) {
//         toast.success("Your rental request was submitted.");
//         return;
//       }

//       throw new Error("The server returned an unexpected response.");
//     } catch (error) {
//       console.error("Rental request error:", error);

//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mt-6 overflow-hidden rounded-2xl border bg-card shadow-sm">
//       {/* Header */}
//       <div className="border-b bg-muted/30 p-5">
//         <div className="flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
//             <Package className="h-5 w-5 text-primary" />
//           </div>

//           <div>
//             <h3 className="text-lg font-bold">
//               Request to Rent
//             </h3>
//             <p className="text-sm text-muted-foreground">
//               Choose your rental period and quantity.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="space-y-5 p-5">
//         {/* Rental dates */}
//         <div className="grid gap-4 sm:grid-cols-2">
//           <div>
//             <label
//               htmlFor="startDate"
//               className="mb-2 block text-sm font-medium"
//             >
//               Start date
//             </label>

//             <div className="relative">
//               <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

//               <input
//                 id="startDate"
//                 type="date"
//                 min={getToday()}
//                 value={startDate}
//                 onChange={(event) => {
//                   const value = event.target.value;
//                   setStartDate(value);

//                   if (endDate && value > endDate) {
//                     setEndDate("");
//                   }
//                 }}
//                 className="w-full rounded-lg border bg-background px-3 py-2.5 pl-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
//               />
//             </div>
//           </div>

//           <div>
//             <label
//               htmlFor="endDate"
//               className="mb-2 block text-sm font-medium"
//             >
//               End date
//             </label>

//             <div className="relative">
//               <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

//               <input
//                 id="endDate"
//                 type="date"
//                 min={startDate || getToday()}
//                 value={endDate}
//                 onChange={(event) =>
//                   setEndDate(event.target.value)
//                 }
//                 className="w-full rounded-lg border bg-background px-3 py-2.5 pl-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Quantity */}
//         <div>
//           <label
//             htmlFor="quantity"
//             className="mb-2 block text-sm font-medium"
//           >
//             Quantity
//           </label>

//           <input
//             id="quantity"
//             type="number"
//             min={1}
//             max={maxQuantity}
//             value={quantity}
//             onChange={(event) => {
//               const value = event.target.value;

//               if (value === "") {
//                 setQuantity(0);
//                 return;
//               }

//               const parsed = Number(value);

//               if (Number.isInteger(parsed)) {
//                 setQuantity(
//                   Math.min(maxQuantity, Math.max(1, parsed))
//                 );
//               }
//             }}
//             onBlur={() => {
//               if (quantity < 1) setQuantity(1);
//             }}
//             className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
//           />

//           <p className="mt-1.5 text-xs text-muted-foreground">
//             Available stock: {maxQuantity} units
//           </p>
//         </div>

//         {/* Rental summary */}
//         <div className="rounded-xl bg-muted/40 p-4">
//           <div className="flex items-center justify-between text-sm">
//             <span className="text-muted-foreground">
//               Billing period
//             </span>
//             <span className="font-semibold capitalize">
//               {rentalType}
//             </span>
//           </div>

//           <div className="mt-3 flex items-center justify-between text-sm">
//             <span className="text-muted-foreground">
//               Selected quantity
//             </span>
//             <span className="font-semibold">
//               {quantity} {quantity === 1 ? "unit" : "units"}
//             </span>
//           </div>

//           {startDate && endDate && (
//             <div className="mt-3 flex items-center justify-between gap-3 text-sm">
//               <span className="text-muted-foreground">
//                 Rental period
//               </span>
//               <span className="text-right font-semibold">
//                 {startDate} – {endDate}
//               </span>
//             </div>
//           )}
//         </div>

//         {/* Payment information */}
//         <div className="flex items-start gap-2 text-xs text-muted-foreground">
//           <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
//           <p>
//             Your rental request will be checked for availability.
//             The final rental amount will be calculated by the server.
//           </p>
//         </div>

//         {/* Submit */}
//         <button
//           type="button"
//           onClick={handleRent}
//           disabled={loading || maxQuantity < 1}
//           className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
//         >
//           {loading ? (
//             <>
//               <Loader2 className="h-4 w-4 animate-spin" />
//               Processing request...
//             </>
//           ) : (
//             <>
//               Request to Rent
//               <ArrowRight className="h-4 w-4" />
//             </>
//           )}
//         </button>

//         {maxQuantity < 1 && (
//           <p className="text-center text-sm text-destructive">
//             This equipment is currently unavailable.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import {
  CalendarDays,
  Loader2,
  Package,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api/apiFetch";

interface RentEquipmentFormProps {
  equipmentId: string;
  maxQuantity: number;
  rentalType: "daily" | "weekly" | "monthly";
}

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function RentEquipmentForm({
  equipmentId,
  maxQuantity,
  rentalType,
}: RentEquipmentFormProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleRent = async () => {
    if (!startDate || !endDate) {
      toast.error("Please select your rental dates.");
      return;
    }

    if (startDate < getToday()) {
      toast.error("Start date cannot be in the past.");
      return;
    }

    if (endDate < startDate) {
      toast.error("End date cannot be before start date.");
      return;
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > maxQuantity
    ) {
      toast.error("Please select a valid quantity.");
      return;
    }

    try {
      setLoading(true);

      // apiFetch automatically attaches the Better Auth JWT.
      const result = await apiFetch("/api/rent", {
        method: "POST",
        body: JSON.stringify({
          equipmentId,
          startDate,
          endDate,
          quantity,
        }),
      });

      // Redirect to checkout when the backend provides a URL.
      if (result.data?.checkoutUrl) {
        window.location.assign(result.data.checkoutUrl);
        return;
      }

      // Booking created without payment.
      if (result.data?.rentalId) {
        toast.success("Your rental request was submitted.");
        return;
      }

      throw new Error(
        "The server returned an unexpected response."
      );
    } catch (error) {
      console.error("Rental request error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="border-b bg-muted/30 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h3 className="text-lg font-bold">
              Request to Rent
            </h3>
            <p className="text-sm text-muted-foreground">
              Choose your rental period and quantity.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5">
        {/* Rental dates */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="startDate"
              className="mb-2 block text-sm font-medium"
            >
              Start date
            </label>

            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                id="startDate"
                type="date"
                min={getToday()}
                value={startDate}
                onChange={(event) => {
                  const value = event.target.value;
                  setStartDate(value);

                  if (endDate && value > endDate) {
                    setEndDate("");
                  }
                }}
                className="w-full rounded-lg border bg-background px-3 py-2.5 pl-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="endDate"
              className="mb-2 block text-sm font-medium"
            >
              End date
            </label>

            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                id="endDate"
                type="date"
                min={startDate || getToday()}
                value={endDate}
                onChange={(event) =>
                  setEndDate(event.target.value)
                }
                className="w-full rounded-lg border bg-background px-3 py-2.5 pl-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>

        {/* Quantity */}
        <div>
          <label
            htmlFor="quantity"
            className="mb-2 block text-sm font-medium"
          >
            Quantity
          </label>

          <input
            id="quantity"
            type="number"
            min={1}
            max={maxQuantity}
            value={quantity}
            onChange={(event) => {
              const value = event.target.value;

              if (value === "") {
                setQuantity(0);
                return;
              }

              const parsed = Number(value);

              if (Number.isInteger(parsed)) {
                setQuantity(
                  Math.min(maxQuantity, Math.max(1, parsed))
                );
              }
            }}
            onBlur={() => {
              if (quantity < 1) setQuantity(1);
            }}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />

          <p className="mt-1.5 text-xs text-muted-foreground">
            Available stock: {maxQuantity} units
          </p>
        </div>

        {/* Rental summary */}
        <div className="rounded-xl bg-muted/40 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Billing period
            </span>
            <span className="font-semibold capitalize">
              {rentalType}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Selected quantity
            </span>
            <span className="font-semibold">
              {quantity} {quantity === 1 ? "unit" : "units"}
            </span>
          </div>

          {startDate && endDate && (
            <div className="mt-3 flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                Rental period
              </span>
              <span className="text-right font-semibold">
                {startDate} – {endDate}
              </span>
            </div>
          )}
        </div>

        {/* Payment information */}
        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p>
            Your rental request will be checked for availability.
            The final rental amount will be calculated by the server.
          </p>
        </div>

        {/* Submit */}
        <button
          type="button"
          onClick={handleRent}
          disabled={loading || maxQuantity < 1}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing request...
            </>
          ) : (
            <>
              Request to Rent
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        {maxQuantity < 1 && (
          <p className="text-center text-sm text-destructive">
            This equipment is currently unavailable.
          </p>
        )}
      </div>
    </div>
  );
}
