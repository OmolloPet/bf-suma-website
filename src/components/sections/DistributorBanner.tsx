import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function DistributorBanner() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-purple/40 to-teal/30 p-10 text-center md:flex-row md:text-left">
        <div>
          <h2 className="mb-2 font-display text-2xl font-black md:text-3xl">
            Join Our Global Distributor Network
          </h2>
          <p className="max-w-md text-sm text-white/60">
            Earn while helping people live healthier lives. 30+ countries. Real income. Unlimited
            potential.
          </p>
        </div>
        <Link href="/distributors/register">
          <Button variant="primary" size="lg" className="whitespace-nowrap">
            Register as Distributor →
          </Button>
        </Link>
      </div>
    </section>
  );
}
