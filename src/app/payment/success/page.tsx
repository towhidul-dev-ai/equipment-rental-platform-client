
"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, RefreshCw, AlertCircle } from "lucide-react";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/customer/dashboard/my-rentals");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        {sessionId ? (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-9 w-9 text-green-600" />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Payment Submitted!
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Thank you for your payment. Stripe is verifying your
              transaction. Your rental status will update after the
              payment is confirmed by our server.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
              <RefreshCw className="h-4 w-4 animate-spin" />
              Redirecting to My Rentals...
            </div>
          </>
        ) : (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
              <AlertCircle className="h-9 w-9 text-amber-600" />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Payment Session Missing
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              We could not find your Stripe checkout session.
              Please check your rental history before trying again.
            </p>
          </>
        )}

        <Link
          href="/customer/dashboard/my-rentals"
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          Go to My Rentals
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <RefreshCw className="h-5 w-5 animate-spin" />
            Loading payment information...
          </div>
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
