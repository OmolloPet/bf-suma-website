import Link from 'next/link';
import BFSumaLogo from '@/components/ui/BFSumaLogo';

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const SERVICE_LINKS = [
  { href: '/faqs', label: 'FAQs' },
  { href: '/shipping-policy', label: 'Shipping Policy' },
  { href: '/returns', label: 'Returns' },
  { href: '/track-order', label: 'Track Order' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/40 px-6 pb-6 pt-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <BFSumaLogo size={28} />
            <span className="font-accent text-base font-extrabold gradient-text">BF Suma</span>
          </div>
          <p className="text-xs leading-relaxed text-white/50">
            Nourish Your Life. Naturally.
            <br />
            Premium supplements trusted by 50,000+ customers worldwide.
          </p>
          <div className="mt-4 flex gap-2">
            {['WhatsApp', 'Instagram', 'Facebook', 'YouTube'].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 text-xs transition-colors hover:bg-teal hover:text-black"
              >
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-accent text-sm font-bold">Quick Links</h4>
          <ul className="space-y-2">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-xs text-white/50 hover:text-teal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-accent text-sm font-bold">Customer Service</h4>
          <ul className="space-y-2">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-xs text-white/50 hover:text-teal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-accent text-sm font-bold">Contact</h4>
          <ul className="space-y-2 text-xs text-white/50">
            <li>info@bfsuma.com</li>
            <li>+254 700 000 000</li>
            <li>Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40 md:flex-row">
        <span>© {new Date().getFullYear()} BF Suma Supplements. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
