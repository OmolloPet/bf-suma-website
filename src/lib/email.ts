import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = process.env.EMAIL_FROM || 'noreply@bfsuma.com';

export async function sendOrderConfirmationEmail(to: string, orderId: string, totalFormatted: string) {
  return resend.emails.send({
    from: FROM,
    to,
    subject: `Your BF Suma order #${orderId.slice(0, 8)} is confirmed`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 480px; margin: 0 auto;">
        <h1 style="color: #0D0D1A;">Thank you for your order!</h1>
        <p>Your order <strong>#${orderId.slice(0, 8)}</strong> has been confirmed.</p>
        <p>Total: <strong>${totalFormatted}</strong></p>
        <p>We'll notify you again once your order ships.</p>
        <p style="color: #94A3B8; font-size: 12px;">BF Suma Supplements — Nourish Your Life. Naturally.</p>
      </div>
    `,
  });
}

export async function sendDistributorApplicationEmail(to: string, fullName: string) {
  return resend.emails.send({
    from: FROM,
    to,
    subject: 'Your BF Suma distributor application has been received',
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 480px; margin: 0 auto;">
        <h1 style="color: #0D0D1A;">Welcome, ${fullName}!</h1>
        <p>We've received your application to become a BF Suma distributor.</p>
        <p>Our team will review your application and reach out within 2-3 business days.</p>
        <p style="color: #94A3B8; font-size: 12px;">BF Suma Supplements — Nourish Your Life. Naturally.</p>
      </div>
    `,
  });
}

export async function sendAdminNotification(subject: string, html: string) {
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  if (!adminEmail) return;
  return resend.emails.send({ from: FROM, to: adminEmail, subject, html });
}
