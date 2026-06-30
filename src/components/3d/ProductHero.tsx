'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export default function ProductHero() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <group ref={groupRef}>
        {/* Bottle body */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.8, 1, 2.5, 32]} />
          <meshPhongMaterial color="#00B4CC" shininess={80} specular="#ffffff" />
        </mesh>
        {/* Bottle cap */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshPhongMaterial color="#E67E22" shininess={60} />
        </mesh>
        {/* Accent ring */}
        <mesh position={[0, 0.4, 0]}>
          <torusGeometry args={[0.85, 0.06, 16, 32]} />
          <meshPhongMaterial color="#6B21A8" />
        </mesh>
      </group>
    </Float>
  );
}
