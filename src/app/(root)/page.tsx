// import FeaturedEquipment from "@/components/home/FeaturedEquipment";
// import Hero from "@/components/home/Hero";
// import Image from "next/image";

import BecomePartner from "@/components/home/BecomePartner";
import Categories from "@/components/home/Categories";
import CustomerReviews from "@/components/home/CustomerReviews";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import HeroBanner from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";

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
    <Categories></Categories>
    <WhyChooseUs></WhyChooseUs>
    <CustomerReviews></CustomerReviews>
    <HowItWorks></HowItWorks>
    <BecomePartner></BecomePartner>
      {/* Other homepage sections will go here */}
    </main>
  );
}
