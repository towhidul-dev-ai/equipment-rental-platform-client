
import {
  BadgeCheck,
  CalendarDays,
  CreditCard,
  Wallet,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const benefits = [
  {
    icon: Wallet,
    title: "Affordable Rental Prices",
    description:
      "Find quality equipment at competitive rental rates. Pay only for the equipment and rental period you need.",
    color: "bg-green-100 text-green-700",
  },
  {
    icon: BadgeCheck,
    title: "Verified Equipment Owners",
    description:
      "Connect with trusted equipment owners and explore approved listings for a more reliable rental experience.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: CalendarDays,
    title: "Flexible Rental Periods",
    description:
      "Choose rental periods that fit your project schedule, whether you need equipment daily, weekly, or monthly.",
    color: "bg-orange-100 text-orange-700",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description:
      "Enjoy a transparent rental process with clear pricing and secure payment options as they become available.",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            <ShieldCheck size={16} />
            The Rentora Advantage
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Why Choose{" "}
            <span className="text-green-600">Rentora?</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            We make equipment rental simpler, more convenient, and
            accessible. Discover a smarter way to find and rent the
            equipment your project needs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${benefit.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <span className="text-sm font-bold text-green-600">
                  0{index + 1}
                </span>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {benefit.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-green-500 transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-[#0B1F16] px-6 py-10 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to find the right equipment?
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-green-100/80">
                Explore available equipment and find what your next
                project needs.
              </p>
            </div>

            <Link
              href="/equipment"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-500"
            >
              Explore Equipment
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
