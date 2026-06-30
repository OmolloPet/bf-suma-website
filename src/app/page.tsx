import HeroSection from '@/components/sections/HeroSection';
import TrustBar from '@/components/sections/TrustBar';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import StatsSection from '@/components/sections/StatsSection';
import HowToBuy from '@/components/sections/HowToBuy';
import PaymentMethods from '@/components/sections/PaymentMethods';
import Testimonials from '@/components/sections/Testimonials';
import DistributorBanner from '@/components/sections/DistributorBanner';
import BlogPreview from '@/components/sections/BlogPreview';
import { SEED_PRODUCTS } from '@/lib/seed-products';
import { getBlogPosts } from '@/lib/sanity';

export default async function HomePage() {
  // In production, fetch from Supabase: supabase.from('products').select('*').eq('is_featured', true)
  const products = SEED_PRODUCTS;

  // Sanity blog posts — gracefully falls back to empty array if Sanity isn't configured yet
  let posts: Awaited<ReturnType<typeof getBlogPosts>> = [];
  try {
    posts = await getBlogPosts(3);
  } catch {
    posts = [];
  }

  return (
    <>
      <HeroSection />
      <TrustBar />
      <FeaturedProducts products={products} />
      <StatsSection />
      <HowToBuy />
      <PaymentMethods />
      <Testimonials />
      <DistributorBanner />
      <BlogPreview posts={posts} />
    </>
  );
}
