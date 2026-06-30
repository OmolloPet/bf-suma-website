const METHODS = [
  { label: 'M-Pesa', color: '#27AE60' },
  { label: 'Visa', color: '#1A1F71' },
  { label: 'Mastercard', color: '#FF5A1E' },
  { label: 'PayPal', color: '#0070BA' },
  { label: 'Stripe', color: '#635BFF' },
  { label: 'Bank Transfer', color: '#94A3B8' },
];

export default function PaymentMethods() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Payments
        </p>
        <h2 className="mb-2 font-display text-3xl font-bold md:text-4xl">
          Pay Your Way, Anywhere in the World
        </h2>
        <p className="mb-8 text-sm text-white/50">
          Multi-currency supported: KES · USD · EUR · GBP · and more
        </p>

        <div className="flex flex-wrap gap-3">
          {METHODS.map((m) => (
            <span
              key={m.label}
              className="rounded-lg border px-4 py-2.5 font-accent text-xs font-bold"
              style={{ borderColor: `${m.color}66`, color: m.color }}
            >
              {m.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
