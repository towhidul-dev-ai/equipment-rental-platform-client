// import FeaturedEquipment from "@/components/home/FeaturedEquipment";
// import Hero from "@/components/home/Hero";
// import Image from "next/image";

import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import HeroBanner from "@/components/home/Hero";

// export default function Home() {
//   return (
//     // <h1>Homepage</h1>
//     <Hero></Hero>
//     <FeaturedEquipment></FeaturedEquipment>
//   );
// }




export default function HomePage() {
  return (
    <main>
    <HeroBanner></HeroBanner>
    <FeaturedEquipment></FeaturedEquipment>

      {/* Other homepage sections will go here */}
    </main>
  );
}
