import type { Metadata } from 'next';
import { Playfair_Display, Inter, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { CartProvider } from '@/context/CartContext';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { AuthProvider } from '@/context/AuthContext';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BF Suma Supplements | Premium Natural Health Products',
  description:
    'Shop premium science-backed health supplements. Ships to 30+ countries. Pay with M-Pesa, Card, or PayPal.',
  keywords:
    'BF Suma, health supplements, natural supplements, MLM supplements Kenya, buy supplements online Africa',
  openGraph: {
    title: 'BF Suma Supplements',
    description: 'Nourish Your Life. Naturally.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${montserrat.variable}`}>
      <body>
        <AuthProvider>
          <CurrencyProvider>
            <CartProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <WhatsAppButton />
            </CartProvider>
          </CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
