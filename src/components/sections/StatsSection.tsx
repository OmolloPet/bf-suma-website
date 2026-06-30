'use client';

import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const STATS = [
  { value: 50000, suffix: '+', label: 'Customers Worldwide' },
  { value: 30, suffix: '+', label: 'Countries Served' },
  { value: 15, suffix: '+', label: 'Years of Excellence' },
  { value: 100, suffix: '%', label: 'Natural Ingredients' },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Why BF Suma?
        </p>
        <h2 className="mb-10 font-display text-3xl font-bold md:text-4xl">Trusted Globally</h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
            >
              <span className="mb-1 block font-display text-4xl font-black gradient-text">
                {inView ? <CountUp end={stat.value} duration={2} separator="," /> : 0}
                {stat.suffix}
              </span>
              <span className="text-xs font-medium text-white/50">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
