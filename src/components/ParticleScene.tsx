import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const EMERALD = new THREE.Color('#00E5A0');
const AQUA = new THREE.Color('#66D9FF');

interface ParticleFieldProps {
  count: number;
}

/**
 * A drifting particle storm on a sphere-ish shell. Each particle oscillates
 * along a per-particle phase, and the whole field tilts toward the pointer.
 * All motion is computed on the GPU-friendly buffer in a single useFrame loop.
 */
function ParticleField({ count }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const { positions, colors, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const color = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      // Distribute on a fuzzy sphere shell for a storm-cloud volume.
      const radius = 2.2 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = radius * Math.cos(phi);

      color.copy(EMERALD).lerp(AQUA, Math.random());
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      seeds[i] = Math.random() * Math.PI * 2;
    }
    return { positions, colors, seeds };
  }, [count]);

  useFrame(({ clock }) => {
    const points = pointsRef.current;
    if (!points) return;
    const t = clock.getElapsedTime();

    // Slow rotation + pointer parallax on the whole field (cheap: one matrix).
    points.rotation.y = t * 0.05 + pointer.x * 0.35;
    points.rotation.x = Math.sin(t * 0.08) * 0.1 + pointer.y * -0.25;

    // Gentle breathing along per-particle phases, updated in-place.
    const geo = points.geometry;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < count; i += 1) {
      const base = i * 3 + 1;
      arr[base] += Math.sin(t * 0.8 + seeds[i]) * 0.0012;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Lazy-loaded hero canvas. Particle count scales down on small screens and
 * the device pixel ratio is capped to keep mobile GPUs comfortable.
 */
export default function ParticleScene() {
  const isSmallScreen =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;
  const count = isSmallScreen ? 2200 : 5200;

  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 55 }}
      dpr={[1, 1.75]}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
      className="!absolute inset-0"
    >
      <ParticleField count={count} />
    </Canvas>
  );
}
