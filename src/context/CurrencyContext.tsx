'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import axios from 'axios';
import type { CurrencyCode, ExchangeRates } from '@/types';
import { convertFromUsd, formatCurrency } from '@/lib/currency';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  rates: Record<string, number>;
  convert: (amountUsd: number) => number;
  format: (amountUsd: number) => string;
  loading: boolean;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

const STORAGE_KEY = 'bf-suma-currency';

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('KES');
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (stored) setCurrencyState(stored);

    axios
      .get<ExchangeRates>('/api/currency/rates')
      .then((res) => setRates(res.data.rates))
      .finally(() => setLoading(false));
  }, []);

  function setCurrency(c: CurrencyCode) {
    setCurrencyState(c);
    localStorage.setItem(STORAGE_KEY, c);
  }

  function convert(amountUsd: number) {
    return convertFromUsd(amountUsd, currency, rates);
  }

  function format(amountUsd: number) {
    return formatCurrency(convert(amountUsd), currency);
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates, convert, format, loading }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
