import ProductCard3D from '@/components/product/ProductCard3D';
import type { Product } from '@/types';

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Our Collection
        </p>
        <h2 className="mb-3 font-display text-3xl font-bold md:text-4xl">Featured Products</h2>
        <p className="mb-10 max-w-md text-sm text-white/50">
          Scientifically formulated supplements for every health goal.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard3D key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
