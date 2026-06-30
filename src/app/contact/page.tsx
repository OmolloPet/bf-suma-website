'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production: POST to /api/contact, which would send via Resend
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-2 font-display text-3xl font-black">Get in Touch</h1>
      <p className="mb-10 text-sm text-white/50">
        Questions about an order, a product, or becoming a distributor? We&apos;d love to hear
        from you.
      </p>

      {sent ? (
        <div className="rounded-2xl border border-green/30 bg-green/10 p-6 text-center text-sm text-green">
          ✓ Thanks for reaching out — we&apos;ll get back to you within 24 hours.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <input className="input" placeholder="Your name" required />
            <input className="input" type="email" placeholder="Your email" required />
          </div>
          <input className="input" placeholder="Subject" required />
          <textarea className="input h-32 resize-y" placeholder="Your message" required />
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Send Message
          </Button>
        </form>
      )}

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
        <p className="mb-3 text-xs text-white/50">Prefer to chat directly?</p>
        <a
          href="https://wa.me/254700000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white"
        >
          Chat on WhatsApp
        </a>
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
