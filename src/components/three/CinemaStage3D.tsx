import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function HimalayanRidgeMesh({ scrollProgressRef }: { scrollProgressRef: React.MutableRefObject<number> }) {
  const solidRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(68, 44, 84, 54);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const ridgeA = Math.sin(x * 0.22) * Math.cos(z * 0.17) * 2.45;
      const ridgeB = Math.sin(x * 0.52 + 1.1) * Math.sin(z * 0.39) * 0.85;
      const valley = Math.exp(-(x * x) / 110) * -1.25;
      const y = Math.max(-0.6, ridgeA + ridgeB + valley + 0.7);
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const p = scrollProgressRef.current;
    const yBase = -3.35 - Math.sin(state.clock.elapsedTime * 0.22) * 0.08;
    const zBase = -11 + p * 10;
    if (solidRef.current) {
      solidRef.current.position.set(0, yBase - 0.02, zBase);
      solidRef.current.rotation.y += delta * 0.012;
    }
    if (wireRef.current) {
      wireRef.current.position.set(0, yBase, zBase);
      wireRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <>
      <mesh ref={solidRef} geometry={geometry} position={[0, -3.37, -11]}>
        <meshStandardMaterial color="#051824" roughness={0.8} metalness={0.35} />
      </mesh>
      <mesh ref={wireRef} geometry={geometry} position={[0, -3.35, -11]}>
        <meshStandardMaterial
          color="#64DBE8"
          wireframe
          transparent
          opacity={0.62}
          emissive="#64DBE8"
          emissiveIntensity={0.85}
        />
      </mesh>
    </>
  );
}

function FloatingMonoliths({ scrollProgressRef }: { scrollProgressRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const shardRefs = useRef<Array<THREE.Mesh | null>>([]);

  const shards = useMemo(
    () => [
      { pos: [-5.8, 1.9, -6.5] as [number, number, number], scale: 0.72, speed: 0.42 },
      { pos: [5.4, -0.9, -5.2] as [number, number, number], scale: 0.56, speed: -0.36 },
      { pos: [-4.2, -1.6, -3.8] as [number, number, number], scale: 0.44, speed: 0.51 },
      { pos: [4.6, 2.4, -8.5] as [number, number, number], scale: 0.85, speed: -0.28 },
    ],
    []
  );

  useFrame((state, delta) => {
    const p = scrollProgressRef.current;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.x = -3.4 + Math.sin(p * Math.PI * 1.5) * 6.5;
      groupRef.current.position.y = 1.15 - p * 2.1;
      groupRef.current.position.z = -6.2 + p * 2.4;
      groupRef.current.rotation.y = p * 1.8;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x += delta * 0.14;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
      ring1Ref.current.rotation.x = 0.65 + p * 1.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.26;
      ring2Ref.current.rotation.z = -0.45 + Math.sin(t * 0.3) * 0.12;
    }
    shardRefs.current.forEach((m, i) => {
      if (!m) return;
      const cfg = shards[i];
      m.rotation.x += delta * cfg.speed;
      m.rotation.y += delta * cfg.speed * 0.7;
      m.position.y = cfg.pos[1] + Math.sin(t * 0.7 + i * 1.4) * 0.26;
    });
  });

  return (
    <>
      <group ref={groupRef} position={[-3.4, 1.15, -6.2]}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial
            color="#FF6D04"
            wireframe
            transparent
            opacity={0.78}
            emissive="#FF6D04"
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh ref={ring1Ref} rotation={[0.65, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.025, 16, 110]} />
          <meshStandardMaterial color="#F4F3EE" metalness={0.85} roughness={0.22} emissive="#64DBE8" emissiveIntensity={0.45} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-0.45, 0.5, 0.2]}>
          <torusGeometry args={[3.0, 0.02, 16, 110]} />
          <meshStandardMaterial color="#64DBE8" metalness={0.9} roughness={0.2} emissive="#FF6D04" emissiveIntensity={0.38} />
        </mesh>
      </group>

      {shards.map((s, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            shardRefs.current[idx] = el;
          }}
          position={s.pos}
          scale={s.scale}
        >
          <dodecahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color="#0A2638"
            metalness={0.86}
            roughness={0.22}
            emissive="#64DBE8"
            emissiveIntensity={0.42}
          />
        </mesh>
      ))}
    </>
  );
}

function NightStarDust({ scrollProgressRef }: { scrollProgressRef: React.MutableRefObject<number> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      arr[i * 3] = (s1 - Math.floor(s1) - 0.5) * 44;
      arr[i * 3 + 1] = (s2 - Math.floor(s2) - 0.3) * 24;
      arr[i * 3 + 2] = (s3 - Math.floor(s3) - 0.5) * 38 - 5;
    }
    return arr;
  }, []);

  useFrame((_state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.018;
    pointsRef.current.position.y = scrollProgressRef.current * 3.2;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.085} color="#F4EFE6" transparent opacity={0.72} sizeAttenuation />
    </points>
  );
}

function CameraRig({
  scrollProgressRef,
  pointerRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  useFrame((state) => {
    const p = scrollProgressRef.current;
    const targetX = pointerRef.current.x * 0.75 + Math.sin(p * Math.PI * 2) * 1.1;
    const targetY = 1.25 - p * 1.55 + pointerRef.current.y * 0.4;
    const targetZ = 8.6 - p * 4.5;

    state.camera.position.x += (targetX - state.camera.position.x) * 0.055;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.055;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.055;
    state.camera.lookAt(0, -0.35 - p * 0.7, -5);
  });

  return null;
}

export function CinemaStage3D({ scrollProgressRef }: { scrollProgressRef: React.MutableRefObject<number> }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      mq.removeEventListener('change', onMq);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const staticFallback = (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 75% 55% at 75% 22%, rgba(100, 219, 232, 0.34), transparent 62%), linear-gradient(180deg, #04141E 0%, #071E2C 55%, #04141E 100%)',
      }}
    />
  );

  if (reducedMotion) return staticFallback;

  return (
    <WebGLErrorBoundary fallback={staticFallback}>
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 48% at 72% 20%, rgba(100, 219, 232, 0.26), transparent 65%), radial-gradient(ellipse 40% 35% at 25% 75%, rgba(255, 109, 4, 0.05), transparent 60%)',
          }}
        />
        <Canvas
          dpr={[1, 1.5]}
          frameloop={pageVisible ? 'always' : 'never'}
          camera={{ position: [0, 1.25, 8.6], fov: 46, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <fog attach="fog" args={['#04141E', 9, 36]} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[7, 10, 5]} intensity={1.35} color="#64DBE8" />
          <pointLight position={[-6, 3, -4]} intensity={0.9} color="#FF6D04" />
          <CameraRig scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
          <HimalayanRidgeMesh scrollProgressRef={scrollProgressRef} />
          <FloatingMonoliths scrollProgressRef={scrollProgressRef} />
          <NightStarDust scrollProgressRef={scrollProgressRef} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
