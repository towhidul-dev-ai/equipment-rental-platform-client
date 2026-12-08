
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Search,
  Compass,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-6 py-16">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-100/60 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b808_1px,transparent_1px),linear-gradient(to_bottom,#94a3b808_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <section className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Brand */}
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-slate-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Compass size={21} />
          </span>
          Rentora
        </Link>

        {/* 404 Illustration */}
        <div className="relative mb-8">
          <p className="select-none text-[clamp(8rem,25vw,15rem)] font-black leading-none tracking-tighter text-blue-100">
            404
          </p>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-100/50 sm:h-24 sm:w-24">
              <Search className="h-10 w-10 text-blue-600 sm:h-12 sm:w-12" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-lg">
          <span className="mb-4 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Page not found
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Oops! We couldn't find that page.
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg">
            The page you're looking for may have been moved, removed, or
            temporarily unavailable. Let's help you find your way back.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            href="/equipment"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            Explore Equipment
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-slate-200 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-blue-600"
          >
            <ArrowLeft size={15} />
            Return to Rentora
          </Link>

          <p className="mt-4 text-xs text-slate-400">
             Rentora. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
