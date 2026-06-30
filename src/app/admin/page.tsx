import { getSupabaseAdmin } from '@/lib/supabase';

// NOTE: In production, gate this route behind an admin role check —
// e.g. middleware verifying a custom claim on the Supabase session.
export default async function AdminPage() {
  const supabase = getSupabaseAdmin();

  const [{ count: orderCount }, { count: productCount }, { count: distributorCount }] =
    await Promise.all([
      supabase.from('orders').select('*', { count: 'exact', head: true }),
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('distributor_applications').select('*', { count: 'exact', head: true }),
    ]);

  const { data: recentOrders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 font-display text-2xl font-black">Admin Dashboard</h1>

      <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Total Orders" value={orderCount ?? 0} />
        <StatCard label="Products" value={productCount ?? 0} />
        <StatCard label="Distributor Applications" value={distributorCount ?? 0} />
      </div>

      <h2 className="mb-4 font-display text-lg font-bold">Recent Orders</h2>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/5">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders?.map((order) => (
              <tr key={order.id} className="border-t border-white/5 text-white/60">
                <td className="px-4 py-3">#{order.id.slice(0, 8)}</td>
                <td className="px-4 py-3">{order.full_name}</td>
                <td className="px-4 py-3">
                  {order.currency} {order.total_in_currency?.toLocaleString()}
                </td>
                <td className="px-4 py-3">{order.payment_method}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      order.payment_status === 'paid' ? 'text-green' : 'text-gold'
                    }
                  >
                    {order.payment_status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="font-display text-3xl font-black text-teal">{value}</div>
      <div className="mt-1 text-xs text-white/50">{label}</div>
    </div>
  );
}
