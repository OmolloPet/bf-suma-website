import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | BF Suma Supplements',
  description: 'Learn about BF Suma\'s mission, vision, and the team behind our supplements.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-4 font-display text-3xl font-black md:text-4xl">Our Story</h1>
      <p className="mb-6 text-sm leading-relaxed text-white/60">
        BF Suma Supplements was founded with a simple mission: make premium, science-backed
        natural health products accessible to everyone, everywhere. For over 15 years we&apos;ve
        worked with formulation scientists and global manufacturing partners to create supplements
        that meet the highest standards of quality and efficacy.
      </p>
      <p className="mb-6 text-sm leading-relaxed text-white/60">
        Today we serve over 50,000 customers across 30+ countries, and we&apos;re proud to support
        a growing network of independent distributors who share our passion for healthier living.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-2 font-display text-lg font-bold">Our Mission</h2>
          <p className="text-xs leading-relaxed text-white/50">
            To nourish lives naturally through accessible, premium, science-backed health
            products — wherever in the world you call home.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-2 font-display text-lg font-bold">Our Vision</h2>
          <p className="text-xs leading-relaxed text-white/50">
            A world where everyone has access to trustworthy, effective natural health
            solutions and the opportunity to build their own business around them.
          </p>
        </div>
      </div>
    </div>
  );
}
