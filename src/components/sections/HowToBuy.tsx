const STEPS = [
  { num: 1, title: 'Browse & Choose', desc: 'Explore our curated range of premium health supplements.' },
  { num: 2, title: 'Select Payment', desc: 'Pay with M-Pesa, card, or PayPal — in your currency.' },
  { num: 3, title: 'Delivered to You', desc: 'Fast shipping worldwide, tracked every step of the way.' },
];

export default function HowToBuy() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Simple Process
        </p>
        <h2 className="mb-10 font-display text-3xl font-bold md:text-4xl">How to Buy</h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-teal/30 bg-teal/10 font-accent text-lg font-extrabold text-teal">
                {step.num}
              </div>
              <h3 className="mb-1 font-accent text-sm font-bold">{step.title}</h3>
              <p className="text-xs leading-relaxed text-white/50">{step.desc}</p>
              {i < STEPS.length - 1 && (
                <span className="absolute right-[-1rem] top-6 hidden text-teal/40 md:block">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
