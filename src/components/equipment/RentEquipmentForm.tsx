
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Loader2,
  Package,
  ShieldCheck,
  ArrowRight,
  X,
  MapPin,
  Phone,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api/apiFetch";
import { authClient } from "@/lib/auth-client";

interface RentEquipmentFormProps {
  equipmentId: string;
  maxQuantity: number;
  rentalType: "daily" | "weekly" | "monthly";
}

interface RentResponse {
  success: boolean;
  message?: string;
  checkoutUrl?: string;
  rentalId?: string;
  totalAmount?: number;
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
  const { data: session, isPending: sessionPending } =
    authClient.useSession();

  const customerId = session?.user?.id;
  const role = session?.user?.role;

  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setStartDate("");
    setEndDate("");
    setQuantity(1);
    setContactNumber("");
    setDeliveryAddress("");
    setAdditionalNotes("");
  };

  const closeModal = () => {
    if (loading) return;
    setIsOpen(false);
  };

  const handleRent = async () => {
    // Check session
    if (sessionPending) {
      toast.error("Please wait while your session loads.");
      return;
    }

    if (!customerId) {
      toast.error("Please sign in before booking equipment.");
      return;
    }

    if (role !== "customer") {
      toast.error("Only customer accounts can book equipment.");
      return;
    }

    // Validate rental dates
    if (!startDate || !endDate) {
      toast.error("Please select your rental dates.");
      return;
    }

    if (startDate < getToday()) {
      toast.error("Start date cannot be in the past.");
      return;
    }

    if (endDate <= startDate) {
      toast.error("End date must be after the start date.");
      return;
    }

    // Validate quantity
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > maxQuantity
    ) {
      toast.error("Please select a valid quantity.");
      return;
    }

    // Validate contact number
    const normalizedPhone = contactNumber.trim();

    if (!normalizedPhone) {
      toast.error("Please enter your contact number.");
      return;
    }

    const phoneDigits = normalizedPhone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      toast.error("Please enter a valid contact number.");
      return;
    }

    // Validate delivery address
    if (deliveryAddress.trim().length < 5) {
      toast.error("Please enter your complete delivery address.");
      return;
    }

    try {
      setLoading(true);

      const result = await apiFetch<RentResponse>("/api/rent", {
        method: "POST",
        body: JSON.stringify({
          equipmentId,
          startDate,
          endDate,
          quantity,
          contactNumber: normalizedPhone,
          deliveryAddress: deliveryAddress.trim(),
          additionalNotes: additionalNotes.trim(),
        }),
      });

      // Redirect to Stripe Checkout
      if (result.success && result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }

      // Handle successful rental without Checkout URL
      if (result.success && result.rentalId) {
        toast.success("Your rental request was submitted.");
        setIsOpen(false);
        resetForm();
        return;
      }

      throw new Error(
        result.message || "The server returned an unexpected response."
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
    <>
      {/* Open Booking Modal */}
      <button
        type="button"
        onClick={() => {
          if (sessionPending) {
            toast.error("Please wait while your session loads.");
            return;
          }

          if (!customerId) {
            toast.error("Please sign in before booking.");
            return;
          }

          if (role !== "customer") {
            toast.error("Only customers can book equipment.");
            return;
          }

          setIsOpen(true);
        }}
        disabled={maxQuantity < 1 || sessionPending}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CalendarDays className="h-5 w-5" />
        Book Now
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* Booking Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-background shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b bg-muted/30 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Package className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h2
                    id="booking-modal-title"
                    className="text-xl font-bold"
                  >
                    Book Equipment
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Complete your rental information.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                aria-label="Close booking modal"
                className="rounded-lg p-2 transition hover:bg-muted disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 sm:p-6">
              {/* Rental Dates */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  Rental Period
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="startDate"
                      className="mb-2 block text-sm font-medium"
                    >
                      Rental Start Date *
                    </label>

                    <input
                      id="startDate"
                      type="date"
                      min={getToday()}
                      value={startDate}
                      onChange={(event) => {
                        const value = event.target.value;
                        setStartDate(value);

                        if (endDate && value >= endDate) {
                          setEndDate("");
                        }
                      }}
                      className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="endDate"
                      className="mb-2 block text-sm font-medium"
                    >
                      Rental End Date *
                    </label>

                    <input
                      id="endDate"
                      type="date"
                      min={startDate || getToday()}
                      value={endDate}
                      onChange={(event) =>
                        setEndDate(event.target.value)
                      }
                      className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label
                  htmlFor="quantity"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <Package className="h-4 w-4 text-primary" />
                  Required Quantity *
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
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <p className="mt-1 text-xs text-muted-foreground">
                  Available stock: {maxQuantity} units
                </p>
              </div>

              {/* Contact Number */}
              <div>
                <label
                  htmlFor="contactNumber"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  Contact Number *
                </label>

                <input
                  id="contactNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your contact number"
                  value={contactNumber}
                  onChange={(event) =>
                    setContactNumber(event.target.value)
                  }
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Delivery Address */}
              <div>
                <label
                  htmlFor="deliveryAddress"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  Delivery Address *
                </label>

                <textarea
                  id="deliveryAddress"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="Enter your complete delivery address..."
                  value={deliveryAddress}
                  onChange={(event) =>
                    setDeliveryAddress(event.target.value)
                  }
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Additional Notes */}
              <div>
                <label
                  htmlFor="additionalNotes"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <FileText className="h-4 w-4 text-primary" />
                  Additional Notes
                  <span className="font-normal text-muted-foreground">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="additionalNotes"
                  rows={3}
                  maxLength={1000}
                  placeholder="Any special instructions or additional information..."
                  value={additionalNotes}
                  onChange={(event) =>
                    setAdditionalNotes(event.target.value)
                  }
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <p className="mt-1 text-right text-xs text-muted-foreground">
                  {additionalNotes.length}/1000
                </p>
              </div>

              {/* Booking Summary */}
              <div className="rounded-xl bg-muted/40 p-4">
                <h3 className="mb-3 font-semibold">
                  Booking Summary
                </h3>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Billing period
                    </span>

                    <span className="font-semibold capitalize">
                      {rentalType}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Quantity
                    </span>

                    <span className="font-semibold">
                      {quantity} {quantity === 1 ? "unit" : "units"}
                    </span>
                  </div>

                  {startDate && endDate && (
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">
                        Rental period
                      </span>

                      <span className="text-right font-semibold">
                        {startDate} – {endDate}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Security Information */}
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                <p>
                  Your rental dates, quantity and equipment
                  availability will be verified by the Rentora
                  server. Final rental charges are calculated
                  securely by the server.
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="flex-1 rounded-xl border px-5 py-3 font-semibold transition hover:bg-muted disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleRent}
                  disabled={loading || maxQuantity < 1}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Continue to Payment
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
