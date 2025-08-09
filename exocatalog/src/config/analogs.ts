export interface AnalogThresholds {
  earth: { maxRadiusEarth: number };
  neptune: { minRadiusEarth: number; maxRadiusEarth: number };
  jupiter: { minRadiusEarth: number };
}

export const DEFAULT_ANALOG_THRESHOLDS: AnalogThresholds = {
  earth: { maxRadiusEarth: 1.5 },
  neptune: { minRadiusEarth: 1.5, maxRadiusEarth: 3.5 },
  jupiter: { minRadiusEarth: 6 },
};