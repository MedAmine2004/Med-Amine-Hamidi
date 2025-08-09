#!/usr/bin/env tsx

import { buildAdqlSelect, fetchPsTable } from '@/lib/nasa';
import { normalizePsRow, sortPlanetsByName } from '@/lib/normalize';
import { promises as fs } from 'fs';
import path from 'path';

async function main() {
  const adql = buildAdqlSelect();
  const rows = await fetchPsTable(adql);
  const planets = sortPlanetsByName(rows.map(normalizePsRow));
  const outDir = path.join(process.cwd(), 'data', 'cache');
  await fs.mkdir(outDir, { recursive: true });
  const payload = {
    source: 'tap_cached',
    count: planets.length,
    planets,
    citation: {
      dataset: 'NASA Exoplanet Archive, Planetary Systems (ps) table',
      accessDate: new Date().toISOString(),
      url: 'https://exoplanetarchive.ipac.caltech.edu/',
    },
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(path.join(outDir, 'planets.json'), JSON.stringify(payload));
  console.log(`Wrote ${planets.length} planets to data/cache/planets.json`);
}

main().catch((err) => { console.error(err); process.exit(1); });