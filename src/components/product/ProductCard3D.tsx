'use client';

import { useRef, useState, MouseEvent } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import StarRating from '@/components/ui/StarRating';
import { useCurrency } from '@/context/CurrencyContext';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';

export default function ProductCard3D({ product }: { product: Product }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const { format } = useCurrency();
  const { addItem } = useCart();

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotation({
      x: (-y / rect.height) * 15,
      y: (x / rect.width) * 15,
    });
  }

  function handleMouseLeave() {
    setRotation({ x: 0, y: 0 });
  }

  function handleAddToCart(e: MouseEvent) {
    e.preventDefault();
    addItem({
      product_id: product.id,
      slug: product.slug,
      name: product.name,
      price_usd: product.price_usd,
      image: product.images[0] ?? '',
      quantity: 1,
    });
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md"
    >
      <Link href={`/products/${product.slug}`}>
        <div className="relative mx-auto mb-4 h-24 w-20 animate-float">
          {/* Placeholder bottle illustration — replace with product.images[0] */}
          <div className="absolute bottom-0 left-3 h-20 w-14 rounded-t-lg rounded-b-xl bg-gradient-to-br from-teal to-purple" />
          <div className="absolute top-0 left-5 h-5 w-10 rounded-t-md bg-gradient-to-br from-gold to-orange" />
        </div>

        {product.is_featured && (
          <span className="absolute right-4 top-4 rounded-full bg-teal/20 px-2 py-0.5 font-accent text-[10px] font-bold text-teal">
            Bestseller
          </span>
        )}

        <h3 className="mb-1 font-display text-base font-bold">{product.name}</h3>
        <p className="mb-3 line-clamp-2 text-xs text-white/50">{product.short_description}</p>
        <StarRating rating={product.rating} reviewCount={product.review_count} />
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-accent text-lg font-extrabold text-teal">
          {format(product.price_usd)}
        </span>
        <button
          onClick={handleAddToCart}
          className="rounded-md bg-brand-gradient px-3 py-1.5 font-accent text-xs font-bold text-white transition-transform hover:scale-105"
        >
          + Cart
        </button>
      </div>
    </motion.div>
  );
}
