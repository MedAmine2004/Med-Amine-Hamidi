"use client";

import { useState } from 'react';
import type { AnalogCategory } from '@/types/planet';

export interface Filters {
  q?: string;
  radiusEarthMin?: number;
  radiusEarthMax?: number;
  periodMin?: number;
  periodMax?: number;
  discoveryYearMin?: number;
  discoveryYearMax?: number;
  habitableOnly?: boolean;
  analogs?: AnalogCategory[];
}

export default function FiltersPanel({ onChange }: { onChange: (f: Filters) => void }) {
  const [filters, setFilters] = useState<Filters>({ analogs: [], habitableOnly: false });

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onChange(next);
  }

  function toggleAnalog(kind: AnalogCategory) {
    const set = new Set(filters.analogs ?? []);
    if (set.has(kind)) set.delete(kind); else set.add(kind);
    update('analogs', Array.from(set));
  }

  return (
    <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Filters">
      <div className="col-span-2">
        <label className="block text-sm font-medium text-slate-700" htmlFor="q">Keyword</label>
        <input id="q" type="text" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('q', e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="rmin">Radius ≥ (R⊕)</label>
        <input id="rmin" type="number" step="any" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('radiusEarthMin', e.target.value ? Number(e.target.value) : undefined)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="rmax">Radius ≤ (R⊕)</label>
        <input id="rmax" type="number" step="any" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('radiusEarthMax', e.target.value ? Number(e.target.value) : undefined)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="pmin">Period ≥ (days)</label>
        <input id="pmin" type="number" step="any" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('periodMin', e.target.value ? Number(e.target.value) : undefined)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="pmax">Period ≤ (days)</label>
        <input id="pmax" type="number" step="any" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('periodMax', e.target.value ? Number(e.target.value) : undefined)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="ymin">Year ≥</label>
        <input id="ymin" type="number" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('discoveryYearMin', e.target.value ? Number(e.target.value) : undefined)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="ymax">Year ≤</label>
        <input id="ymax" type="number" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" onChange={(e) => update('discoveryYearMax', e.target.value ? Number(e.target.value) : undefined)} />
      </div>
      <div className="col-span-2 flex items-center gap-3">
        <input id="hz" type="checkbox" checked={!!filters.habitableOnly} onChange={(e) => update('habitableOnly', e.target.checked)} className="h-4 w-4" />
        <label htmlFor="hz" className="text-sm text-slate-800">Habitable zone only</label>
      </div>
      <div className="col-span-2 flex flex-wrap gap-2" role="group" aria-label="Analog category">
        {(['earth','neptune','jupiter'] as AnalogCategory[]).map((a) => (
          <button key={a} type="button" onClick={() => toggleAnalog(a)} aria-pressed={(filters.analogs ?? []).includes(a)} className={`rounded-full px-3 py-1 text-sm border ${ (filters.analogs ?? []).includes(a) ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 text-slate-700'}`}>{a[0].toUpperCase() + a.slice(1)}</button>
        ))}
      </div>
    </fieldset>
  );
}