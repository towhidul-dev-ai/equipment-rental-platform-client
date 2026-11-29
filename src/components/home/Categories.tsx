
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Construction,
  Camera,
  Car,
  Tractor,
  Laptop,
  PartyPopper,
  SprayCan,
  Forklift,
  Zap,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Construction Equipment",
    icon: Construction,
    description: "Machinery and tools for construction projects.",
  },
  {
    name: "Photography Equipment",
    icon: Camera,
    description: "Cameras and gear for creative work.",
  },
  {
    name: "Vehicles & Transportation",
    icon: Car,
    description: "Vehicles for your transportation needs.",
  },
  {
    name: "Agriculture Equipment",
    icon: Tractor,
    description: "Equipment for farming and agriculture.",
  },
  {
    name: "Electronics",
    icon: Laptop,
    description: "Electronic devices for different projects.",
  },
  {
    name: "Event Equipment",
    icon: PartyPopper,
    description: "Equipment for events and occasions.",
  },
  {
    name: "Cleaning Equipment",
    icon: SprayCan,
    description: "Professional cleaning tools and machines.",
  },
  {
    name: "Material Handling",
    icon: Forklift,
    description: "Equipment for moving and handling materials.",
  },
  {
    name: "Power Equipment",
    icon: Zap,
    description: "Power tools for your everyday projects.",
  },
];

export default function Categories() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              Explore Categories
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Find Equipment by{" "}
              <span className="text-green-600">Category</span>
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore different equipment categories and find the
              right tools for your next project.
            </p>
          </div>

          <Link
            href="/equipment"
            className="inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800"
          >
            Explore All Equipment
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={`/equipment?category=${encodeURIComponent(category.name)}`}
                  className="group flex h-full items-start gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-green-300 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 transition group-hover:text-green-700">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {category.description}
                    </p>

                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-green-700">
                      Browse Category
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
