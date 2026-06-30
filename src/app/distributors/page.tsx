import Link from 'next/link';
import { Metadata } from 'next';
import Button from '@/components/ui/Button';
import IncomeCalculator from './IncomeCalculator';

export const metadata: Metadata = {
  title: 'Become a Distributor | BF Suma Supplements',
  description: 'Join the BF Suma global distributor network and build your own health business.',
};

const TIERS = [
  { name: 'Bronze', emoji: '🥉', target: 'KES 10,000+', commission: '8%', team: '2%', perk: 'Welcome kit' },
  { name: 'Silver', emoji: '🥈', target: 'KES 30,000+', commission: '12%', team: '4%', perk: 'Monthly bonuses' },
  { name: 'Gold', emoji: '🥇', target: 'KES 80,000+', commission: '16%', team: '6%', perk: 'Travel incentives' },
  { name: 'Platinum', emoji: '💎', target: 'KES 200,000+', commission: '20%', team: '10%', perk: 'Global conference, car' },
];

const SUCCESS_STORIES = [
  { name: 'Mary W.', role: 'Gold Distributor, Kenya', quote: 'Started part-time, now this is my main income. The team support has been everything.' },
  { name: 'Peter K.', role: 'Platinum Distributor, Uganda', quote: 'Built a network across three countries. BF Suma gave me the platform to scale.' },
  { name: 'Linda O.', role: 'Silver Distributor, Tanzania', quote: 'Flexible hours, real products people love. I recommend it to anyone looking for extra income.' },
];

export default function DistributorsPage() {
  return (
    <div>
      <section className="px-6 py-16 text-center" style={{ background: 'radial-gradient(ellipse at center top, rgba(107,33,168,0.2), transparent 60%)' }}>
        <span className="mb-4 inline-block rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Join the Movement
        </span>
        <h1 className="mx-auto mb-4 max-w-2xl font-display text-4xl font-black leading-tight md:text-5xl">
          Build Your Business. Change Lives.
        </h1>
        <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-white/60">
          Partner with BF Suma and build a global distribution network. Earn while helping people
          discover better health.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/distributors/register">
            <Button variant="primary" size="lg">
              Register Now →
            </Button>
          </Link>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      <IncomeCalculator />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
            Compensation
          </p>
          <h2 className="mb-8 font-display text-3xl font-bold">Commission Tiers</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-bold text-white/50">
                  <th className="px-4 py-3">Tier</th>
                  <th className="px-4 py-3">Monthly Target</th>
                  <th className="px-4 py-3">Personal Commission</th>
                  <th className="px-4 py-3">Team Bonus</th>
                  <th className="px-4 py-3">Perks</th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((t) => (
                  <tr key={t.name} className="border-b border-white/5 text-xs text-white/60">
                    <td className="px-4 py-3 font-bold">
                      {t.emoji} {t.name}
                    </td>
                    <td className="px-4 py-3">{t.target}</td>
                    <td className="px-4 py-3 text-teal">{t.commission}</td>
                    <td className="px-4 py-3">{t.team}</td>
                    <td className="px-4 py-3">{t.perk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
            Success Stories
          </p>
          <h2 className="mb-8 font-display text-3xl font-bold">From Our Distributors</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SUCCESS_STORIES.map((s) => (
              <div key={s.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="mb-4 text-xs italic leading-relaxed text-white/60">&ldquo;{s.quote}&rdquo;</p>
                <div className="text-xs font-semibold">{s.name}</div>
                <div className="text-xs text-white/40">{s.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h2 className="mb-3 font-display text-2xl font-bold">Ready to Get Started?</h2>
          <p className="mb-6 text-sm text-white/50">
            No prior experience needed — just a passion for health and a willingness to grow.
          </p>
          <Link href="/distributors/register">
            <Button variant="primary" size="lg">
              Register as Distributor →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
