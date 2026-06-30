import { NextResponse } from 'next/server';
import { getExchangeRates } from '@/lib/currency';

export async function GET() {
  try {
    const rates = await getExchangeRates();
    return NextResponse.json(rates);
  } catch (err) {
    console.error('Currency rates fetch error', err);
    // Fallback static rates so the UI never breaks if the external API is down
    return NextResponse.json({
      base: 'USD',
      rates: { USD: 1, KES: 130, EUR: 0.92, GBP: 0.79, UGX: 3700, TZS: 2500, ZAR: 18.5 },
      fetched_at: new Date().toISOString(),
    });
  }
}
