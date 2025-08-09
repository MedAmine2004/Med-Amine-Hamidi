const BASE_TAP_URL = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync';

export const PS_COLUMNS = [
  'pl_name','hostname','discoverymethod','disc_year','st_teff','st_rad','st_mass','st_lum','st_spectype','sy_snum','sy_pnum','pl_rade','pl_radj','pl_bmassj','pl_orbper','pl_orbsmax','pl_orbeccen','pl_eqt','pl_insol','ra','dec','sy_dist','default_flag'
] as const;

export type PsColumn = typeof PS_COLUMNS[number];

export function buildAdqlSelect(limit: number | null = null, whereClause: string | null = null): string {
  const cols = PS_COLUMNS.join(',');
  let q = `select ${cols} from ps`;
  if (whereClause) q += ` where ${whereClause}`;
  q += ' order by pl_name asc';
  if (limit != null) q += ` limit ${limit}`;
  return q;
}

export async function fetchPsTable(adql: string): Promise<Record<string, unknown>[]> {
  const url = new URL(BASE_TAP_URL);
  url.searchParams.set('query', adql);
  url.searchParams.set('format', 'json');
  const res = await fetch(url.toString(), {
    headers: {
      'User-Agent': 'ExoCatalog/1.0 (educational; github.com/example)'
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`NASA TAP error ${res.status}: ${text}`);
  }
  const data = await res.json();
  if (!Array.isArray(data)) return [];
  return data as Record<string, unknown>[];
}

export function buildWhereFromQuery(params: Record<string, string | string[] | undefined>): string | null {
  const clauses: string[] = [];
  const q = typeof params.q === 'string' ? params.q.trim() : '';
  if (q) {
    const safe = q.replace(/'/g, "''");
    clauses.push(`(lower(pl_name) like lower('%${safe}%') or lower(hostname) like lower('%${safe}%'))`);
  }
  const radiusMin = Number(params.radiusEarthMin ?? '');
  const radiusMax = Number(params.radiusEarthMax ?? '');
  if (!Number.isNaN(radiusMin)) clauses.push(`pl_rade >= ${radiusMin}`);
  if (!Number.isNaN(radiusMax)) clauses.push(`pl_rade <= ${radiusMax}`);

  const pMin = Number(params.periodMin ?? '');
  const pMax = Number(params.periodMax ?? '');
  if (!Number.isNaN(pMin)) clauses.push(`pl_orbper >= ${pMin}`);
  if (!Number.isNaN(pMax)) clauses.push(`pl_orbper <= ${pMax}`);

  const yMin = Number(params.discoveryYearMin ?? '');
  const yMax = Number(params.discoveryYearMax ?? '');
  if (!Number.isNaN(yMin)) clauses.push(`disc_year >= ${yMin}`);
  if (!Number.isNaN(yMax)) clauses.push(`disc_year <= ${yMax}`);

  // Note: habitable zone cannot be expressed directly in ADQL without derived fields; client filters can refine further.

  return clauses.length ? clauses.join(' and ') : null;
}