'use client';

import { useState } from 'react';
import axios from 'axios';
import Button from '@/components/ui/Button';

interface MpesaPaymentProps {
  amountKes: number;
  orderReference: string;
  onSuccess: (reference: string) => void;
}

type Status = 'idle' | 'sending' | 'pending' | 'success' | 'failed';

export default function MpesaPayment({ amountKes, orderReference, onSuccess }: MpesaPaymentProps) {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [checkoutRequestId, setCheckoutRequestId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    setError(null);
    setStatus('sending');
    try {
      const { data } = await axios.post('/api/mpesa/stk-push', {
        phone,
        amount: amountKes,
        reference: orderReference,
      });
      setCheckoutRequestId(data.CheckoutRequestID);
      setStatus('pending');
      pollStatus(data.CheckoutRequestID);
    } catch (e) {
      setStatus('failed');
      setError('Could not initiate M-Pesa payment. Please check your number and try again.');
    }
  }

  function pollStatus(requestId: string) {
    let attempts = 0;
    const maxAttempts = 24; // 24 * 5s = 2 minutes
    const interval = setInterval(async () => {
      attempts++;
      try {
        const { data } = await axios.post('/api/mpesa/query', { checkoutRequestId: requestId });
        if (data.ResultCode === '0' || data.ResultCode === 0) {
          clearInterval(interval);
          setStatus('success');
          onSuccess(requestId);
        } else if (data.ResultCode !== undefined && String(data.ResultCode) !== '1032') {
          // 1032 typically means "request still pending" on Daraja — anything else final = stop
          clearInterval(interval);
          setStatus('failed');
          setError('Payment was not completed.');
        }
      } catch {
        // ignore transient query errors, keep polling
      }
      if (attempts >= maxAttempts) {
        clearInterval(interval);
        if (status !== 'success') {
          setStatus('failed');
          setError('Payment timed out. Please try again.');
        }
      }
    }, 5000);
  }

  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-10 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-green to-[#1e8449] font-accent text-xs font-extrabold text-white">
        M-PESA
      </div>

      {status !== 'success' && (
        <>
          <p className="mb-4 text-xs text-white/50">Enter your Safaricom M-Pesa number</p>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+254 7XX XXX XXX"
            className="mb-4 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-center text-sm outline-none focus:border-teal"
            disabled={status === 'pending'}
          />
          <div className="mb-4 rounded-lg border border-green/30 bg-green/10 p-3 text-xs text-green">
            Amount: <strong>KES {amountKes.toLocaleString()}</strong> will be sent to your phone
            as a prompt
          </div>
        </>
      )}

      {status === 'pending' && (
        <p className="mb-4 text-xs text-teal">
          Check your phone for the M-Pesa prompt and enter your PIN to complete payment…
        </p>
      )}

      {status === 'success' && (
        <p className="mb-4 text-sm font-bold text-green">✓ Payment received successfully!</p>
      )}

      {error && <p className="mb-4 text-xs text-crimson">{error}</p>}

      {status !== 'success' && (
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handlePay}
          disabled={!phone || status === 'sending' || status === 'pending'}
        >
          {status === 'sending'
            ? 'Sending…'
            : status === 'pending'
            ? 'Waiting for confirmation…'
            : 'Pay with M-Pesa →'}
        </Button>
      )}
    </div>
  );
}
