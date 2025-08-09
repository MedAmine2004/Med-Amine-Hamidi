"use client";

import { Canvas } from '@react-three/fiber';
import type { Planet } from '@/types/planet';

function Scene({ planet }: { planet: Planet }) {
  const a = planet.semiMajorAxisAU ?? 1;
  const e = Math.max(0, Math.min(planet.eccentricity ?? 0, 0.95));
  const scale = 2 / a; // simple scale
  const orbitRadius = a * scale;
  // Ellipse approximation using ring for simplicity
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 0]} intensity={1.2} />
      <mesh>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial emissive={'#FDBA74'} emissiveIntensity={1} color={'#FDE68A'} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[e * orbitRadius, 0, 0]}>
        <ringGeometry args={[orbitRadius - 0.005, orbitRadius + 0.005, 128]} />
        <meshBasicMaterial color={'#93C5FD'} side={2} />
      </mesh>
    </>
  );
}

export default function OrbitViz3D({ planet }: { planet: Planet }) {
  return (
    <div className="h-64 w-full overflow-hidden rounded-md bg-slate-900">
      <Canvas camera={{ position: [0, 1.2, 3] }}>
        <Scene planet={planet} />
      </Canvas>
    </div>
  );
}