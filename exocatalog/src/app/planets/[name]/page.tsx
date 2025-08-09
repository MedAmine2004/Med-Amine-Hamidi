import { notFound } from 'next/navigation';
import OrbitViz3D from '@/components/OrbitViz3D';
import OrbitViz2D from '@/components/OrbitViz2D';
import { buildAdqlSelect, fetchPsTable } from '@/lib/nasa';
import { normalizePsRow } from '@/lib/normalize';
import Link from 'next/link';

interface Params { name: string }

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const p = await params;
  return { title: decodeURIComponent(p.name) + ' – ExoCatalog' };
}

export default async function PlanetPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const name = decodeURIComponent(p.name);
  const adql = buildAdqlSelect(1, `pl_name='${name.replace(/'/g, "''")}'`);
  const rows = await fetchPsTable(adql);
  if (!rows.length) return notFound();
  const planet = normalizePsRow(rows[0]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <Link href="/" className="text-sm text-indigo-700 underline">← Back</Link>
      <h1 className="mt-2 text-2xl font-semibold">{planet.name}</h1>
      <p className="text-slate-600">Host: {planet.host.name ?? '—'} · Analog: <span className="capitalize">{planet.analog}</span> · HZ: {planet.inHabitableZone == null ? '—' : planet.inHabitableZone ? 'Yes' : 'No'}</p>
      <div className="mt-4">
        {/* Try 3D, fallback to 2D if WebGL unavailable via noscript or error boundary in client runtime */}
        <div className="hidden sm:block">
          {/* 3D */}
          <OrbitViz3D planet={planet} />
        </div>
        <div className="sm:hidden">
          <OrbitViz2D planet={planet} />
        </div>
      </div>
      <section className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div><div className="text-xs text-slate-500">Radius (R⊕)</div><div className="text-lg">{planet.radiusEarth ?? '—'}</div></div>
        <div><div className="text-xs text-slate-500">Period (days)</div><div className="text-lg">{planet.orbitalPeriodDays ?? '—'}</div></div>
        <div><div className="text-xs text-slate-500">a (AU)</div><div className="text-lg">{planet.semiMajorAxisAU ?? '—'}</div></div>
        <div><div className="text-xs text-slate-500">Insolation (⊕)</div><div className="text-lg">{planet.insolationEarth ?? '—'}</div></div>
        <div><div className="text-xs text-slate-500">Teq (K)</div><div className="text-lg">{planet.equilibriumTempK ?? '—'}</div></div>
        <div><div className="text-xs text-slate-500">Discovery year</div><div className="text-lg">{planet.discoveryYear ?? '—'}</div></div>
      </section>
      <footer className="mt-6 text-xs text-slate-500">
        Data from NASA Exoplanet Archive (ps). Cite when using. Accessed {new Date().toISOString().slice(0,10)}.
      </footer>
    </div>
  );
}