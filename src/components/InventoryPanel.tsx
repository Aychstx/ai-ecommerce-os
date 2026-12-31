import type { Product } from '../lib/types';
import { money, stockState } from '../lib/store';

export default function InventoryPanel({ products, setProducts }: { products: Product[]; setProducts: (p: Product[]) => void }) {
  const adjust = (id: string, delta: number) =>
    setProducts(products.map((p) => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p));
  const value = products.reduce((s, p) => s + p.stock * p.cost, 0);
  const low = products.filter((p) => p.stock <= 10);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card lg:col-span-2">
        <h2 className="text-xl font-bold text-[#172333]">Inventory</h2>
        <p className="mt-1 text-sm text-[#6b5546]">Stock value at cost: <b className="text-[#172333]">{money(value)}</b> · {products.reduce((s, p) => s + p.stock, 0)} units on hand</p>
        <div className="mt-4 space-y-3">
          {[...products].sort((a, b) => a.stock - b.stock).map((p) => (
            <div key={p.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><p className="font-bold text-[#172333]">{p.name}</p><p className="text-sm text-[#6b5546]">{p.sku} · {stockState(p.stock)}</p></div>
                <div className="flex items-center gap-2">
                  <button className="btn-soft" onClick={() => adjust(p.id, -1)}>−1</button>
                  <span className="min-w-14 text-center text-lg font-extrabold text-[#172333]">{p.stock}</span>
                  <button className="btn-soft" onClick={() => adjust(p.id, 10)}>+10 restock</button>
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white"><div className={`h-2 rounded-full ${p.stock <= 10 ? 'bg-red-500' : 'bg-[#172333]'}`} style={{ width: `${Math.min(100, p.stock)}%` }} /></div>
            </div>
          ))}
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-bold text-[#172333]">Restock alerts</h2>
        <div className="mt-4 space-y-3">
          {low.map((p) => (
            <div key={p.id} className="rounded-2xl bg-red-50 p-4 ring-1 ring-red-200">
              <p className="font-bold text-red-800">{p.name}</p>
              <p className="text-sm text-red-700">{p.stock} left · {p.sold} sold so far. Reorder before it sells out.</p>
            </div>
          ))}
          {low.length === 0 && <p className="text-sm text-[#6b5546]">All products are well stocked.</p>}
        </div>
      </section>
    </div>
  );
}
