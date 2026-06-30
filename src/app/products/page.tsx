import { Metadata } from 'next';
import ProductCard3D from '@/components/product/ProductCard3D';
import { SEED_PRODUCTS } from '@/lib/seed-products';

export const metadata: Metadata = {
  title: 'Shop All Products | BF Suma Supplements',
  description: 'Browse our full range of premium natural health supplements.',
};

const CATEGORIES = [
  'Immune Support',
  'Weight Management',
  'Energy',
  'Beauty',
  'Detox',
  "Men's Health",
];

export default function ProductsPage() {
  // In production: fetch from Supabase with filters applied server-side or via searchParams
  const products = SEED_PRODUCTS;

  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10">
      <aside className="hidden w-52 shrink-0 md:block">
        <h3 className="mb-4 font-accent text-sm font-bold">Filters</h3>

        <div className="mb-6">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-white/40">
            Category
          </h4>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex items-center gap-2 text-xs text-white/60">
                <input type="checkbox" className="accent-teal" />
                {cat}
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-white/40">Rating</h4>
          <div className="space-y-2">
            {['★★★★★ only', '★★★★☆ and up', 'All ratings'].map((r, i) => (
              <label key={r} className="flex items-center gap-2 text-xs text-white/60">
                <input type="radio" name="rating" defaultChecked={i === 2} className="accent-teal" />
                {r}
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-white/40">
            Price Range
          </h4>
          <input type="range" min={0} max={100} defaultValue={70} className="w-full accent-teal" />
        </div>
      </aside>

      <div className="flex-1">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-xs text-white/50">Showing {products.length} products</span>
          <select className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
            <option>Sort: Bestselling</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest First</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard3D key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
