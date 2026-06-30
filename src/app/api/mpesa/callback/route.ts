import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

// Safaricom posts the final transaction result to this endpoint after
// the customer approves or cancels the STK push prompt on their phone.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const callback = body?.Body?.stkCallback;

    if (!callback) {
      return NextResponse.json({ ResultCode: 1, ResultDesc: 'Invalid callback payload' });
    }

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = callback;

    const supabase = getSupabaseAdmin();

    if (ResultCode === 0) {
      // Extract M-Pesa receipt number from metadata items
      const items: Array<{ Name: string; Value: string | number }> =
        CallbackMetadata?.Item ?? [];
      const receipt = items.find((i) => i.Name === 'MpesaReceiptNumber')?.Value;

      await supabase
        .from('orders')
        .update({
          payment_status: 'paid',
          payment_reference: String(receipt || CheckoutRequestID),
        })
        .eq('payment_reference', CheckoutRequestID);
    } else {
      await supabase
        .from('orders')
        .update({ payment_status: 'failed' })
        .eq('payment_reference', CheckoutRequestID);
      console.warn('M-Pesa payment failed:', ResultDesc);
    }

    // Safaricom expects this exact acknowledgement shape
    return NextResponse.json({ ResultCode: 0, ResultDesc: 'Accepted' });
  } catch (err) {
    console.error('M-Pesa callback error', err);
    return NextResponse.json({ ResultCode: 1, ResultDesc: 'Server error' });
  }
}
