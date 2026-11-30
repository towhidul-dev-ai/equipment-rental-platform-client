
import { Suspense } from "react";
import EquipmentListingClient from "@/components/equipment/EquipmentListingClient";

export default function EquipmentPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50">
          <div className="h-64 animate-pulse bg-[#0B1F16]" />
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl bg-slate-200"
                />
              ))}
            </div>
          </div>
        </main>
      }
    >
      <EquipmentListingClient />
    </Suspense>
  );
}
