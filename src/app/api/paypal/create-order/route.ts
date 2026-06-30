import { NextRequest, NextResponse } from 'next/server';
import { createPayPalOrder } from '@/lib/paypal';

export async function POST(req: NextRequest) {
  try {
    const { amount, currency, reference } = await req.json();

    if (!amount || !currency) {
      return NextResponse.json({ error: 'amount and currency are required' }, { status: 400 });
    }

    const order = await createPayPalOrder({ amount, currency, reference });
    return NextResponse.json(order);
  } catch (err) {
    console.error('PayPal create-order error', err);
    return NextResponse.json({ error: 'Failed to create PayPal order' }, { status: 500 });
  }
}
