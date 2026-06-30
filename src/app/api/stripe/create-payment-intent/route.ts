import { NextRequest, NextResponse } from 'next/server';
import { stripe, toStripeAmount } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const { amount, currency, reference } = await req.json();

    if (!amount || !currency) {
      return NextResponse.json({ error: 'amount and currency are required' }, { status: 400 });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: toStripeAmount(amount, currency),
      currency: currency.toLowerCase(),
      metadata: { order_reference: reference ?? '' },
      automatic_payment_methods: { enabled: true },
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Stripe create-payment-intent error', err);
    return NextResponse.json({ error: 'Failed to create payment intent' }, { status: 500 });
  }
}
