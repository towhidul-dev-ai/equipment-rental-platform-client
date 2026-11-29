
import {
  Search,
  ClipboardCheck,
  Truck,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find Equipment",
    description:
      "Browse available equipment by category and explore the details to find the right match for your project.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Book Your Equipment",
    description:
      "Choose your rental period, review the rental information, and submit your booking request.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Get Your Equipment",
    description:
      "Coordinate with the equipment owner and get ready to use the equipment for your project.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Simple Rental Process
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How <span className="text-green-600">Rentora</span> Works
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Getting the equipment you need is simple.
            Follow three easy steps to get started.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative text-center"
              >
                <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-green-100 text-green-700">
                  <Icon size={34} strokeWidth={1.8} />

                  <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-green-600 text-xs font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/equipment"
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-700"
          >
            Start Exploring
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
