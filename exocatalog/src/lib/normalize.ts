import { DEFAULT_ANALOG_THRESHOLDS } from '@/config/analogs';
import type { Planet, HostStar, AnalogCategory } from '@/types/planet';
import { isInHabitableZone } from '@/lib/habitableZone';

export type PsRow = Record<string, unknown>;

function toNumber(val: unknown): number | null {
  if (val == null) return null;
  const n = typeof val === 'number' ? val : Number(val);
  return isFinite(n) ? n : null;
}

function toBoolean(val: unknown): boolean | null {
  if (val == null) return null;
  if (typeof val === 'boolean') return val;
  if (typeof val === 'number') return val !== 0;
  if (typeof val === 'string') return val.toLowerCase() === 'true' || val === '1';
  return null;
}

export function categorizeAnalog(radiusEarth: number | null): AnalogCategory {
  if (radiusEarth == null) return 'unknown';
  const t = DEFAULT_ANALOG_THRESHOLDS;
  if (radiusEarth <= t.earth.maxRadiusEarth) return 'earth';
  if (radiusEarth >= t.jupiter.minRadiusEarth) return 'jupiter';
  if (radiusEarth >= t.neptune.minRadiusEarth && radiusEarth <= t.neptune.maxRadiusEarth) return 'neptune';
  return 'unknown';
}

export function normalizePsRow(row: PsRow): Planet {
  const host: HostStar = {
    name: (row['hostname'] as string) ?? null,
    effectiveTemperatureK: toNumber(row['st_teff']),
    radiusSolar: toNumber(row['st_rad']),
    massSolar: toNumber(row['st_mass']),
    luminositySolar: toNumber(row['st_lum']),
    spectralType: (row['st_spectype'] as string) ?? null,
    vMag: toNumber(row['st_vmag']),
    distancePc: toNumber(row['sy_dist']),
    numStars: toNumber(row['sy_snum']),
  };

  const radiusEarth = toNumber(row['pl_rade']);
  const semiMajorAxisAU = toNumber(row['pl_orbsmax']);

  const planet: Planet = {
    name: String(row['pl_name'] ?? 'Unknown'),
    host,
    discoveryMethod: (row['discoverymethod'] as string) ?? null,
    discoveryYear: toNumber(row['disc_year']),
    radiusEarth,
    radiusJupiter: toNumber(row['pl_radj']),
    massJupiter: toNumber(row['pl_bmassj']),
    orbitalPeriodDays: toNumber(row['pl_orbper']),
    semiMajorAxisAU,
    eccentricity: toNumber(row['pl_orbeccen']),
    equilibriumTempK: toNumber(row['pl_eqt']),
    insolationEarth: toNumber(row['pl_insol']),
    rightAscensionDeg: toNumber(row['ra']),
    declinationDeg: toNumber(row['dec']),
    systemNumPlanets: toNumber(row['sy_pnum']),
    defaultFlag: toBoolean(row['default_flag']),
    analog: categorizeAnalog(radiusEarth),
    inHabitableZone: isInHabitableZone(host, semiMajorAxisAU),
  };

  return planet;
}

export function sortPlanetsByName(planets: Planet[]): Planet[] {
  return [...planets].sort((a, b) => a.name.localeCompare(b.name));
}