
import Link from "next/link";

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl border p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
          ✓
        </div>

        <h1 className="text-2xl font-bold">
          Payment submitted
        </h1>

        <p className="mt-3 text-muted-foreground">
          Thank you. Stripe has redirected you back to Rentora.
          Your rental confirmation is processed by our server
          after Stripe verifies the payment.
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          Please check My Rentals for the confirmed payment status.
        </p>

        <Link
          href="/customer/dashboard/my-rentals"
          className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 text-primary-foreground"
        >
          View My Rentals
        </Link>
      </div>
    </main>
  );
}
