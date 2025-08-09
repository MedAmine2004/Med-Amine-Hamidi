import { habitableZoneAU, isInHabitableZone } from '@/lib/habitableZone';
import type { HostStar } from '@/types/planet';

const sun: HostStar = {
  name: 'Sun', effectiveTemperatureK: 5772, radiusSolar: 1, massSolar: 1, luminositySolar: 1,
  spectralType: 'G2V', vMag: 0, distancePc: 0, numStars: 1,
};

test('habitable zone for Sun', () => {
  const hz = habitableZoneAU(sun);
  expect(hz.innerAU).toBeCloseTo(0.95, 2);
  expect(hz.outerAU).toBeCloseTo(1.67, 2);
});

test('1 AU is in HZ around Sun', () => {
  expect(isInHabitableZone(sun, 1)).toBe(true);
});

test('0.5 AU is outside HZ around Sun', () => {
  expect(isInHabitableZone(sun, 0.5)).toBe(false);
});