import { useState } from 'react';
import type { Customer } from '../lib/types';
import { money, segmentFor, uid, wa } from '../lib/store';

export default function CustomersPanel({ customers, setCustomers }: { customers: Customer[]; setCustomers: (c: Customer[]) => void }) {
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', city: '' });
  const list = customers.filter((c) => (c.name + c.city + c.phone).toLowerCase().includes(q.toLowerCase()));
  const add = () => {
    if (!form.name.trim() || !form.phone.trim()) return;
    setCustomers([{ id: uid(), name: form.name.trim(), phone: form.phone.trim(), city: form.city.trim() || 'Pakistan', orders: 0, spent: 0, segment: 'New' }, ...customers]);
    setForm({ name: '', phone: '', city: '' });
  };
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#172333]">Customers</h2>
          <input className="input w-52" placeholder="Search name, city, phone" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="mt-4 space-y-3">
          {list.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f8ede5] p-4">
              <div><p className="font-bold text-[#172333]">{c.name} <span className="ml-1 rounded-full bg-[#e8cfc0] px-2 py-0.5 text-xs font-bold">{segmentFor(c.orders, c.spent)}</span></p>
                <p className="text-sm text-[#6b5546]">{c.city} · {c.phone} · {c.orders} orders</p></div>
              <div className="flex items-center gap-2">
                <p className="font-extrabold text-[#172333]">{money(c.spent)}</p>
                <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(c.phone, `Assalamualaikum ${c.name}, thank you for shopping with us. New arrivals are live — reply here and we will help you order.`)}>WhatsApp</a>
                <button className="btn-soft" onClick={() => setCustomers(customers.filter((x) => x.id !== c.id))}>Delete</button>
              </div>
            </div>
          ))}
          {list.length === 0 && <p className="text-sm text-[#6b5546]">No customers match your search.</p>}
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-bold text-[#172333]">Add customer</h2>
        <div className="mt-4 space-y-3">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">WhatsApp number</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03xx xxxxxxx" /></div>
          <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
          <button className="btn-primary w-full" onClick={add}>Save customer</button>
        </div>
      </section>
    </div>
  );
}
