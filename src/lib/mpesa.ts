import axios from 'axios';

const isSandbox = process.env.MPESA_ENVIRONMENT !== 'production';
const BASE_URL = isSandbox
  ? 'https://sandbox.safaricom.co.ke'
  : 'https://api.safaricom.co.ke';

/**
 * Generates an OAuth access token from Safaricom Daraja API.
 * Token is valid for 1 hour — callers should not cache beyond that.
 */
export async function getMpesaAccessToken(): Promise<string> {
  const consumerKey = process.env.MPESA_CONSUMER_KEY!;
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET!;
  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');

  const { data } = await axios.get(
    `${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } }
  );

  return data.access_token;
}

/**
 * Generates the Lipa Na M-Pesa password: Base64(Shortcode + Passkey + Timestamp)
 */
function generatePassword(timestamp: string): string {
  const shortcode = process.env.MPESA_SHORTCODE!;
  const passkey = process.env.MPESA_PASSKEY!;
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
}

function getTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    now.getFullYear().toString() +
    pad(now.getMonth() + 1) +
    pad(now.getDate()) +
    pad(now.getHours()) +
    pad(now.getMinutes()) +
    pad(now.getSeconds())
  );
}

interface StkPushParams {
  phoneNumber: string; // format: 2547XXXXXXXX
  amount: number; // KES, whole number
  accountReference: string; // e.g. order ID
  transactionDesc: string;
}

/**
 * Triggers an STK Push prompt to the customer's phone.
 * Returns CheckoutRequestID used to poll payment status.
 */
export async function triggerStkPush(params: StkPushParams) {
  const accessToken = await getMpesaAccessToken();
  const timestamp = getTimestamp();
  const password = generatePassword(timestamp);
  const shortcode = process.env.MPESA_SHORTCODE!;

  const { data } = await axios.post(
    `${BASE_URL}/mpesa/stkpush/v1/processrequest`,
    {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.round(params.amount),
      PartyA: params.phoneNumber,
      PartyB: shortcode,
      PhoneNumber: params.phoneNumber,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: params.accountReference,
      TransactionDesc: params.transactionDesc,
    },
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  return data; // { MerchantRequestID, CheckoutRequestID, ResponseCode, ResponseDescription, CustomerMessage }
}

/**
 * Queries the status of a previously initiated STK push transaction.
 */
export async function queryStkStatus(checkoutRequestId: string) {
  const accessToken = await getMpesaAccessToken();
  const timestamp = getTimestamp();
  const password = generatePassword(timestamp);
  const shortcode = process.env.MPESA_SHORTCODE!;

  const { data } = await axios.post(
    `${BASE_URL}/mpesa/stkpushquery/v1/query`,
    {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    },
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  return data; // { ResultCode, ResultDesc, ... }
}

/**
 * Normalizes a phone number to the 2547XXXXXXXX format Daraja expects.
 * Accepts inputs like 07XXXXXXXX, +2547XXXXXXXX, 2547XXXXXXXX.
 */
export function normalizeMpesaPhone(phone: string): string {
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = '254' + digits.slice(1);
  if (digits.startsWith('7') || digits.startsWith('1')) digits = '254' + digits;
  return digits;
}
