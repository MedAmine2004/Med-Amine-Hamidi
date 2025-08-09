import { normalizePsRow, categorizeAnalog } from '@/lib/normalize';

const row = {
  pl_name: 'Test b', hostname: 'Test', st_teff: 5800, st_rad: 1, st_mass: 1, st_lum: 1,
  st_spectype: 'G', st_vmag: 5, sy_dist: 10, sy_snum: 1,
  pl_rade: 1.1, pl_orbsmax: 1, pl_orbeccen: 0.02,
  pl_orbper: 365, pl_insol: 1, disc_year: 2011,
  default_flag: 1,
};

test('normalize ps row to Planet', () => {
  const p = normalizePsRow(row);
  expect(p.name).toBe('Test b');
  expect(p.host.name).toBe('Test');
  expect(p.radiusEarth).toBeCloseTo(1.1);
  expect(p.inHabitableZone).toBe(true);
});

test('categorize analog', () => {
  expect(categorizeAnalog(1.0)).toBe('earth');
  expect(categorizeAnalog(2.0)).toBe('neptune');
  expect(categorizeAnalog(10)).toBe('jupiter');
});