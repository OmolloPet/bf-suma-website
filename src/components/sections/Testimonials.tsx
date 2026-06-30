const TESTIMONIALS = [
  { name: 'Amara K.', country: 'Lagos, Nigeria', flag: '🇳🇬', rating: 5, quote: 'My energy levels have completely transformed. Three months in and I feel like a new person!' },
  { name: 'Sarah M.', country: 'Cape Town, South Africa', flag: '🇿🇦', rating: 5, quote: "I've tried many brands, but BF Suma's quality is unmatched. My skin has never glowed like this." },
  { name: 'James O.', country: 'Nairobi, Kenya', flag: '🇰🇪', rating: 5, quote: 'M-Pesa payment was seamless. Product arrived in 5 days. Absolutely love the immune booster!' },
  { name: 'Fatima A.', country: 'Cairo, Egypt', flag: '🇪🇬', rating: 5, quote: 'Customer service is fantastic and the products genuinely work. Highly recommend the detox range.' },
  { name: 'David L.', country: 'London, UK', flag: '🇬🇧', rating: 4, quote: 'Great quality supplements, fast international shipping. Will definitely order again.' },
  { name: 'Grace N.', country: 'Kampala, Uganda', flag: '🇺🇬', rating: 5, quote: 'Joined as a distributor and the support from the team has been incredible. Loving this journey.' },
];

export default function Testimonials() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Reviews
        </p>
        <h2 className="mb-10 font-display text-3xl font-bold md:text-4xl">What Customers Say</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="mb-2 text-gold text-xs">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
              <p className="mb-4 text-xs italic leading-relaxed text-white/60">&ldquo;{t.quote}&rdquo;</p>
              <div className="text-xs font-semibold">{t.name}</div>
              <div className="text-xs text-white/40">{t.flag} {t.country}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
