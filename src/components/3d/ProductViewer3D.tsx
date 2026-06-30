'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';

interface ProductViewer3DProps {
  colorPrimary?: string;
  colorAccent?: string;
}

export default function ProductViewer3D({
  colorPrimary = '#00B4CC',
  colorAccent = '#6B21A8',
}: ProductViewer3DProps) {
  return (
    <div className="h-[360px] w-full md:h-[420px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 3]} intensity={1} />
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.5}>
          <group>
            <mesh position={[0, -0.3, 0]}>
              <cylinderGeometry args={[0.9, 1.1, 2.8, 32]} />
              <meshPhongMaterial color={colorPrimary} shininess={90} specular="#ffffff" />
            </mesh>
            <mesh position={[0, 1.4, 0]}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshPhongMaterial color={colorAccent} shininess={60} />
            </mesh>
          </group>
        </Float>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
