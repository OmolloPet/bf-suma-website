const ITEMS = [
  'Ships to 30+ Countries',
  '100% Natural Ingredients',
  'Science-Backed Formulas',
  'GMP Certified',
  '30-Day Money Back',
];

export default function TrustBar() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden border-y border-white/5 bg-white/[0.03] py-3">
      <div className="flex w-max animate-[scroll_20s_linear_infinite] gap-12">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-accent text-xs font-semibold tracking-wide text-white/50"
          >
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
