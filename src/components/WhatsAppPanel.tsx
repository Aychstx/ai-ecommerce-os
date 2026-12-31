import { useState } from 'react';
import type { Customer, Order } from '../lib/types';
import { money, wa } from '../lib/store';

const templates = [
  { name: 'Order confirmed', text: (c: Customer, o?: Order) => `Assalamualaikum ${c.name}, your order ${o?.ref ?? ''} is confirmed. Total ${o ? money(o.total) : ''}. We will share tracking soon. Thank you.` },
  { name: 'Payment reminder', text: (c: Customer, o?: Order) => `Assalamualaikum ${c.name}, a friendly reminder for order ${o?.ref ?? ''}. Balance ${o ? money(Math.max(0, o.total - o.paid)) : ''}. You can pay by EasyPaisa or bank transfer.` },
  { name: 'New arrivals', text: (c: Customer) => `Assalamualaikum ${c.name}, new arrivals are live in our store. Reply here and we will help you choose and order on WhatsApp.` },
  { name: 'Thank you', text: (c: Customer) => `Assalamualaikum ${c.name}, thank you for shopping with us. Your feedback means a lot — please share your experience.` },
];
export default function WhatsAppPanel({ customers, orders }: { customers: Customer[]; orders: Order[] }) {
  const [customerId, setCustomerId] = useState(customers[0]?.id ?? '');
  const [template, setTemplate] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const customer = customers.find((c) => c.id === customerId) ?? customers[0];
  const order = customer ? orders.find((o) => o.customer === customer.name) : undefined;
  const message = customer ? templates[template].text(customer, order) : '';
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card lg:col-span-2">
        <h2 className="text-xl font-bold text-[#172333]">WhatsApp centre</h2>
        <p className="mt-1 text-sm text-[#6b5546]">Personalised templates open in WhatsApp with the message ready to send. The custom full-stack version can connect the official WhatsApp Business API.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div><label className="label">Customer</label>
            <select className="input" value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.city}</option>)}
            </select></div>
          <div><label className="label">Template</label>
            <select className="input" value={template} onChange={(e) => setTemplate(+e.target.value)}>
              {templates.map((t, i) => <option key={t.name} value={i}>{t.name}</option>)}
            </select></div>
        </div>
        <div className="mt-4 rounded-2xl bg-[#e7f6ec] p-4 ring-1 ring-emerald-200">
          <p className="text-xs font-bold tracking-wide text-emerald-800 uppercase">Message preview</p>
          <p className="mt-2 text-sm leading-6 text-[#1d2227]">{message || 'Add a customer first.'}</p>
        </div>
        {customer && (
          <a className="btn-primary mt-4 inline-block" target="_blank" rel="noreferrer" href={wa(customer.phone, message)}
            onClick={() => setLog([`${templates[template].name} → ${customer.name}`, ...log])}>Send on WhatsApp</a>
        )}
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-bold text-[#172333]">Message log</h2>
        <div className="mt-4 space-y-2">
          {log.map((l, i) => <p key={i} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm font-semibold text-[#172333]">{l}</p>)}
          {log.length === 0 && <p className="text-sm text-[#6b5546]">Messages you send from here will be listed.</p>}
        </div>
      </section>
    </div>
  );
}
