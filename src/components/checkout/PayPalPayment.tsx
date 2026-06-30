'use client';

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import axios from 'axios';

interface PayPalPaymentProps {
  amount: number;
  currency: string;
  orderReference: string;
  onSuccess: (orderId: string) => void;
}

export default function PayPalPayment({ amount, currency, orderReference, onSuccess }: PayPalPaymentProps) {
  return (
    <PayPalScriptProvider
      options={{
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
        currency,
      }}
    >
      <PayPalButtons
        style={{ layout: 'vertical', color: 'blue', shape: 'rect' }}
        createOrder={async () => {
          const { data } = await axios.post('/api/paypal/create-order', {
            amount,
            currency,
            reference: orderReference,
          });
          return data.id;
        }}
        onApprove={async (data) => {
          await axios.post('/api/paypal/capture-order', { orderId: data.orderID });
          onSuccess(data.orderID);
        }}
        onError={(err) => {
          console.error('PayPal error', err);
        }}
      />
    </PayPalScriptProvider>
  );
}
