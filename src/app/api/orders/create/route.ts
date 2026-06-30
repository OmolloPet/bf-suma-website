import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendOrderConfirmationEmail, sendAdminNotification } from '@/lib/email';
import { formatCurrency } from '@/lib/currency';
import type { CurrencyCode } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const supabase = getSupabaseAdmin();

    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        email: payload.email,
        full_name: payload.full_name,
        phone: payload.phone,
        shipping_address: payload.shipping_address,
        items: payload.items,
        subtotal_usd: payload.subtotal_usd,
        shipping_usd: payload.shipping_usd,
        total_usd: payload.total_usd,
        currency: payload.currency,
        total_in_currency: payload.total_in_currency,
        payment_method: payload.payment_method,
        payment_status: payload.payment_status ?? 'pending',
        payment_reference: payload.payment_reference,
      })
      .select()
      .single();

    if (error) throw error;

    const totalFormatted = formatCurrency(
      payload.total_in_currency,
      payload.currency as CurrencyCode
    );

    // Fire-and-forget emails — don't block the response on email delivery
    sendOrderConfirmationEmail(payload.email, order.id, totalFormatted).catch((e) =>
      console.error('Failed to send order confirmation email', e)
    );
    sendAdminNotification(
      `New order #${order.id.slice(0, 8)}`,
      `<p>${payload.full_name} placed an order for ${totalFormatted} via ${payload.payment_method}.</p>`
    ).catch((e) => console.error('Failed to send admin notification', e));

    return NextResponse.json(order);
  } catch (err) {
    console.error('Order creation error', err);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
