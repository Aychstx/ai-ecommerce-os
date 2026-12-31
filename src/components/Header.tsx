import type { Tab } from '../lib/types';
const tabs: Tab[] = ['Overview', 'Products', 'Orders', 'Inventory', 'Customers', 'Payments', 'Analytics', 'WhatsApp'];
export default function Header({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <header className="bg-[#172333] text-white">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <p className="text-xs font-bold tracking-[0.25em] text-[#e8cfc0] uppercase">Installable PWA · One system for your whole store</p>
        <h1 className="mt-1 text-3xl font-extrabold">AI E-commerce Operating System</h1>
        <p className="mt-1 text-sm text-[#e8cfc0]">by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor</p>
        <nav className="mt-5 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t ? 'bg-[#e8cfc0] text-[#172333]' : 'bg-white/10 text-white hover:bg-white/20'}`}>{t}</button>
          ))}
        </nav>
      </div>
    </header>
  );
}
