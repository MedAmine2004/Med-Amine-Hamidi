import { NextRequest, NextResponse } from 'next/server';
import { buildAdqlSelect, buildWhereFromQuery, fetchPsTable } from '@/lib/nasa';
import { normalizePsRow, sortPlanetsByName } from '@/lib/normalize';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const params = Object.fromEntries(req.nextUrl.searchParams.entries());
  const where = buildWhereFromQuery(params);
  const adql = buildAdqlSelect(null, where);
  const rows = await fetchPsTable(adql);
  const planets = sortPlanetsByName(rows.map(normalizePsRow));
  return NextResponse.json({
    source: 'tap_proxy',
    count: planets.length,
    planets,
    adql,
    citation: {
      dataset: 'NASA Exoplanet Archive, Planetary Systems (ps) table',
      accessDate: new Date().toISOString(),
      url: 'https://exoplanetarchive.ipac.caltech.edu/',
    },
  });
}