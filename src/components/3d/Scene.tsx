'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function AbstractShape() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const icosaRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15;
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
    }
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.3;
      outerRef.current.rotation.z = t * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.5;
      innerRef.current.rotation.y = t * 0.4;
    }
    if (icosaRef.current) {
      icosaRef.current.rotation.x = t * 0.2;
      icosaRef.current.rotation.z = -t * 0.3;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.6;
      ring1Ref.current.rotation.z = t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.5;
      ring2Ref.current.rotation.x = -t * 0.3;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.4;
      ring3Ref.current.rotation.y = t * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#A855F7" wireframe transparent opacity={0.25} />
      </mesh>
      <mesh ref={icosaRef}>
        <icosahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial color="#A855F7" emissive="#7C3AED" emissiveIntensity={0.4} metalness={0.9} roughness={0.1} transparent opacity={0.85} />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial color="#00F5FF" emissive="#00F5FF" emissiveIntensity={1.2} metalness={1} roughness={0} transparent opacity={0.9} />
      </mesh>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.7, 0.018, 8, 100]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.012, 8, 100]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[1.9, 0.008, 8, 100]} />
        <meshBasicMaterial color="#00F5FF" transparent opacity={0.25} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.1, 16, 16]} />
        <meshBasicMaterial color="#A855F7" wireframe transparent opacity={0.04} />
      </mesh>
    </group>
  );
}

function FloatingDots() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 80;
  const dummy = new THREE.Object3D();
  const data = useRef(
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 8,
      y: (Math.random() - 0.5) * 8,
      z: (Math.random() - 0.5) * 4,
      speed: 0.15 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
      size: 0.015 + Math.random() * 0.025,
    }))
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    data.current.forEach((p, i) => {
      dummy.position.set(
        p.x + Math.sin(t * p.speed + p.offset) * 0.4,
        p.y + Math.cos(t * p.speed * 0.8 + p.offset) * 0.4,
        p.z
      );
      dummy.scale.setScalar(p.size + Math.sin(t + p.offset) * 0.008);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#A855F7" transparent opacity={0.55} />
    </instancedMesh>
  );
}

export default function Scene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const opacity = Math.max(0, 1 - scrollProgress * 2);
  return (
    <div style={{ opacity, transition: 'opacity 0.1s', width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[3, 3, 3]} intensity={2} color="#A855F7" />
        <pointLight position={[-3, -2, 2]} intensity={1} color="#7C3AED" />
        <pointLight position={[0, 0, 4]} intensity={0.8} color="#00F5FF" />
        <AbstractShape />
        <FloatingDots />
      </Canvas>
    </div>
  );
}