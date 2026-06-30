'use client';

import dynamic from 'next/dynamic';
import { Canvas } from '@react-three/fiber';
import Link from 'next/link';
import Button from '@/components/ui/Button';

// Particle field and bottle are client-only Three.js — load dynamically, no SSR
const ParticleField = dynamic(() => import('@/components/3d/ParticleField'), { ssr: false });
const ProductHero = dynamic(() => import('@/components/3d/ProductHero'), { ssr: false });

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[640px] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 30], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
          <ParticleField />
        </Canvas>
      </div>

      {/* 3D bottle, hidden on mobile for performance */}
      <div className="absolute right-12 top-1/2 hidden h-64 w-48 -translate-y-1/2 lg:block">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 3, 3]} intensity={1} />
          <ProductHero />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-2xl">
        <span className="mb-4 inline-block rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          Premium Natural Supplements
        </span>
        <h1 className="mb-5 font-display text-5xl font-black leading-tight md:text-6xl">
          Fuel Your Body.
          <br />
          Transform Your Life.
        </h1>
        <p className="mb-8 text-sm font-light leading-relaxed text-white/60 md:text-base">
          Premium science-backed supplements. Trusted by 50,000+ customers in 30+ countries.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/products">
            <Button variant="primary" size="lg">
              Shop Now →
            </Button>
          </Link>
          <Link href="/distributors">
            <Button variant="outline" size="lg">
              Become a Distributor
            </Button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
