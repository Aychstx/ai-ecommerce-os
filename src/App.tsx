import { useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import ProductsPanel from './components/ProductsPanel';
import OrdersPanel from './components/OrdersPanel';
import InventoryPanel from './components/InventoryPanel';
import CustomersPanel from './components/CustomersPanel';
import PaymentsPanel from './components/PaymentsPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedCustomers, seedOrders, seedPayments, seedProducts } from './lib/data';
import { money, wa } from './lib/store';
import type { Customer, Order, Payment, Product, Tab } from './lib/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [products, setProducts] = useLocalStorage<Product[]>('ecom-os-products', seedProducts);
  const [orders, setOrders] = useLocalStorage<Order[]>('ecom-os-orders', seedOrders);
  const [customers, setCustomers] = useLocalStorage<Customer[]>('ecom-os-customers', seedCustomers);
  const [payments, setPayments] = useLocalStorage<Payment[]>('ecom-os-payments', seedPayments);

  const active = orders.filter((o) => o.status !== 'Cancelled');
  const revenue = active.reduce((s, o) => s + o.total, 0);
  const collected = payments.filter((p) => p.status === 'Received').reduce((s, p) => s + p.amount, 0);
  const lowStock = products.filter((p) => p.stock <= 10).length;
  const stats = [
    { label: 'Live products', value: String(products.filter((p) => p.status === 'Live').length) },
    { label: 'Orders', value: String(active.length) },
    { label: 'Order revenue', value: money(revenue) },
    { label: 'Payments received', value: money(collected) },
    { label: 'Customers', value: String(customers.length) },
    { label: 'Low-stock alerts', value: String(lowStock) },
  ];

  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} />
      <main className="mx-auto max-w-7xl space-y-4 px-4 py-6">
        <StatsBar stats={stats} />
        {tab === 'Overview' && (
          <div className="grid gap-4 lg:grid-cols-3">
            <section className="card">
              <h2 className="text-xl font-bold text-[#172333]">New orders to confirm</h2>
              <div className="mt-4 space-y-3">
                {orders.filter((o) => o.status === 'New').map((o) => (
                  <div key={o.id} className="rounded-2xl bg-[#f8ede5] p-4">
                    <p className="font-bold text-[#172333]">{o.ref} · {o.customer}</p>
                    <p className="text-sm text-[#6b5546]">{o.product} × {o.qty} · {money(o.total)} · {o.payment}</p>
                    <a className="btn-soft mt-2 inline-block" target="_blank" rel="noreferrer" href={wa(o.phone, `Assalamualaikum ${o.customer}, your order ${o.ref} is received. Total ${money(o.total)}. Please confirm your address.`)}>Confirm on WhatsApp</a>
                  </div>
                ))}
                {orders.every((o) => o.status !== 'New') && <p className="text-sm text-[#6b5546]">No new orders waiting.</p>}
              </div>
            </section>
            <section className="card">
              <h2 className="text-xl font-bold text-[#172333]">Money waiting</h2>
              <p className="mt-3 text-3xl font-extrabold text-[#172333]">{money(active.reduce((s, o) => s + Math.max(0, o.total - o.paid), 0))}</p>
              <p className="mt-1 text-sm text-[#6b5546]">COD and unpaid balances across active orders.</p>
              <button className="btn-primary mt-4" onClick={() => setTab('Payments')}>Open payments</button>
            </section>
            <section className="card">
              <h2 className="text-xl font-bold text-[#172333]">Restock alerts</h2>
              <div className="mt-4 space-y-3">
                {products.filter((p) => p.stock <= 10).map((p) => (
                  <p key={p.id} className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800 ring-1 ring-red-200">{p.name} — {p.stock} left</p>
                ))}
                {lowStock === 0 && <p className="text-sm text-[#6b5546]">Everything is well stocked.</p>}
              </div>
              <button className="btn-soft mt-4" onClick={() => setTab('Inventory')}>Open inventory</button>
            </section>
          </div>
        )}
        {tab === 'Products' && <ProductsPanel products={products} setProducts={setProducts} />}
        {tab === 'Orders' && <OrdersPanel orders={orders} setOrders={setOrders} products={products} setProducts={setProducts} />}
        {tab === 'Inventory' && <InventoryPanel products={products} setProducts={setProducts} />}
        {tab === 'Customers' && <CustomersPanel customers={customers} setCustomers={setCustomers} />}
        {tab === 'Payments' && <PaymentsPanel payments={payments} setPayments={setPayments} orders={orders} />}
        {tab === 'Analytics' && <AnalyticsPanel products={products} orders={orders} customers={customers} />}
        {tab === 'WhatsApp' && <WhatsAppPanel customers={customers} orders={orders} />}
        <footer className="card text-center">
          <p className="font-bold text-[#172333]">AI E-commerce Operating System — by Ayesha Qaisar</p>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-[#6b5546]">
            Demo with clearly labelled sample data, saved in your browser and installable like an app.
            The custom full-stack version adds a real storefront, customer accounts, online payments,
            courier integration, WhatsApp Business API, team roles and a cloud database.
          </p>
          <p className="mt-3 text-sm font-semibold text-[#172333]">Custom store for your business: aychstx@gmail.com · Smaller setup PKR 40,000–80,000 · Full-stack PKR 80,000–150,000+</p>
        </footer>
      </main>
    </div>
  );
}
