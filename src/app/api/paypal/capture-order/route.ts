import { NextRequest, NextResponse } from 'next/server';
import { capturePayPalOrder } from '@/lib/paypal';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json({ error: 'orderId is required' }, { status: 400 });
    }

    const capture = await capturePayPalOrder(orderId);

    if (capture.status === 'COMPLETED') {
      const supabase = getSupabaseAdmin();
      await supabase
        .from('orders')
        .update({ payment_status: 'paid' })
        .eq('payment_reference', orderId);
    }

    return NextResponse.json(capture);
  } catch (err) {
    console.error('PayPal capture-order error', err);
    return NextResponse.json({ error: 'Failed to capture PayPal order' }, { status: 500 });
  }
}
