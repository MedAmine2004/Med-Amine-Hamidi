import type { HostStar } from '@/types/planet';

// Simple habitable zone approximation based on stellar luminosity
// Conservative bounds from Kasting/Kopparapu approximations:
// Inner ~ 0.95 * sqrt(L/Lsun), Outer ~ 1.67 * sqrt(L/Lsun)
export function estimateLuminosityFromTeffAndRadius(luminositySolar: number | null, radiusSolar: number | null, effectiveTemperatureK: number | null): number | null {
  if (luminositySolar != null) return luminositySolar;
  if (radiusSolar == null || effectiveTemperatureK == null) return null;
  const tSun = 5772; // K
  const l = (radiusSolar ** 2) * (effectiveTemperatureK / tSun) ** 4;
  return isFinite(l) ? l : null;
}

export function habitableZoneAU(host: HostStar): { innerAU: number | null; outerAU: number | null } {
  const L = estimateLuminosityFromTeffAndRadius(host.luminositySolar, host.radiusSolar, host.effectiveTemperatureK);
  if (L == null) return { innerAU: null, outerAU: null };
  const factor = Math.sqrt(L);
  return { innerAU: 0.95 * factor, outerAU: 1.67 * factor };
}

export function isInHabitableZone(host: HostStar, semiMajorAxisAU: number | null): boolean | null {
  if (semiMajorAxisAU == null) return null;
  const range = habitableZoneAU(host);
  if (range.innerAU == null || range.outerAU == null) return null;
  return semiMajorAxisAU >= range.innerAU && semiMajorAxisAU <= range.outerAU;
}