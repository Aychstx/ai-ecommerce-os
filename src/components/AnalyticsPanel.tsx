import type { Customer, Order, Product } from '../lib/types';
import { money } from '../lib/store';

function Bars({ title, rows }: { title: string; rows: { label: string; value: number; display: string }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <section className="card">
      <h3 className="text-lg font-bold text-[#172333]">{title}</h3>
      <div className="mt-4 space-y-3">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between gap-3 text-sm font-semibold text-[#172333]"><span className="truncate">{r.label}</span><span>{r.display}</span></div>
            <div className="mt-1 h-2.5 rounded-full bg-[#f8ede5]"><div className="h-2.5 rounded-full bg-[#172333]" style={{ width: `${Math.round((r.value / max) * 100)}%` }} /></div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-[#6b5546]">No data yet.</p>}
      </div>
    </section>
  );
}

export default function AnalyticsPanel({ products, orders, customers }: { products: Product[]; orders: Order[]; customers: Customer[] }) {
  const active = orders.filter((o) => o.status !== 'Cancelled');
  const revenue = active.reduce((s, o) => s + o.total, 0);
  const profit = products.reduce((s, p) => s + p.sold * (p.price - p.cost), 0);
  const aov = active.length ? revenue / active.length : 0;
  const cats = Array.from(new Set(products.map((p) => p.category))).map((c) => ({
    label: c, value: products.filter((p) => p.category === c).reduce((s, p) => s + p.sold * p.price, 0),
  })).map((r) => ({ ...r, display: money(r.value) }));
  const cities = Array.from(new Set(orders.map((o) => o.city))).map((c) => ({
    label: c, value: orders.filter((o) => o.city === c).length,
  })).map((r) => ({ ...r, display: `${r.value} orders` }));
  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-4">
        {[['Order revenue', money(revenue)], ['Lifetime product profit', money(profit)], ['Average order value', money(aov)], ['Repeat customers', String(customers.filter((c) => c.orders >= 2).length)]].map(([l, v]) => (
          <div key={l} className="card"><p className="text-2xl font-extrabold text-[#172333]">{v}</p><p className="mt-1 text-xs font-semibold tracking-wide text-[#8a6d5c] uppercase">{l}</p></div>
        ))}
      </section>
      <div className="grid gap-4 lg:grid-cols-3">
        <Bars title="Best sellers by units" rows={[...products].sort((a, b) => b.sold - a.sold).slice(0, 5).map((p) => ({ label: p.name, value: p.sold, display: `${p.sold} sold` }))} />
        <Bars title="Sales value by category" rows={cats.sort((a, b) => b.value - a.value)} />
        <Bars title="Orders by city" rows={cities.sort((a, b) => b.value - a.value)} />
      </div>
    </div>
  );
}
