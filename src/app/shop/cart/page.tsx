'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import Button from '@/components/ui/Button';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotalUsd } = useCart();
  const { format } = useCurrency();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="mb-3 font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="mb-6 text-sm text-white/50">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link href="/products">
          <Button variant="primary">Browse Products</Button>
        </Link>
      </div>
    );
  }

  const shippingUsd = subtotalUsd > 40 ? 0 : 8;
  const totalUsd = subtotalUsd + shippingUsd;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-8 font-display text-2xl font-bold">Your Cart</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.product_id}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4"
            >
              <div className="h-14 w-10 rounded-md bg-gradient-to-br from-teal to-purple" />
              <div className="flex-1">
                <h3 className="font-display text-sm font-bold">{item.name}</h3>
                <span className="text-xs text-white/40">{format(item.price_usd)} each</span>
              </div>
              <div className="flex items-center rounded-lg border border-white/10">
                <button
                  onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                  className="px-2.5 py-1 text-sm text-white/60 hover:text-teal"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-7 text-center text-xs">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                  className="px-2.5 py-1 text-sm text-white/60 hover:text-teal"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="w-20 text-right font-accent text-sm font-bold text-teal">
                {format(item.price_usd * item.quantity)}
              </span>
              <button
                onClick={() => removeItem(item.product_id)}
                className="text-white/30 hover:text-crimson"
                aria-label="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-4 font-accent text-sm font-bold">Order Summary</h2>
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span>Subtotal</span>
            <span>{format(subtotalUsd)}</span>
          </div>
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span>Shipping</span>
            <span className={shippingUsd === 0 ? 'text-green' : ''}>
              {shippingUsd === 0 ? 'Free' : format(shippingUsd)}
            </span>
          </div>
          <div className="mt-3 flex justify-between border-t border-white/10 pt-3 text-sm font-bold">
            <span>Total</span>
            <span className="text-teal">{format(totalUsd)}</span>
          </div>
          <Link href="/shop/checkout" className="mt-5 block">
            <Button variant="primary" size="lg" className="w-full">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
