import { NextRequest, NextResponse } from 'next/server';
import { queryStkStatus } from '@/lib/mpesa';

export async function POST(req: NextRequest) {
  try {
    const { checkoutRequestId } = await req.json();

    if (!checkoutRequestId) {
      return NextResponse.json({ error: 'checkoutRequestId is required' }, { status: 400 });
    }

    const result = await queryStkStatus(checkoutRequestId);
    return NextResponse.json(result);
  } catch (err) {
    // Daraja returns an error response while the transaction is still pending —
    // treat as "still processing" rather than a hard failure
    return NextResponse.json({ ResultCode: '1032', ResultDesc: 'Request pending' });
  }
}
