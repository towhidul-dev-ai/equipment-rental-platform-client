
import Link from "next/link";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl border p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl text-amber-700">
          !
        </div>

        <h1 className="text-2xl font-bold">
          Payment cancelled
        </h1>

        <p className="mt-3 text-muted-foreground">
          You left the Stripe checkout page before completing
          your payment.
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          Your rental may remain pending until the checkout
          session expires. No payment is marked as paid unless
          our server receives a verified Stripe webhook.
        </p>

        <Link
          href="/equipment"
          className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 text-primary-foreground"
        >
          Browse Equipment
        </Link>
      </div>
    </main>
  );
}
