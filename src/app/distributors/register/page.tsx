'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios';
import Button from '@/components/ui/Button';

const schema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  country: z.string().min(1, 'Select a country'),
  city: z.string().optional(),
  occupation: z.string().optional(),
  reason: z.string().min(10, 'Tell us a bit more (at least 10 characters)'),
  referral_code: z.string().optional(),
  terms: z.literal(true, { errorMap: () => ({ message: 'You must accept the terms' }) }),
});

type FormData = z.infer<typeof schema>;

const COUNTRIES = ['Kenya', 'Nigeria', 'South Africa', 'Uganda', 'United Kingdom', 'United States'];

export default function DistributorRegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setServerError(null);
    try {
      await axios.post('/api/distributors/apply', data);
      setSubmitted(true);
    } catch {
      setServerError('Something went wrong submitting your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green/15 text-3xl text-green">
          ✓
        </div>
        <h1 className="mb-3 font-display text-2xl font-black">Application Received!</h1>
        <p className="text-sm text-white/60">
          Thank you for applying. Our team will review your application and reach out within 2-3
          business days. Check your email for confirmation.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="mb-2 font-display text-2xl font-black">Apply to Become a Distributor</h1>
      <p className="mb-8 text-sm text-white/50">
        Fill out the form below to start your BF Suma distributor journey.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full Name" error={errors.full_name?.message}>
            <input {...register('full_name')} className="input" placeholder="Your full name" />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input {...register('email')} className="input" placeholder="your@email.com" />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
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

        <div className="grid grid-cols-2 gap-3">
          <Field label="City">
            <input {...register('city')} className="input" placeholder="Nairobi" />
          </Field>
          <Field label="Referral Code (optional)">
            <input {...register('referral_code')} className="input" placeholder="e.g. BFS-12345" />
          </Field>
        </div>

        <Field label="Current Occupation">
          <input {...register('occupation')} className="input" placeholder="e.g. Teacher, Nurse, Student" />
        </Field>

        <Field label="Why do you want to be a distributor?" error={errors.reason?.message}>
          <textarea
            {...register('reason')}
            className="input h-24 resize-y"
            placeholder="Tell us about yourself and your goals..."
          />
        </Field>

        <label className="flex items-start gap-3 text-xs text-white/60">
          <input type="checkbox" {...register('terms')} className="mt-0.5 accent-teal" />
          I agree to the BF Suma Distributor Terms &amp; Conditions and confirm that all
          information provided is accurate.
        </label>
        {errors.terms && <p className="text-xs text-crimson">{errors.terms.message}</p>}

        {serverError && <p className="text-xs text-crimson">{serverError}</p>}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Submit Application →'}
        </Button>
      </form>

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
