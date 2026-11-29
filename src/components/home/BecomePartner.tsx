
import {
  Building2,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const benefits = [
  "Showcase your equipment to potential renters",
  "Manage your equipment listings in one place",
  "Connect with customers looking for rental equipment",
  "Manage rental requests through your owner dashboard",
];

export default function BecomePartner() {
  return (
    <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] bg-[#0B1F16]">
          <div className="grid grid-cols-1 items-center gap-12 px-7 py-12 sm:px-12 lg:grid-cols-2 lg:px-16 lg:py-16">
            {/* Left Content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-sm font-semibold text-green-300">
                <Building2 size={17} />
                For Equipment Owners
              </div>

              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                Turn Your Equipment Into an{" "}
                <span className="text-green-400">
                  Opportunity
                </span>
              </h2>

              <p className="mt-5 text-base leading-7 text-green-100/75">
                Have equipment that is not always in use?
                Join Rentora, showcase your equipment, and connect
                with people looking for rental solutions.
              </p>

              <div className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-green-400"
                    />
                    <p className="text-sm leading-6 text-green-50/90">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/register"
                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-500"
              >
                Become an Owner
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-green-500/10 blur-2xl" />

              <div className="relative rounded-3xl border border-green-400/20 bg-[#10291D] p-7 sm:p-9">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/15 text-green-400">
                  <Building2 size={34} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Grow With Rentora
                </h3>

                <p className="mt-3 text-sm leading-7 text-green-100/70">
                  A convenient platform to organize your equipment
                  listings and reach potential customers.
                </p>

                <div className="mt-9 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-green-400/10 bg-white/5 p-5">
                    <Users
                      size={24}
                      className="text-green-400"
                    />
                    <p className="mt-4 text-sm font-semibold text-white">
                      Reach Renters
                    </p>
                    <p className="mt-1 text-xs text-green-100/60">
                      Connect with customers
                    </p>
                  </div>

                  <div className="rounded-2xl border border-green-400/10 bg-white/5 p-5">
                    <TrendingUp
                      size={24}
                      className="text-green-400"
                    />
                    <p className="mt-4 text-sm font-semibold text-white">
                      Manage Listings
                    </p>
                    <p className="mt-1 text-xs text-green-100/60">
                      Organize your equipment
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
