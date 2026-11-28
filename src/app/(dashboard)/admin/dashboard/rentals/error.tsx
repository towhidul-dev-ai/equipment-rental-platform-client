"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function RentalsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle size={27} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Something went wrong
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          We couldn't display the rental dashboard. Please try again.
        </p>

        {process.env.NODE_ENV === "development" && (
          <p className="mt-3 break-words text-xs text-red-600">
            {error.message}
          </p>
        )}

        <button
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    </div>
  );
}