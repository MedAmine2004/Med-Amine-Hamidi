"use client";

import { useQuery } from '@tanstack/react-query';
import SearchBar from '@/components/SearchBar';
import FiltersPanel, { Filters } from '@/components/FiltersPanel';
import PlanetTable from '@/components/PlanetTable';
import type { Planet } from '@/types/planet';
import { useState, useMemo } from 'react';

export default function Home() {
  const [filters, setFilters] = useState<Filters>({ analogs: [], habitableOnly: false });
  const [q, setQ] = useState('');

  const params = useMemo(() => {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (filters.radiusEarthMin != null) p.set('radiusEarthMin', String(filters.radiusEarthMin));
    if (filters.radiusEarthMax != null) p.set('radiusEarthMax', String(filters.radiusEarthMax));
    if (filters.periodMin != null) p.set('periodMin', String(filters.periodMin));
    if (filters.periodMax != null) p.set('periodMax', String(filters.periodMax));
    if (filters.discoveryYearMin != null) p.set('discoveryYearMin', String(filters.discoveryYearMin));
    if (filters.discoveryYearMax != null) p.set('discoveryYearMax', String(filters.discoveryYearMax));
    return p.toString();
  }, [q, filters]);

  const { data, isLoading, isError } = useQuery<{ planets: Planet[]; count: number; source: string; adql?: string }>({
    queryKey: ['search', params],
    queryFn: async () => {
      const res = await fetch(`/api/search?${params}`);
      if (!res.ok) throw new Error('Failed to fetch');
      return res.json();
    },
  });

  const filtered = useMemo(() => {
    let list = data?.planets ?? [];
    if (filters.habitableOnly) list = list.filter((p) => p.inHabitableZone === true);
    if ((filters.analogs ?? []).length) list = list.filter((p) => (filters.analogs ?? []).includes(p.analog));
    return list;
  }, [data, filters]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">ExoCatalog</h1>
        <SearchBar onSearch={setQ} />
      </header>
      <section className="mt-4">
        <FiltersPanel onChange={setFilters} />
      </section>
      <section className="mt-4">
        {isLoading ? (
          <div role="status" aria-live="polite" className="text-sm text-slate-600">Loading…</div>
        ) : isError ? (
          <div role="alert" className="text-sm text-red-700">Failed to load data</div>
        ) : (
          <PlanetTable planets={filtered} />
        )}
      </section>
      <footer className="mt-6 text-xs text-slate-500">
        Data: NASA Exoplanet Archive (ps table). See citation in API. Nightly cache refresh.
      </footer>
    </div>
  );
}
