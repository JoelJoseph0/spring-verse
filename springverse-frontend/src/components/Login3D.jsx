import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Box } from '@react-three/drei';
import * as THREE from 'three';

// Floating code symbols
function FloatingSymbol({ position, symbol, color, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <Text
        position={position}
        fontSize={0.5}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/monospace.woff"
      >
        {symbol}
      </Text>
    </Float>
  );
}

// Animated cube with Spring Boot colors
function SpringBootCube({ position }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial
          color="#6366f1"
          metalness={0.8}
          roughness={0.2}
          emissive="#4f46e5"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Particle field
function ParticleField() {
  const pointsRef = useRef();
  const particlesCount = 100;
  
  const positions = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Main Login 3D Scene
export default function Login3D() {
  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      pointerEvents: 'none' 
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#6366f1" />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#10b981" />

        {/* 3D Elements */}
        <ParticleField />
        
        {/* Code Symbols */}
        <FloatingSymbol position={[-2, 2, 0]} symbol="{ }" color="#10b981" speed={1.5} />
        <FloatingSymbol position={[2, 1.5, -1]} symbol="< />" color="#6366f1" speed={1.2} />
        <FloatingSymbol position={[-1.5, -1, 1]} symbol="@" color="#ec4899" speed={1.8} />
        <FloatingSymbol position={[1.5, -1.5, 0.5]} symbol="()" color="#f59e0b" speed={1.3} />
        
        {/* Spring Boot Cubes */}
        <SpringBootCube position={[-2.5, 0, -2]} />
        <SpringBootCube position={[2.5, -1, -1.5]} />
        
        {/* Rings */}
        <Float speed={1} rotationIntensity={0.2} floatIntensity={1}>
          <mesh rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[1.5, 0.05, 16, 100]} />
            <meshStandardMaterial
              color="#6366f1"
              transparent
              opacity={0.3}
              emissive="#6366f1"
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
}
