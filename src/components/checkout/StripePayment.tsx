'use client';

import { useState, useEffect } from 'react';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import axios from 'axios';
import { getStripeClient } from '@/lib/stripe';
import Button from '@/components/ui/Button';

interface StripePaymentProps {
  amount: number;
  currency: string;
  orderReference: string;
  onSuccess: (paymentIntentId: string) => void;
}

function CheckoutForm({ onSuccess }: { onSuccess: (id: string) => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    setError(null);

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (stripeError) {
      setError(stripeError.message ?? 'Payment failed. Please try again.');
      setLoading(false);
      return;
    }

    if (paymentIntent?.status === 'succeeded') {
      onSuccess(paymentIntent.id);
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      {error && <p className="mt-3 text-xs text-crimson">{error}</p>}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="mt-5 w-full"
        disabled={!stripe || loading}
      >
        {loading ? 'Processing…' : 'Pay Now →'}
      </Button>
    </form>
  );
}

export default function StripePayment({ amount, currency, orderReference, onSuccess }: StripePaymentProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  useEffect(() => {
    axios
      .post('/api/stripe/create-payment-intent', { amount, currency, reference: orderReference })
      .then((res) => setClientSecret(res.data.clientSecret));
  }, [amount, currency, orderReference]);

  if (!clientSecret) {
    return <p className="text-center text-xs text-white/40">Loading secure payment form…</p>;
  }

  return (
    <Elements
      stripe={getStripeClient()}
      options={{ clientSecret, appearance: { theme: 'night', variables: { colorPrimary: '#00B4CC' } } }}
    >
      <CheckoutForm onSuccess={onSuccess} />
    </Elements>
  );
}
