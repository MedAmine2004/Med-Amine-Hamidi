import { buildAdqlSelect, fetchPsTable } from '@/lib/nasa';
import { normalizePsRow } from '@/lib/normalize';
import type { Planet } from '@/types/planet';
import Link from 'next/link';

function cell(label: string, value: string | number | null | undefined) {
  return (
    <div className="p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-sm">{value ?? '—'}</div>
    </div>
  );
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ names?: string }> }) {
  const sp = await searchParams;
  const names = (sp.names ?? '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 4);
  let planets: Planet[] = [];
  if (names.length) {
    const where = names.map((n) => `pl_name='${n.replace(/'/g, "''")}'`).join(' or ');
    const rows = await fetchPsTable(buildAdqlSelect(null, `(${where})`));
    planets = rows.map((r) => normalizePsRow(r));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-semibold">Compare planets</h1>
      <p className="text-sm text-slate-600">Pass up to 4 planet names via query: <code>?names=Kepler-22%20b,Kepler-452%20b</code></p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {planets.map((p) => (
          <div key={p.name} className="rounded-lg border border-slate-200">
            <div className="p-3 font-medium text-indigo-700"><Link href={`/planets/${encodeURIComponent(p.name)}`}>{p.name}</Link></div>
            {cell('Host', p.host.name)}
            {cell('Radius (R⊕)', p.radiusEarth)}
            {cell('Period (days)', p.orbitalPeriodDays)}
            {cell('a (AU)', p.semiMajorAxisAU)}
            {cell('Insolation (⊕)', p.insolationEarth)}
            {cell('Analog', p.analog)}
            {cell('HZ', p.inHabitableZone == null ? '—' : p.inHabitableZone ? 'Yes' : 'No')}
          </div>
        ))}
      </div>
    </div>
  );
}