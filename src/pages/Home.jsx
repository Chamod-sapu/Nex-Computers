import HeroSection from "../components/home/HeroSection";
import CategoryGrid from "../components/home/CategoryGrid";
import FeaturedProducts from "../components/home/FeaturedProducts";
import SpecialOffers from "../components/home/SpecialOffers";
import BrandsSection from "../components/home/BrandsSection";
import ServiceSection from "../components/home/ServiceSection";
import NewsletterSection from "../components/home/NewsletterSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CategoryGrid />
      <SpecialOffers />
      <FeaturedProducts />
      <BrandsSection />
      <ServiceSection />
      <NewsletterSection />
    </main>
  );
}
