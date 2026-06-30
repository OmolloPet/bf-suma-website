'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const BRAND_COLORS = ['#00B4CC', '#6B21A8', '#E67E22', '#27AE60'];
const PARTICLE_COUNT = 500;

export default function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const color = new THREE.Color();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

      color.set(BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)]);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, colors };
  }, []);

  // Track mouse for subtle parallax
  useMemo(() => {
    if (typeof window === 'undefined') return;
    window.addEventListener('mousemove', (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.02;

    // Drift particles upward and wrap around
    const posAttr = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = posAttr.getY(i) + delta * 1.5;
      posAttr.setY(i, y > 50 ? -50 : y);
    }
    posAttr.needsUpdate = true;

    // Mouse parallax
    pointsRef.current.rotation.x += (mouse.current.y * 0.05 - pointsRef.current.rotation.x) * 0.02;
    pointsRef.current.rotation.z += (mouse.current.x * 0.05 - pointsRef.current.rotation.z) * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.6} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}
