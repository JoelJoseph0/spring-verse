import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Animated Spring Boot Logo Cube
function SpringCube() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      
      // Floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.3;
      
      // Scale on hover
      const targetScale = hovered ? 1.3 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial
        color={hovered ? "#10b981" : "#6366f1"}
        metalness={0.8}
        roughness={0.2}
        emissive={hovered ? "#10b981" : "#4f46e5"}
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

// Orbiting Particles representing learning concepts
function OrbitingParticles() {
  const groupRef = useRef();
  const particlesCount = 50;
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: particlesCount }).map((_, i) => {
        const angle = (i / particlesCount) * Math.PI * 2;
        const radius = 4 + Math.random() * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (Math.random() - 0.5) * 3;

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#6366f1" : "#ec4899"}
              emissive={i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#6366f1" : "#ec4899"}
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Animated Sphere with distortion
function AnimatedSphere({ position, color }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere
        args={[0.8, 64, 64]}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={hovered ? 0.6 : 0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Code-like rings rotating
function CodeRings() {
  const ringRef = useRef();

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={ringRef}>
      {[2.5, 3, 3.5].map((radius, idx) => (
        <mesh key={idx} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#6366f1"
            transparent
            opacity={0.3}
            emissive="#6366f1"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

// Interactive Java Icon
function JavaIcon() {
  const meshRef = useRef();
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      if (clicked) {
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 5) * 0.3;
      }
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        position={[-3, 1, 0]}
        onClick={() => setClicked(!clicked)}
      >
        <octahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#f59e0b"
          metalness={0.9}
          roughness={0.1}
          emissive="#f59e0b"
          emissiveIntensity={clicked ? 1 : 0.3}
        />
      </mesh>
    </Float>
  );
}

// Main 3D Scene Component
export default function Scene3D() {
  return (
    <div style={{ width: '100%', height: '600px', borderRadius: '20px', overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 2, 8], fov: 60 }}
        shadows
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#6366f1" />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#10b981" />

        {/* 3D Objects */}
        <SpringCube />
        <OrbitingParticles />
        <CodeRings />
        <JavaIcon />
        
        {/* Animated Spheres */}
        <AnimatedSphere position={[3, 1, -1]} color="#10b981" />
        <AnimatedSphere position={[3, -1, 1]} color="#ec4899" />
        <AnimatedSphere position={[-3, -1, -1]} color="#6366f1" />

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={5}
          maxDistance={15}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
