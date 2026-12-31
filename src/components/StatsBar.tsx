export default function StatsBar({ stats }: { stats: { label: string; value: string }[] }) {
  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {stats.map((s) => (
        <div key={s.label} className="card">
          <p className="text-2xl font-extrabold text-[#172333]">{s.value}</p>
          <p className="mt-1 text-xs font-semibold tracking-wide text-[#8a6d5c] uppercase">{s.label}</p>
        </div>
      ))}
    </section>
  );
}
