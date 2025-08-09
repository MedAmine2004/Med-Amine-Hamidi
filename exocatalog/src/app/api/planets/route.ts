import { NextResponse } from 'next/server';
import { buildAdqlSelect, fetchPsTable } from '@/lib/nasa';
import { normalizePsRow, sortPlanetsByName } from '@/lib/normalize';
import { promises as fs } from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cachePath = path.join(process.cwd(), 'data', 'cache', 'planets.json');
    const buf = await fs.readFile(cachePath, 'utf-8');
    const cached = JSON.parse(buf);
    return NextResponse.json(cached);
  } catch {
    // Fallback to live fetch from TAP
    const adql = buildAdqlSelect();
    const rows = await fetchPsTable(adql);
    const planets = sortPlanetsByName(rows.map(normalizePsRow));
    return NextResponse.json({
      source: 'tap_live',
      count: planets.length,
      planets,
      citation: {
        dataset: 'NASA Exoplanet Archive, Planetary Systems (ps) table',
        accessDate: new Date().toISOString(),
        url: 'https://exoplanetarchive.ipac.caltech.edu/',
      },
    });
  }
}