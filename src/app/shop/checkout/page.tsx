'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { generateOrderId } from '@/lib/utils';
import MpesaPayment from '@/components/checkout/MpesaPayment';
import StripePayment from '@/components/checkout/StripePayment';
import PayPalPayment from '@/components/checkout/PayPalPayment';

const shippingSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  country: z.string().min(1, 'Select a country'),
  address_line1: z.string().min(3, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  postal_code: z.string().min(2, 'Postal code is required'),
});

type ShippingForm = z.infer<typeof shippingSchema>;

const COUNTRIES = ['Kenya', 'Nigeria', 'South Africa', 'Uganda', 'United Kingdom', 'United States'];

type Step = 'shipping' | 'payment' | 'confirm';
type PaymentTab = 'mpesa' | 'stripe' | 'paypal';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalUsd, clearCart } = useCart();
  const { currency, convert, format } = useCurrency();

  const [step, setStep] = useState<Step>('shipping');
  const [payTab, setPayTab] = useState<PaymentTab>('mpesa');
  const [shipping, setShipping] = useState<ShippingForm | null>(null);
  const [expressShipping, setExpressShipping] = useState(false);
  const orderRef = useState(() => generateOrderId())[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingForm>({ resolver: zodResolver(shippingSchema) });

  const shippingUsd = expressShipping ? 12 : subtotalUsd > 40 ? 0 : 8;
  const taxUsd = subtotalUsd * 0.16; // 16% VAT placeholder — adjust per jurisdiction
  const totalUsd = subtotalUsd + shippingUsd + taxUsd;
  const totalConverted = convert(totalUsd);

  function onShippingSubmit(data: ShippingForm) {
    setShipping(data);
    setStep('payment');
  }

  async function handlePaymentSuccess(reference: string, method: PaymentTab) {
    if (!shipping) return;
    try {
      const { data } = await axios.post('/api/orders/create', {
        email: shipping.email,
        full_name: shipping.full_name,
        phone: shipping.phone,
        shipping_address: shipping,
        items,
        subtotal_usd: subtotalUsd,
        shipping_usd: shippingUsd,
        total_usd: totalUsd,
        currency,
        total_in_currency: totalConverted,
        payment_method: method,
        payment_status: 'paid',
        payment_reference: reference,
      });
      clearCart();
      router.push(`/shop/success?order=${data.id}`);
    } catch {
      // In production, surface this with a toast and let the user retry
      router.push('/shop/success?status=pending');
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center text-sm text-white/50">
        Your cart is empty.{' '}
        <a href="/products" className="text-teal">
          Browse products →
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 font-display text-2xl font-black">Checkout</h1>

      <div className="mb-8 flex border-b border-white/10">
        {(['Cart', 'Shipping', 'Payment', 'Confirm'] as const).map((label, i) => {
          const stepIndex = ['shipping', 'payment', 'confirm'].indexOf(step) + 1; // cart=0
          const isDone = i < stepIndex;
          const isActive = i === stepIndex;
          return (
            <div
              key={label}
              className={`flex-1 border-b-2 py-3 text-center font-accent text-xs font-bold ${
                isDone
                  ? 'border-green text-green'
                  : isActive
                  ? 'border-teal text-teal'
                  : 'border-white/10 text-white/40'
              }`}
            >
              {isDone ? '✓ ' : ''}
              {label}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
        <div>
          {step === 'shipping' && (
            <form
              onSubmit={handleSubmit(onShippingSubmit)}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h2 className="mb-5 font-display text-lg font-bold">Contact & Shipping</h2>

              <div className="mb-3 grid grid-cols-2 gap-3">
                <Field label="Full Name" error={errors.full_name?.message}>
                  <input {...register('full_name')} className="input" placeholder="Amara Ndegwa" />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input {...register('email')} className="input" placeholder="amara@email.com" />
                </Field>
              </div>

              <div className="mb-3 grid grid-cols-2 gap-3">
                <Field label="Phone" error={errors.phone?.message}>
                  <input {...register('phone')} className="input" placeholder="+254 700 000 000" />
                </Field>
                <Field label="Country" error={errors.country?.message}>
                  <select {...register('country')} className="input">
                    <option value="">Select country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mb-3">
                <Field label="Address" error={errors.address_line1?.message}>
                  <input {...register('address_line1')} className="input" placeholder="123 Health Street" />
                </Field>
              </div>

              <div className="mb-5 grid grid-cols-2 gap-3">
                <Field label="City" error={errors.city?.message}>
                  <input {...register('city')} className="input" placeholder="Nairobi" />
                </Field>
                <Field label="Postal Code" error={errors.postal_code?.message}>
                  <input {...register('postal_code')} className="input" placeholder="00100" />
                </Field>
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/40">
                Shipping Method
              </p>
              <div className="mb-6 grid grid-cols-2 gap-3">
                <label
                  className={`cursor-pointer rounded-lg border p-3 text-xs ${
                    !expressShipping ? 'border-teal bg-teal/10' : 'border-white/10'
                  }`}
                >
                  <input
                    type="radio"
                    checked={!expressShipping}
                    onChange={() => setExpressShipping(false)}
                    className="sr-only"
                  />
                  <div className="font-bold">Standard (5-14 days)</div>
                  <div className="text-white/40">Free over $40</div>
                </label>
                <label
                  className={`cursor-pointer rounded-lg border p-3 text-xs ${
                    expressShipping ? 'border-teal bg-teal/10' : 'border-white/10'
                  }`}
                >
                  <input
                    type="radio"
                    checked={expressShipping}
                    onChange={() => setExpressShipping(true)}
                    className="sr-only"
                  />
                  <div className="font-bold">Express (2-5 days)</div>
                  <div className="text-white/40">+$12</div>
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-brand-gradient py-3 font-accent text-sm font-bold"
              >
                Continue to Payment →
              </button>
            </form>
          )}

          {step === 'payment' && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="mb-5 font-display text-lg font-bold">Payment Method</h2>

              <div className="mb-6 flex overflow-hidden rounded-lg border border-white/10">
                {(['mpesa', 'stripe', 'paypal'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setPayTab(tab)}
                    className={`flex-1 border-r border-white/10 py-3 text-xs font-bold last:border-r-0 ${
                      payTab === tab ? 'bg-teal/15 text-teal' : 'text-white/50'
                    }`}
                  >
                    {tab === 'mpesa' ? 'M-Pesa' : tab === 'stripe' ? 'Card' : 'PayPal'}
                  </button>
                ))}
              </div>

              {payTab === 'mpesa' && (
                <MpesaPayment
                  amountKes={Math.round(currency === 'KES' ? totalConverted : totalUsd * 130)}
                  orderReference={orderRef}
                  onSuccess={(ref) => handlePaymentSuccess(ref, 'mpesa')}
                />
              )}

              {payTab === 'stripe' && (
                <StripePayment
                  amount={totalConverted}
                  currency={currency}
                  orderReference={orderRef}
                  onSuccess={(ref) => handlePaymentSuccess(ref, 'stripe')}
                />
              )}

              {payTab === 'paypal' && (
                <PayPalPayment
                  amount={totalConverted}
                  currency={currency}
                  orderReference={orderRef}
                  onSuccess={(ref) => handlePaymentSuccess(ref, 'paypal')}
                />
              )}

              <button
                onClick={() => setStep('shipping')}
                className="mt-5 text-xs text-white/40 hover:text-white/70"
              >
                ← Back to shipping
              </button>
            </div>
          )}
        </div>

        <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="mb-4 font-accent text-sm font-bold">Order Summary</h3>
          <div className="mb-4 space-y-2">
            {items.map((item) => (
              <div key={item.product_id} className="flex justify-between text-xs">
                <span className="text-white/60">
                  {item.name} × {item.quantity}
                </span>
                <span>{format(item.price_usd * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs text-white/50">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{format(subtotalUsd)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shippingUsd === 0 ? 'Free' : format(shippingUsd)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (16%)</span>
              <span>{format(taxUsd)}</span>
            </div>
          </div>
          <div className="mt-3 flex justify-between border-t border-white/10 pt-3 text-sm font-bold">
            <span>Total</span>
            <span className="text-teal">{format(totalUsd)}</span>
          </div>
        </div>
      </div>

      <style>{`
        .input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 13px;
          width: 100%;
          outline: none;
        }
        .input:focus { border-color: #00B4CC; }
      `}</style>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold uppercase tracking-wide text-white/40">
        {label}
      </label>
      {children}
      {error && <span className="text-[11px] text-crimson">{error}</span>}
    </div>
  );
}
