'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import type { Order } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => setOrders((data as Order[]) ?? []));
  }, [user]);

  if (loading || !user) {
    return <div className="px-6 py-24 text-center text-sm text-white/40">Loading…</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-2 font-display text-2xl font-black">My Orders</h1>
      <p className="mb-8 text-sm text-white/50">{user.email}</p>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-sm text-white/40">
          You haven&apos;t placed any orders yet.
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div>
                <div className="text-sm font-bold">#{order.id.slice(0, 8)}</div>
                <div className="text-xs text-white/40">
                  {new Date(order.created_at).toLocaleDateString()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-teal">
                  {order.currency} {order.total_in_currency.toLocaleString()}
                </div>
                <span
                  className={`text-xs ${
                    order.payment_status === 'paid' ? 'text-green' : 'text-gold'
                  }`}
                >
                  {order.payment_status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
