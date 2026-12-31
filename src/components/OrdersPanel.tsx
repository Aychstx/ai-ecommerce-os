import { useState } from 'react';
import type { Order, OrderStatus, Product } from '../lib/types';
import { money, orderRef, uid, wa } from '../lib/store';

const flow: OrderStatus[] = ['New', 'Confirmed', 'Shipped', 'Delivered'];
export default function OrdersPanel({ orders, setOrders, products, setProducts }: {
  orders: Order[]; setOrders: (o: Order[]) => void; products: Product[]; setProducts: (p: Product[]) => void;
}) {
  const [filter, setFilter] = useState<'All' | OrderStatus>('All');
  const [form, setForm] = useState({ customer: '', phone: '', city: '', product: products[0]?.name ?? '', qty: '1', payment: 'COD' as Order['payment'] });
  const [msg, setMsg] = useState('');
  const list = orders.filter((o) => filter === 'All' || o.status === filter);
  const place = () => {
    const p = products.find((x) => x.name === form.product);
    if (!p || !form.customer.trim() || !form.phone.trim()) { setMsg('Customer, phone and product are required.'); return; }
    const qty = Math.max(1, +form.qty || 1);
    if (p.stock < qty) { setMsg(`Only ${p.stock} in stock — order blocked to prevent overselling.`); return; }
    setProducts(products.map((x) => x.id === p.id ? { ...x, stock: x.stock - qty, sold: x.sold + qty } : x));
    setOrders([{ id: uid(), ref: orderRef(), customer: form.customer.trim(), phone: form.phone.trim(), city: form.city.trim() || 'Pakistan', product: p.name, qty, total: p.price * qty, payment: form.payment, paid: form.payment === 'COD' ? 0 : p.price * qty, status: 'New', date: 'Today' }, ...orders]);
    setForm({ ...form, customer: '', phone: '', city: '', qty: '1' }); setMsg('Order placed and stock updated.');
  };
  const advance = (o: Order) => {
    const i = flow.indexOf(o.status);
    if (i < 0 || i >= flow.length - 1) return;
    const next = flow[i + 1];
    setOrders(orders.map((x) => x.id === o.id ? { ...x, status: next, paid: next === 'Delivered' ? x.total : x.paid } : x));
  };
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#172333]">Orders</h2>
          <div className="flex flex-wrap gap-1">
            {(['All', ...flow, 'Cancelled'] as const).map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-1 text-xs font-bold ${filter === s ? 'bg-[#172333] text-white' : 'bg-[#f8ede5] text-[#172333]'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {list.map((o) => (
            <div key={o.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-bold text-[#172333]">{o.ref} · {o.customer}</p>
                <span className="rounded-full bg-[#172333] px-3 py-1 text-xs font-bold text-white">{o.status}</span>
              </div>
              <p className="mt-1 text-sm text-[#6b5546]">{o.product} × {o.qty} · {o.city} · {o.payment} · {o.date}</p>
              <p className="text-sm font-bold text-[#172333]">{money(o.total)} · paid {money(o.paid)}{o.total - o.paid > 0 ? ` · balance ${money(o.total - o.paid)}` : ''}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {flow.indexOf(o.status) >= 0 && flow.indexOf(o.status) < 3 && <button className="btn-primary" onClick={() => advance(o)}>Move to {flow[flow.indexOf(o.status) + 1]}</button>}
                {o.status !== 'Delivered' && o.status !== 'Cancelled' && <button className="btn-soft" onClick={() => setOrders(orders.map((x) => x.id === o.id ? { ...x, status: 'Cancelled' } : x))}>Cancel</button>}
                <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(o.phone, `Assalamualaikum ${o.customer}, your order ${o.ref} (${o.product}) is ${o.status}. Total ${money(o.total)}. Thank you for shopping with us.`)}>WhatsApp update</a>
              </div>
            </div>
          ))}
          {list.length === 0 && <p className="text-sm text-[#6b5546]">No orders in this status.</p>}
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-bold text-[#172333]">New order</h2>
        <div className="mt-4 space-y-3">
          <div><label className="label">Customer</label><input className="input" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} /></div>
          <div><label className="label">WhatsApp number</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03xx xxxxxxx" /></div>
          <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
          <div><label className="label">Product</label>
            <select className="input" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}>
              {products.filter((p) => p.status === 'Live').map((p) => <option key={p.id}>{p.name}</option>)}
            </select></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="label">Quantity</label><input className="input" type="number" min="1" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} /></div>
            <div><label className="label">Payment</label>
              <select className="input" value={form.payment} onChange={(e) => setForm({ ...form, payment: e.target.value as Order['payment'] })}>
                {['COD', 'EasyPaisa', 'Bank Transfer', 'Card'].map((m) => <option key={m}>{m}</option>)}
              </select></div>
          </div>
          <button className="btn-primary w-full" onClick={place}>Place order</button>
          {msg && <p className="text-sm font-semibold text-[#172333]">{msg}</p>}
        </div>
      </section>
    </div>
  );
}
