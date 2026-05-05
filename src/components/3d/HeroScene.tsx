import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

function Particles({ count = 200 }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [(Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10],
        scale: Math.random() * 0.03 + 0.01,
        speed: Math.random() * 0.3 + 0.1,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const time = state.clock.elapsedTime;
    particles.forEach((particle, i) => {
      dummy.position.set(
        particle.position[0] + Math.sin(time * particle.speed + particle.offset) * 0.5,
        particle.position[1] + Math.cos(time * particle.speed * 0.7 + particle.offset) * 0.3,
        particle.position[2]
      );
      dummy.scale.setScalar(particle.scale * (1 + Math.sin(time * 2 + particle.offset) * 0.2));
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#5B2DFF" transparent opacity={0.6} emissive="#5B2DFF" emissiveIntensity={0.5} />
    </instancedMesh>
  );
}

function FloatingShape({ position, color, speed, scale, shape }: { position: [number, number, number]; color: string; speed: number; scale: number; shape: 'torus' | 'icosahedron' | 'sphere' }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * speed * 0.3;
    meshRef.current.rotation.y = t * speed * 0.5;
    meshRef.current.position.y = position[1] + Math.sin(t * speed) * 0.4;
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {shape === 'torus' && <torusKnotGeometry args={[1, 0.3, 128, 16]} />}
        {shape === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
        {shape === 'sphere' && <sphereGeometry args={[1, 32, 32]} />}
        <MeshDistortMaterial color={color} distort={0.3} speed={speed} roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#FF2DA8" />
      <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#5B2DFF" />
      <pointLight position={[0, 0, 5]} intensity={2} color="#FFB800" />
      <Environment preset="city" />
      <Particles count={150} />
      <FloatingShape position={[4, 1, -3]} color="#5B2DFF" speed={1.5} scale={0.6} shape="torus" />
      <FloatingShape position={[-4, -1, -2]} color="#FF2DA8" speed={1.2} scale={0.4} shape="icosahedron" />
      <FloatingShape position={[2, -2, -4]} color="#FFB800" speed={0.8} scale={0.5} shape="sphere" />
      <FloatingShape position={[-3, 2, -5]} color="#5B2DFF" speed={1.0} scale={0.3} shape="icosahedron" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
