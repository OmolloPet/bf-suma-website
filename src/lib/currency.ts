import axios from 'axios';
import { getSupabaseAdmin } from './supabase';
import type { CurrencyCode, ExchangeRates } from '@/types';

export const SUPPORTED_CURRENCIES: CurrencyCode[] = [
  'USD',
  'KES',
  'EUR',
  'GBP',
  'UGX',
  'TZS',
  'ZAR',
];

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  KES: 'KES ',
  EUR: '€',
  GBP: '£',
  UGX: 'USh ',
  TZS: 'TSh ',
  ZAR: 'R',
};

const CACHE_KEY = 'usd_rates';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

/**
 * Fetches the latest USD exchange rates, using a Supabase-backed cache
 * to avoid hitting the rate-limited free API on every page load.
 */
export async function getExchangeRates(): Promise<ExchangeRates> {
  const supabase = getSupabaseAdmin();

  const { data: cached } = await supabase
    .from('currency_cache')
    .select('*')
    .eq('key', CACHE_KEY)
    .single();

  if (cached && Date.now() - new Date(cached.fetched_at).getTime() < CACHE_TTL_MS) {
    return cached.payload as ExchangeRates;
  }

  const { data } = await axios.get('https://api.exchangerate-api.com/v4/latest/USD');

  const rates: ExchangeRates = {
    base: 'USD',
    rates: data.rates,
    fetched_at: new Date().toISOString(),
  };

  await supabase
    .from('currency_cache')
    .upsert({ key: CACHE_KEY, payload: rates, fetched_at: rates.fetched_at });

  return rates;
}

/**
 * Converts a USD-denominated price to the target currency.
 * All product prices are stored in USD in the database; conversion happens at display time.
 */
export function convertFromUsd(
  amountUsd: number,
  targetCurrency: CurrencyCode,
  rates: Record<string, number>
): number {
  const rate = rates[targetCurrency] ?? 1;
  return Math.round(amountUsd * rate * 100) / 100;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  // KES/UGX/TZS conventionally show no decimals in everyday pricing
  const noDecimals = ['KES', 'UGX', 'TZS'].includes(currency);
  const formatted = noDecimals
    ? Math.round(amount).toLocaleString()
    : amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${symbol}${formatted}`;
}
