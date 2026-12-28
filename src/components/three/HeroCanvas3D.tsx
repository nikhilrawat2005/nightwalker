import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, useTexture } from '@react-three/drei';
import { ArrowDownRight, Box, Move3d } from 'lucide-react';
import * as THREE from 'three';
import { SHOWCASE_ARTIFACTS_3D, type ShowcaseArtifact3D } from '../../data/portfolio';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface PlaqueProps {
  item: ShowcaseArtifact3D;
  index: number;
  total: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
}

function ArtifactPlaqueMesh({ item, index, total, isSelected, onSelect }: PlaqueProps) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useTexture(item.texture);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  const dims = useMemo(() => {
    const img = texture.image as { width?: number; height?: number } | undefined;
    const rawRatio = img?.width && img?.height ? img.width / img.height : 1.77;
    const clampedRatio = Math.max(0.72, Math.min(1.85, rawRatio));
    const maxH = clampedRatio < 1.1 ? 1.55 : 1.18;
    const w = maxH * clampedRatio;
    return { w, h: maxH };
  }, [texture]);

  const angle = (index / total) * Math.PI * 2;
  const radius = 3.55;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  const y = index % 2 === 0 ? 0.16 : -0.06;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetScale = isSelected ? 1.24 : 0.88;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 7));
    groupRef.current.position.y = y + Math.sin(state.clock.elapsedTime * 1.1 + index) * 0.06;
  });

  return (
    <group
      ref={groupRef}
      position={[x, y, z]}
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      {/* Brushed Metallic Backing Slab */}
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[dims.w + 0.18, dims.h + 0.18, 0.08]} />
        <meshStandardMaterial
          color={isSelected ? '#2B160D' : '#18170F'}
          metalness={0.86}
          roughness={0.26}
          emissive={isSelected ? item.accent : '#000000'}
          emissiveIntensity={isSelected ? 0.25 : 0}
        />
      </mesh>

      {/* Bezel Edge Outline */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[dims.w + 0.22, dims.h + 0.22, 0.03]} />
        <meshStandardMaterial
          color={isSelected ? '#E8521A' : '#353129'}
          metalness={0.9}
          roughness={0.2}
          emissive={isSelected ? '#E8521A' : '#000000'}
          emissiveIntensity={isSelected ? 0.55 : 0}
        />
      </mesh>

      {/* Sharp Product / Portrait Screen Texture */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[dims.w, dims.h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function HeroOrbitalScene({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const carouselRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const total = SHOWCASE_ARTIFACTS_3D.length;

  useFrame((_state, delta) => {
    if (carouselRef.current) {
      const targetRot = -((activeIndex / total) * Math.PI * 2);
      // Shortest-angle angular wrap
      const current = carouselRef.current.rotation.y;
      let diff = ((targetRot - current + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      carouselRef.current.rotation.y += diff * Math.min(1, delta * 5.2);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.x += delta * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.35;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[6, 8, 6]} intensity={1.3} color="#EDEADF" />
      <pointLight position={[0, 2.5, 4.5]} intensity={1.8} color="#E8521A" />
      <pointLight position={[-4, -2, -4]} intensity={0.9} color="#EDEADF" />

      {/* Central Sculptural 3D Gyroscope Core & Illuminated Orbital Stage */}
      <Float speed={1.6} rotationIntensity={0.28} floatIntensity={0.35}>
        <group position={[0, 0.35, 0]}>
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[0.88, 1]} />
            <meshStandardMaterial
              color="#E8521A"
              wireframe
              emissive="#E8521A"
              emissiveIntensity={0.95}
            />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
            <torusGeometry args={[1.38, 0.03, 16, 84]} />
            <meshStandardMaterial color="#EDEADF" metalness={0.92} roughness={0.14} emissive="#E8521A" emissiveIntensity={0.38} />
          </mesh>
        </group>
      </Float>

      {/* Structural 3D Exhibition Platform Ring */}
      <group position={[0, -1.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[3.15, 3.95, 72]} />
          <meshStandardMaterial color="#18170F" metalness={0.8} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <torusGeometry args={[3.55, 0.025, 16, 96]} />
          <meshStandardMaterial color="#E8521A" emissive="#E8521A" emissiveIntensity={0.65} />
        </mesh>
      </group>

      {/* Orbiting 3D Artifact Display Ring */}
      <group ref={carouselRef} position={[0, 0.1, 0]}>
        <Suspense fallback={null}>
          {SHOWCASE_ARTIFACTS_3D.map((item, idx) => (
            <ArtifactPlaqueMesh
              key={item.id}
              item={item}
              index={idx}
              total={total}
              isSelected={idx === activeIndex}
              onSelect={onSelect}
            />
          ))}
        </Suspense>
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI / 2.8}
        maxPolarAngle={Math.PI / 1.75}
      />
    </>
  );
}

export function HeroCanvas3D({ onJumpToSection }: { onJumpToSection: (id: string) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [userInteracted, setUserInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);

    const el = containerRef.current;
    let observer: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    return () => {
      mq.removeEventListener('change', onMq);
      document.removeEventListener('visibilitychange', onVis);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || userInteracted || !inView) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ARTIFACTS_3D.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reducedMotion, userInteracted, inView]);

  const active = SHOWCASE_ARTIFACTS_3D[activeIndex] || SHOWCASE_ARTIFACTS_3D[0];

  const handleSelect = (idx: number) => {
    setUserInteracted(true);
    setActiveIndex(idx);
  };

  const staticFallback = (
    <div className="cinema-panel-amber rounded-2xl overflow-hidden p-4 space-y-3">
      <div className="aspect-video rounded-xl overflow-hidden bg-[#0D0F13]">
        <img src={active.texture} alt={active.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono-tech text-[10px] text-[#E8B86D]">{active.category}</p>
          <p className="font-display font-bold text-lg text-[#F4EFE6]">{active.title}</p>
        </div>
        <button
          type="button"
          onClick={() => onJumpToSection(active.targetSection)}
          className="cursor-pointer px-3 py-1.5 rounded-lg bg-[#E8B86D] text-[#0A0B0D] font-bold text-xs"
        >
          Inspect
        </button>
      </div>
    </div>
  );

  return (
    <div ref={containerRef} className="cinema-panel-amber rounded-2xl overflow-hidden shadow-2xl">
      {/* Top Stage Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#242219] bg-[#131210]">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#E8521A] uppercase tracking-wider">
          <Box className="w-3.5 h-3.5" />
          <span>Interactive 3D Stage // {SHOWCASE_ARTIFACTS_3D.length} Real Artifacts</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#9A9182]">
          <Move3d className="w-3.5 h-3.5 text-[#E8521A]" />
          <span>Drag to Orbit</span>
        </span>
      </div>

      {/* 3D WebGL Viewport */}
      {reducedMotion ? (
        staticFallback
      ) : (
        <WebGLErrorBoundary fallback={staticFallback}>
          <div
            onPointerDown={() => setUserInteracted(true)}
            className="relative h-[340px] sm:h-[400px] lg:h-[430px] w-full cursor-grab active:cursor-grabbing bg-[radial-gradient(circle_at_50%_45%,rgba(232,82,26,0.16),rgba(12,11,9,0.95)_72%)]"
          >
            <Canvas
              dpr={[1, 1.5]}
              frameloop={inView && pageVisible ? 'always' : 'never'}
              camera={{ position: [0, 2.2, 9.4], fov: 40, near: 0.1, far: 50 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <HeroOrbitalScene activeIndex={activeIndex} onSelect={handleSelect} />
            </Canvas>

            {/* Bottom Active Item Readout Overlay */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2">
              <div className="pointer-events-auto rounded-xl bg-[#0C0B09]/90 backdrop-blur-md border border-[rgba(232,82,26,0.36)] px-3.5 py-2.5 max-w-xs">
                <p className="font-mono-tech text-[10px] text-[#E8521A] uppercase tracking-wider">
                  {active.category}
                </p>
                <p className="font-display font-bold text-sm sm:text-base text-[#EDEADF] leading-tight mt-0.5">
                  {active.title}
                </p>
                <p className="text-[11px] text-[#9A9182] mt-0.5 line-clamp-1">{active.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => onJumpToSection(active.targetSection)}
                className="pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#E8521A] text-[#0C0B09] font-bold text-xs hover:bg-[#ff6d38] transition-colors shadow-lg"
              >
                <span>Open Chapter</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </WebGLErrorBoundary>
      )}

      {/* Quick 3D Selector Strip */}
      <div className="px-3 py-2.5 bg-[#131210] border-t border-[#242219] flex flex-wrap gap-1.5">
        {SHOWCASE_ARTIFACTS_3D.map((item, idx) => {
          const activeBtn = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`cursor-pointer px-2.5 py-1.5 rounded-lg font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                activeBtn
                  ? 'bg-[#E8521A] text-[#0C0B09] font-bold'
                  : 'bg-[#18170F] text-[#9A9182] hover:text-[#EDEADF]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
