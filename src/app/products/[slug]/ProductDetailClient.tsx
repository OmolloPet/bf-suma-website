'use client';

import { useState } from 'react';
import StarRating from '@/components/ui/StarRating';
import Button from '@/components/ui/Button';
import { useCurrency } from '@/context/CurrencyContext';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';

export default function ProductDetailClient({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<'description' | 'ingredients'>('description');
  const { format } = useCurrency();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem({
      product_id: product.id,
      slug: product.slug,
      name: product.name,
      price_usd: product.price_usd,
      image: product.images[0] ?? '',
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div>
      <h1 className="mb-2 font-display text-3xl font-black">{product.name}</h1>
      <div className="mb-4 flex items-center gap-3">
        <StarRating rating={product.rating} reviewCount={product.review_count} size={16} />
        <span className="text-xs text-white/40">|</span>
        <span className="text-xs text-teal">{product.category}</span>
      </div>

      <span className="mb-6 block font-accent text-3xl font-extrabold text-teal">
        {format(product.price_usd)}
      </span>

      <div className="mb-6 flex gap-0 border-b border-white/10">
        <button
          onClick={() => setTab('description')}
          className={`px-4 py-2 text-xs font-bold ${
            tab === 'description' ? 'border-b-2 border-teal text-teal' : 'text-white/40'
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setTab('ingredients')}
          className={`px-4 py-2 text-xs font-bold ${
            tab === 'ingredients' ? 'border-b-2 border-teal text-teal' : 'text-white/40'
          }`}
        >
          Ingredients
        </button>
      </div>

      <p className="mb-8 text-sm leading-relaxed text-white/60">
        {tab === 'description' ? product.description : product.ingredients}
      </p>

      <div className="mb-6 flex items-center gap-4">
        <span className="text-xs text-white/50">Quantity</span>
        <div className="flex items-center rounded-lg border border-white/10">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-1.5 text-sm text-white/60 hover:text-teal"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-1.5 text-sm text-white/60 hover:text-teal"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" size="lg" onClick={handleAddToCart} className="flex-1">
          {added ? '✓ Added to Cart' : 'Add to Cart'}
        </Button>
        <Button variant="primary" size="lg" className="flex-1">
          Buy Now
        </Button>
      </div>

      <details className="mt-8 rounded-xl border border-white/10 p-4 text-xs text-white/60">
        <summary className="cursor-pointer font-bold text-white/80">Shipping Information</summary>
        <p className="mt-2 leading-relaxed">
          Standard shipping (5-14 days) is free on orders over the local equivalent of $40 USD.
          Express shipping (2-5 days) available at checkout. Ships to 30+ countries.
        </p>
      </details>
    </div>
  );
}
