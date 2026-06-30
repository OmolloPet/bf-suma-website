import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendDistributorApplicationEmail, sendAdminNotification } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from('distributor_applications')
      .insert({
        full_name: payload.full_name,
        email: payload.email,
        phone: payload.phone,
        country: payload.country,
        city: payload.city,
        occupation: payload.occupation,
        reason: payload.reason,
        referral_code: payload.referral_code,
      })
      .select()
      .single();

    if (error) throw error;

    sendDistributorApplicationEmail(payload.email, payload.full_name).catch((e) =>
      console.error('Failed to send distributor confirmation email', e)
    );
    sendAdminNotification(
      'New distributor application',
      `<p>${payload.full_name} (${payload.email}) from ${payload.country} applied to become a distributor.</p>`
    ).catch((e) => console.error('Failed to send admin notification', e));

    return NextResponse.json(data);
  } catch (err) {
    console.error('Distributor application error', err);
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}
