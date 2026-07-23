import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// 3D Liquid Silk Wave Plane Component
function LiquidWaveMesh({ scrollProgress }) {
  const meshRef = useRef();

  // Create plane geometry
  const args = useMemo(() => [12, 12, 64, 64], []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      const positionAttribute = meshRef.current.geometry.attributes.position;
      const vertex = new THREE.Vector3();

      for (let i = 0; i < positionAttribute.count; i++) {
        vertex.fromBufferAttribute(positionAttribute, i);

        // Calculate dynamic fluid wave height based on x, y, time, mouse, and scroll
        const waveX = Math.sin(vertex.x * 0.8 + time * 1.2 + state.mouse.x * 2.0);
        const waveY = Math.cos(vertex.y * 0.8 + time * 1.5 + state.mouse.y * 2.0);
        const waveZ = Math.sin((vertex.x + vertex.y) * 0.5 + time * 0.8);

        const z = (waveX + waveY + waveZ) * 0.45 * (1 + scrollProgress * 0.5);
        positionAttribute.setZ(i, z);
      }

      positionAttribute.needsUpdate = true;
      meshRef.current.geometry.computeVertexNormals();

      // Smooth subtle tilt
      meshRef.current.rotation.x = -Math.PI / 3.5 + state.mouse.y * 0.15;
      meshRef.current.rotation.y = state.mouse.x * 0.15;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -1, -2]}>
      <planeGeometry args={args} />
      <meshStandardMaterial
        color="#131722"
        roughness={0.2}
        metalness={0.8}
        wireframe={true}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

// Background Floating Ambient Golden Particles
function GoldParticles() {
  const pointsRef = useRef();

  const count = 300;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#E5B869"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function EvolutionScene({ scrollProgress = 0 }) {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} color="#F5D38B" />
        <pointLight position={[-10, -10, -5]} intensity={1.8} color="#6366F1" />

        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
          <LiquidWaveMesh scrollProgress={scrollProgress} />
        </Float>

        <GoldParticles />
      </Canvas>
    </div>
  );
}
