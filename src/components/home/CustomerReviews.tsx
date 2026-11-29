
// import { Star, Quote } from "lucide-react";

// const reviews = [
//   {
//     name: "Rahim Ahmed",
//     role: "Construction Contractor",
//     rating: 5,
//     review:
//       "Rentora made it easier to find the equipment I needed for my construction project. The rental process was simple and convenient.",
//     initials: "RA",
//   },
//   {
//     name: "Nusrat Jahan",
//     role: "Event Organizer",
//     rating: 5,
//     review:
//       "I found the equipment I needed without having to purchase everything. Having flexible rental options is really helpful.",
//     initials: "NJ",
//   },
//   {
//     name: "Tanvir Hasan",
//     role: "Small Business Owner",
//     rating: 4,
//     review:
//       "A useful platform for businesses that need equipment occasionally. It saves time and gives us more rental options.",
//     initials: "TH",
//   },
//   {
//     name: "Sadia Islam",
//     role: "Agriculture Entrepreneur",
//     rating: 5,
//     review:
//       "Finding agricultural equipment for specific projects can be challenging. Rentora provides a convenient way to explore available options.",
//     initials: "SI",
//   },
// ];

// export default function CustomerReviews() {
//   return (
//     <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl">
//         {/* Heading */}
//         <div className="mx-auto mb-14 max-w-2xl text-center">
//           <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
//             <Star size={16} />
//             Customer Experiences
//           </div>

//           <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//             What People Say About{" "}
//             <span className="text-green-600">Rentora</span>
//           </h2>

//           <p className="mt-4 text-base leading-7 text-slate-600">
//             Discover how a convenient equipment rental experience
//             can help individuals and businesses complete their projects.
//           </p>
//         </div>

//         {/* Reviews */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {reviews.map((review) => (
//             <div
//               key={review.name}
//               className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
//             >
//               <Quote
//                 size={34}
//                 className="absolute right-6 top-6 text-green-100"
//               />

//               {/* Rating */}
//               <div className="mb-5 flex gap-1">
//                 {Array.from({ length: 5 }).map((_, index) => (
//                   <Star
//                     key={index}
//                     size={17}
//                     className={
//                       index < review.rating
//                         ? "fill-yellow-400 text-yellow-400"
//                         : "text-slate-200"
//                     }
//                   />
//                 ))}
//               </div>

//               {/* Review */}
//               <p className="min-h-[120px] text-sm leading-7 text-slate-600">
//                 "{review.review}"
//               </p>

//               {/* Customer */}
//               <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
//                   {review.initials}
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-slate-900">
//                     {review.name}
//                   </h3>
//                   <p className="mt-1 text-xs text-slate-500">
//                     {review.role}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rahim Ahmed",
    role: "Construction Contractor",
    rating: 5,
    review:
      "Rentora made it easier to find the equipment I needed for my construction project. The rental process was simple and convenient.",
    initials: "RA",
  },
  {
    name: "Nusrat Jahan",
    role: "Event Organizer",
    rating: 5,
    review:
      "I found the equipment I needed without having to purchase everything. Flexible rental options are really helpful.",
    initials: "NJ",
  },
  {
    name: "Tanvir Hasan",
    role: "Small Business Owner",
    rating: 4,
    review:
      "A useful platform for businesses that need equipment occasionally. It saves time and gives us more rental options.",
    initials: "TH",
  },
  {
    name: "Sadia Islam",
    role: "Agriculture Entrepreneur",
    rating: 5,
    review:
      "Finding agricultural equipment for specific projects can be challenging. Rentora provides a convenient way to explore available options.",
    initials: "SI",
  },
];

export default function CustomerReviews() {
  return (
    <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            <Star size={16} />
            Customer Experiences
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            What People Say About{" "}
            <span className="text-green-600">Rentora</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Explore the experiences and perspectives of equipment
            rental customers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, index) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -6 }}
              className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <Quote
                size={34}
                className="absolute right-6 top-6 text-green-100"
              />

              <div
                className="mb-5 flex gap-1"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    className={
                      i < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-200"
                    }
                  />
                ))}
              </div>

              <p className="min-h-[120px] text-sm leading-7 text-slate-600">
                "{review.review}"
              </p>

              <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
                  {review.initials}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {review.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Sample reviews for demonstration purposes.
        </p>
      </div>
    </section>
  );
}
