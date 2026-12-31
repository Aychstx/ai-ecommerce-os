import { useState } from 'react';
import type { Product } from '../lib/types';
import { margin, money, stockState, uid } from '../lib/store';

export default function ProductsPanel({ products, setProducts }: { products: Product[]; setProducts: (p: Product[]) => void }) {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('All');
  const [form, setForm] = useState({ name: '', category: 'Electronics', price: '', cost: '', stock: '' });
  const cats = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const list = products.filter((p) => (cat === 'All' || p.category === cat) && (p.name + p.sku).toLowerCase().includes(q.toLowerCase()));
  const add = () => {
    if (!form.name.trim() || !form.price) return;
    setProducts([{ id: uid(), name: form.name.trim(), sku: 'SKU-' + Math.floor(100 + Math.random() * 900), category: form.category, price: +form.price, cost: +form.cost || 0, stock: +form.stock || 0, sold: 0, status: 'Live' }, ...products]);
    setForm({ name: '', category: 'Electronics', price: '', cost: '', stock: '' });
  };
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#172333]">Products</h2>
          <div className="flex gap-2">
            <input className="input w-44" placeholder="Search name or SKU" value={q} onChange={(e) => setQ(e.target.value)} />
            <select className="input w-36" value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {list.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f8ede5] p-4">
              <div><p className="font-bold text-[#172333]">{p.name}</p>
                <p className="text-sm text-[#6b5546]">{p.sku} · {p.category} · {p.sold} sold · margin {margin(p.price, p.cost)}%</p></div>
              <div className="text-right"><p className="font-extrabold text-[#172333]">{money(p.price)}</p>
                <p className={`text-xs font-bold ${p.stock <= 10 ? 'text-red-700' : 'text-emerald-700'}`}>{stockState(p.stock)} · {p.stock} left</p></div>
              <div className="flex gap-2">
                <button className="btn-soft" onClick={() => setProducts(products.map((x) => x.id === p.id ? { ...x, status: x.status === 'Live' ? 'Draft' : 'Live' } : x))}>{p.status}</button>
                <button className="btn-soft" onClick={() => setProducts(products.filter((x) => x.id !== p.id))}>Delete</button>
              </div>
            </div>
          ))}
          {list.length === 0 && <p className="text-sm text-[#6b5546]">No products match your search.</p>}
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-bold text-[#172333]">Add product</h2>
        <div className="mt-4 space-y-3">
          <div><label className="label">Product name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Wireless Earbuds Pro" /></div>
          <div><label className="label">Category</label>
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['Electronics', 'Fashion', 'Beauty', 'Home', 'Grocery', 'Other'].map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div className="grid grid-cols-3 gap-2">
            <div><label className="label">Price</label><input className="input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
            <div><label className="label">Cost</label><input className="input" type="number" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} /></div>
            <div><label className="label">Stock</label><input className="input" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
          </div>
          <button className="btn-primary w-full" onClick={add}>Publish product</button>
        </div>
      </section>
    </div>
  );
}
