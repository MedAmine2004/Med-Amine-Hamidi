import type { Planet } from '@/types/planet';

export default function OrbitViz2D({ planet }: { planet: Planet }) {
  const a = planet.semiMajorAxisAU ?? 1;
  const e = Math.max(0, Math.min(planet.eccentricity ?? 0, 0.95));
  const width = 240;
  const height = 240;
  const cx = width / 2;
  const cy = height / 2;
  const scale = 80 / a; // scale semi-major axis to fit
  const rx = a * scale;
  const ry = rx * Math.sqrt(1 - e * e);
  const focusOffset = e * rx;
  return (
    <svg width={width} height={height} role="img" aria-label="Orbit visualization" className="bg-slate-900 rounded-md">
      <defs>
        <radialGradient id="star" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff59d" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>
      <g transform={`translate(${cx - focusOffset}, ${cy})`}>
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke="#93c5fd" strokeWidth={1.5} />
      </g>
      <circle cx={cx} cy={cy} r={6} fill="url(#star)" />
    </svg>
  );
}