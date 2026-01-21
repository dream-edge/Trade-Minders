import { HeroSection } from '@/components/ui/HeroSection';
import { FeaturedCategories } from '@/components/ui/FeaturedCategories';
import { TrendingProducts } from '@/components/ui/TrendingProducts';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
    </>
  );
}
