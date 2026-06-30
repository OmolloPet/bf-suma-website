'use client';

import { useState } from 'react';

export default function IncomeCalculator() {
  const [distributors, setDistributors] = useState(10);
  const [productsPerMonth, setProductsPerMonth] = useState(8);
  const [avgValue, setAvgValue] = useState(6000);

  const monthlyIncome = Math.round(distributors * productsPerMonth * avgValue * 0.1);

  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <h2 className="mb-6 font-accent text-base font-bold">💰 Income Potential Calculator</h2>

        <CalcRow
          label="Distributors in your network"
          value={distributors}
          min={1}
          max={50}
          onChange={setDistributors}
        />
        <CalcRow
          label="Products sold per distributor/month"
          value={productsPerMonth}
          min={1}
          max={30}
          onChange={setProductsPerMonth}
        />
        <CalcRow
          label="Average product value (KES)"
          value={avgValue}
          min={3000}
          max={10000}
          step={500}
          onChange={setAvgValue}
          format={(v) => v.toLocaleString()}
        />

        <div className="mt-6 rounded-xl border border-teal/30 bg-gradient-to-br from-teal/15 to-purple/15 p-5 text-center">
          <div className="font-display text-4xl font-black text-teal">
            KES {monthlyIncome.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-white/50">
            Estimated monthly earnings (at 10% commission)
          </div>
        </div>
      </div>
    </section>
  );
}

function CalcRow({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <div className="mb-4 flex items-center gap-4">
      <label className="w-44 shrink-0 text-xs text-white/50">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-teal"
      />
      <span className="w-16 shrink-0 text-right text-sm font-bold text-teal">
        {format ? format(value) : value}
      </span>
    </div>
  );
}
