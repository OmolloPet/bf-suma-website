import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { SEED_PRODUCTS } from '@/lib/seed-products';
import ProductDetailClient from './ProductDetailClient';

const ProductViewer3D = dynamic(() => import('@/components/3d/ProductViewer3D'), { ssr: false });

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = SEED_PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | BF Suma Supplements`,
    description: product.short_description,
  };
}

export default function ProductDetailPage({ params }: PageProps) {
  // In production: fetch single product from Supabase by slug
  const product = SEED_PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const related = SEED_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
          <ProductViewer3D />
        </div>
        <ProductDetailClient product={product} />
      </div>

      <div className="mt-16">
        <h2 className="mb-6 font-display text-2xl font-bold">Frequently Bought Together</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {related.map((p) => (
            <a
              key={p.id}
              href={`/products/${p.slug}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-teal/30"
            >
              <h3 className="mb-1 font-display text-sm font-bold">{p.name}</h3>
              <p className="text-xs text-white/50">{p.short_description}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
