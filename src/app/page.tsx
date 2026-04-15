import HeroSection from "@/components/home/HeroSection";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import BrowseByCities from "@/components/home/BrowseByCities";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProperties />
      <BrowseByCities />
      <WhyChooseUs />
    </>
  );
}
