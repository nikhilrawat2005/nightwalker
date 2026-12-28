import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, useTexture } from '@react-three/drei';
import { ChevronLeft, ChevronRight, Eye, Move3d } from 'lucide-react';
import * as THREE from 'three';
import { FEATURED_PHOTOS, type PhotoCapture } from '../../data/portfolio';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function CurvedPhotoPlane({
  photo,
  index,
  total,
  activeIndex,
  onSelect,
  onInspect,
}: {
  photo: PhotoCapture;
  index: number;
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  onInspect: (photo: PhotoCapture) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const texture = useTexture(photo.src);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  const dims = useMemo(() => {
    const img = texture.image as { width?: number; height?: number } | undefined;
    const ratio = img?.width && img?.height ? img.width / img.height : 1.33;
    const clamped = Math.max(0.75, Math.min(1.65, ratio));
    const h = clamped < 1 ? 1.65 : 1.38;
    return { w: h * clamped, h };
  }, [texture]);

  const angle = (index / total) * Math.PI * 2;
  const radius = 4.25;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  const isSelected = index === activeIndex;

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
    const targetScale = isSelected ? 1.26 : 0.86;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 6));
  });

  return (
    <group
      ref={meshRef}
      position={[x, 0, z]}
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (isSelected) {
          onInspect(photo);
        } else {
          onSelect(index);
        }
      }}
    >
      <Float speed={isSelected ? 1.8 : 0.8} floatIntensity={isSelected ? 0.22 : 0.08} rotationIntensity={0}>
        {/* Brass & Obsidian Museum Frame */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[dims.w + 0.18, dims.h + 0.18, 0.07]} />
          <meshStandardMaterial
            color={isSelected ? '#E8521A' : '#242219'}
            metalness={0.85}
            roughness={0.25}
            emissive={isSelected ? '#E8521A' : '#000000'}
            emissiveIntensity={isSelected ? 0.38 : 0}
          />
        </mesh>

        {/* Photograph Texture */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[dims.w, dims.h]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </Float>
    </group>
  );
}

function PhotoGalleryStageScene({
  activeIndex,
  onSelect,
  onInspect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  onInspect: (photo: PhotoCapture) => void;
}) {
  const ringRef = useRef<THREE.Group>(null);
  const total = FEATURED_PHOTOS.length;

  useFrame((_state, delta) => {
    if (!ringRef.current) return;
    const targetRot = -((activeIndex / total) * Math.PI * 2);
    const current = ringRef.current.rotation.y;
    let diff = ((targetRot - current + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    ringRef.current.rotation.y += diff * Math.min(1, delta * 5.2);
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} color="#EDEADF" />
      <pointLight position={[0, 1.8, 5.2]} intensity={1.6} color="#E8521A" />

      <mesh position={[0, -1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.25, 0.022, 16, 108]} />
        <meshStandardMaterial color="#E8521A" emissive="#E8521A" emissiveIntensity={0.62} />
      </mesh>

      <group ref={ringRef} position={[0, 0.15, 0]}>
        <Suspense fallback={null}>
          {FEATURED_PHOTOS.map((photo, idx) => (
            <CurvedPhotoPlane
              key={photo.id}
              photo={photo}
              index={idx}
              total={total}
              activeIndex={activeIndex}
              onSelect={onSelect}
              onInspect={onInspect}
            />
          ))}
        </Suspense>
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 2.4}
        maxPolarAngle={Math.PI / 1.82}
      />
    </>
  );
}

export function PhotoCarousel3D({ onInspectPhoto }: { onInspectPhoto: (photo: PhotoCapture) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);

    const el = wrapRef.current;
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

  const current = FEATURED_PHOTOS[activeIndex] || FEATURED_PHOTOS[0];
  const stepPrev = () =>
    setActiveIndex((prev) => (prev - 1 + FEATURED_PHOTOS.length) % FEATURED_PHOTOS.length);
  const stepNext = () => setActiveIndex((prev) => (prev + 1) % FEATURED_PHOTOS.length);

  if (reducedMotion) return null;

  return (
    <div ref={wrapRef} className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
      <div className="cinema-panel-accent rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#131210] border-b border-[#242219]">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#E8521A] uppercase tracking-wider">
            <Move3d className="w-3.5 h-3.5" />
            <span>3D Spatial Exhibition // Click Frame to Focus or Inspect</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous 3D photograph"
              className="cursor-pointer p-2.5 rounded-lg border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={stepNext}
              aria-label="Next 3D photograph"
              className="cursor-pointer p-2.5 rounded-lg border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <WebGLErrorBoundary fallback={<div className="p-6 text-xs text-[#9A9182]">3D Exhibition unavailable; use gallery strip below.</div>}>
          <div className="relative h-[320px] sm:h-[380px] w-full cursor-grab active:cursor-grabbing bg-[radial-gradient(circle_at_50%_40%,rgba(232,82,26,0.14),rgba(12,11,9,0.96)_72%)]">
            <Canvas
              dpr={[1, 1.5]}
              frameloop={inView && pageVisible ? 'always' : 'never'}
              camera={{ position: [0, 1.4, 9.6], fov: 42, near: 0.1, far: 50 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <PhotoGalleryStageScene
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
                onInspect={onInspectPhoto}
              />
            </Canvas>

            <div className="pointer-events-none absolute inset-x-4 bottom-3 flex flex-wrap items-end justify-between gap-3">
              <div className="pointer-events-auto rounded-xl bg-[#0C0B09]/90 backdrop-blur-md border border-[#242219] px-3.5 py-2 max-w-md">
                <p className="font-mono-tech text-[10px] text-[#E8521A]">
                  {current.place} {current.date ? `· ${current.date}` : ''}
                </p>
                <p className="font-display font-bold text-sm sm:text-base text-[#EDEADF]">
                  {current.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onInspectPhoto(current)}
                className="pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#E8521A] text-[#0C0B09] font-bold text-xs hover:bg-[#ff6d38] transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Inspect Full Frame</span>
              </button>
            </div>
          </div>
        </WebGLErrorBoundary>
      </div>
    </div>
  );
}
