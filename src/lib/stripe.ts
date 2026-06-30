import Stripe from 'stripe';
import { loadStripe, Stripe as StripeClient } from '@stripe/stripe-js';

// Server-side Stripe instance — only import this in API routes / server components
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

// Client-side Stripe.js singleton loader
let stripePromise: Promise<StripeClient | null>;
export function getStripeClient() {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
  }
  return stripePromise;
}

// Stripe amounts are in the smallest currency unit (cents).
// Zero-decimal currencies (e.g. JPY, KES is NOT zero-decimal) need special handling —
// KES is treated as 2-decimal by Stripe, so multiply by 100 as usual.
export function toStripeAmount(amount: number, currency: string): number {
  const zeroDecimalCurrencies = ['jpy', 'krw', 'vnd'];
  if (zeroDecimalCurrencies.includes(currency.toLowerCase())) {
    return Math.round(amount);
  }
  return Math.round(amount * 100);
}
