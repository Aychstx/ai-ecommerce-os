import type { Order, Payment } from '../lib/types';
import { money } from '../lib/store';

export default function PaymentsPanel({ payments, setPayments, orders }: {
  payments: Payment[]; setPayments: (p: Payment[]) => void; orders: Order[];
}) {
  const received = payments.filter((p) => p.status === 'Received').reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);
  const codDue = orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Math.max(0, o.total - o.paid), 0);
  const byMethod = Array.from(new Set(payments.map((p) => p.method))).map((m) => ({
    method: m, total: payments.filter((p) => p.method === m && p.status === 'Received').reduce((s, p) => s + p.amount, 0),
  }));
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card lg:col-span-2">
        <h2 className="text-xl font-bold text-[#172333]">Payments</h2>
        <p className="mt-1 text-sm text-[#6b5546]">Received <b className="text-[#172333]">{money(received)}</b> · Pending <b className="text-[#172333]">{money(pending)}</b> · COD still to collect <b className="text-[#172333]">{money(codDue)}</b></p>
        <div className="mt-4 space-y-3">
          {payments.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f8ede5] p-4">
              <div><p className="font-bold text-[#172333]">{p.ref} · {p.customer}</p><p className="text-sm text-[#6b5546]">{p.method} · {p.date} · {p.status}</p></div>
              <div className="flex items-center gap-2">
                <p className="font-extrabold text-[#172333]">{money(p.amount)}</p>
                {p.status === 'Pending' && <button className="btn-primary" onClick={() => setPayments(payments.map((x) => x.id === p.id ? { ...x, status: 'Received' } : x))}>Mark received</button>}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-xl font-bold text-[#172333]">Received by method</h2>
        <div className="mt-4 space-y-3">
          {byMethod.map((m) => (
            <div key={m.method}>
              <div className="flex justify-between text-sm font-semibold text-[#172333]"><span>{m.method}</span><span>{money(m.total)}</span></div>
              <div className="mt-1 h-2 rounded-full bg-[#f8ede5]"><div className="h-2 rounded-full bg-[#172333]" style={{ width: `${received ? Math.round((m.total / received) * 100) : 0}%` }} /></div>
            </div>
          ))}
        </div>
        <button className="btn-soft mt-5 w-full" onClick={() => window.print()}>Print payment report</button>
      </section>
    </div>
  );
}
