import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function AbstractTechObject() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t / 4) / 2;
    meshRef.current.rotation.z = t / 5;
    
    // Parallax effect based on mouse
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, state.mouse.x * 1, 0.05);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, state.mouse.y * 1, 0.05);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} castShadow>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshDistortMaterial 
          color="#00ff88" 
          emissive="#00ff88"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.8}
          distort={0.4} 
          speed={2} 
          clearcoat={1}
        />
      </mesh>
      
      {/* Inner glowing core */}
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial 
          color="#00aaff" 
          emissive="#00aaff" 
          emissiveIntensity={2} 
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 opacity-80 mix-blend-screen" style={{ pointerEvents: 'auto' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#00ff88" />
        <directionalLight position={[-10, 10, -10]} intensity={0.5} color="#00aaff" />
        
        <AbstractTechObject />
        
        <Sparkles 
          count={100} 
          scale={10} 
          size={1.5} 
          speed={0.4} 
          color="#00ff88" 
          opacity={0.5} 
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
