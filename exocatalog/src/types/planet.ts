export type AnalogCategory = 'earth' | 'neptune' | 'jupiter' | 'unknown';

export interface HostStar {
  name: string | null;
  effectiveTemperatureK: number | null; // st_teff
  radiusSolar: number | null; // st_rad
  massSolar: number | null; // st_mass
  luminositySolar: number | null; // st_lum
  spectralType: string | null; // st_spectype
  vMag: number | null; // st_vmag
  distancePc: number | null; // sy_dist
  numStars: number | null; // sy_snum
}

export interface Planet {
  name: string; // pl_name
  host: HostStar;
  discoveryMethod: string | null;
  discoveryYear: number | null;
  radiusEarth: number | null; // pl_rade
  radiusJupiter: number | null; // pl_radj
  massJupiter: number | null; // pl_bmassj
  orbitalPeriodDays: number | null; // pl_orbper
  semiMajorAxisAU: number | null; // pl_orbsmax
  eccentricity: number | null; // pl_orbeccen
  equilibriumTempK: number | null; // pl_eqt
  insolationEarth: number | null; // pl_insol
  rightAscensionDeg: number | null; // ra
  declinationDeg: number | null; // dec
  systemNumPlanets: number | null; // sy_pnum
  defaultFlag: boolean | null; // default_flag
  analog: AnalogCategory;
  inHabitableZone: boolean | null;
}

export interface PlanetSearchQuery {
  q?: string;
  analogs?: AnalogCategory[];
  habitableOnly?: boolean;
  radiusEarthMin?: number;
  radiusEarthMax?: number;
  periodMin?: number;
  periodMax?: number;
  insolationMin?: number;
  insolationMax?: number;
  discoveryYearMin?: number;
  discoveryYearMax?: number;
}