"use client";

import { useMemo } from 'react';
import type { Planet } from '@/types/planet';
import Papa from 'papaparse';

export default function PlanetTable({ planets }: { planets: Planet[] }) {
  const csv = useMemo(() => Papa.unparse(planets.map((p) => ({
    name: p.name,
    host: p.host.name,
    radiusEarth: p.radiusEarth,
    periodDays: p.orbitalPeriodDays,
    semiMajorAxisAU: p.semiMajorAxisAU,
    insolationEarth: p.insolationEarth,
    discoveryYear: p.discoveryYear,
    analog: p.analog,
    inHabitableZone: p.inHabitableZone,
  }))), [planets]);

  function download(type: 'csv' | 'json') {
    if (type === 'csv') {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'exocatalog.csv';
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const blob = new Blob([JSON.stringify(planets, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'exocatalog.json';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  return (
    <div className="mt-4">
      <div className="flex justify-between items-center mb-2">
        <div className="text-sm text-slate-600">{planets.length.toLocaleString()} results</div>
        <div className="flex gap-2">
          <button className="rounded-md border border-slate-300 px-3 py-1.5 text-sm" onClick={() => download('csv')}>Download CSV</button>
          <button className="rounded-md border border-slate-300 px-3 py-1.5 text-sm" onClick={() => download('json')}>Download JSON</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2">Planet</th>
              <th className="px-3 py-2">Host</th>
              <th className="px-3 py-2">R (R⊕)</th>
              <th className="px-3 py-2">Period (d)</th>
              <th className="px-3 py-2">a (AU)</th>
              <th className="px-3 py-2">HZ</th>
              <th className="px-3 py-2">Analog</th>
              <th className="px-3 py-2">Year</th>
            </tr>
          </thead>
          <tbody>
            {planets.map((p) => (
              <tr key={p.name} className="border-b last:border-0 hover:bg-slate-50">
                <td className="px-3 py-2 text-indigo-700 underline"><a href={`/planets/${encodeURIComponent(p.name)}`}>{p.name}</a></td>
                <td className="px-3 py-2">{p.host.name}</td>
                <td className="px-3 py-2">{p.radiusEarth ?? '—'}</td>
                <td className="px-3 py-2">{p.orbitalPeriodDays ?? '—'}</td>
                <td className="px-3 py-2">{p.semiMajorAxisAU ?? '—'}</td>
                <td className="px-3 py-2">{p.inHabitableZone == null ? '—' : p.inHabitableZone ? 'Yes' : 'No'}</td>
                <td className="px-3 py-2 capitalize">{p.analog}</td>
                <td className="px-3 py-2">{p.discoveryYear ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}