import { NextRequest, NextResponse } from 'next/server';
import { triggerStkPush, normalizeMpesaPhone } from '@/lib/mpesa';

export async function POST(req: NextRequest) {
  try {
    const { phone, amount, reference } = await req.json();

    if (!phone || !amount) {
      return NextResponse.json({ error: 'phone and amount are required' }, { status: 400 });
    }

    const normalizedPhone = normalizeMpesaPhone(phone);

    const result = await triggerStkPush({
      phoneNumber: normalizedPhone,
      amount,
      accountReference: reference || 'BFSuma',
      transactionDesc: 'BF Suma Supplements order payment',
    });

    if (result.ResponseCode !== '0') {
      return NextResponse.json(
        { error: result.ResponseDescription || 'STK push failed' },
        { status: 400 }
      );
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error('M-Pesa STK push error', err);
    return NextResponse.json({ error: 'Failed to initiate M-Pesa payment' }, { status: 500 });
  }
}
