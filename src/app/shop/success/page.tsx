import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function SuccessPage({
  searchParams,
}: {
  searchParams: { order?: string; status?: string };
}) {
  const isPending = searchParams.status === 'pending';

  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green/15 text-3xl text-green">
        ✓
      </div>
      <h1 className="mb-3 font-display text-2xl font-black">
        {isPending ? 'Payment received — finalizing order' : 'Order confirmed!'}
      </h1>
      <p className="mb-2 text-sm text-white/60">
        {isPending
          ? "We're processing your order details. You'll receive a confirmation email shortly."
          : 'Thank you for your purchase. A confirmation email is on its way.'}
      </p>
      {searchParams.order && (
        <p className="mb-8 text-xs text-white/40">
          Order reference: <span className="text-teal">#{searchParams.order.slice(0, 8)}</span>
        </p>
      )}
      <div className="flex justify-center gap-3">
        <Link href="/products">
          <Button variant="outline">Continue Shopping</Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="primary">View Order</Button>
        </Link>
      </div>
    </div>
  );
}
