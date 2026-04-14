import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Float, Points, PointMaterial, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { EnergyType } from '../types';

interface EnergyOrbProps {
  type: EnergyType;
  position: [number, number, number];
  scale?: number;
  onClick?: () => void;
  onDoubleClick?: () => void;
  onContextMenu?: (e: any) => void;
  [key: string]: any; // For gesture props
}

export function EnergyOrb({ type, position, scale = 1, onClick, onDoubleClick, onContextMenu, ...props }: EnergyOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const auraRef = useRef<THREE.Mesh>(null);

  // Generate random particles for the aura
  const particles = useMemo(() => {
    const count = type.visuals.particleCount;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [type.visuals.particleCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      // Motion styles
      if (type.visuals.motionStyle === 'vibrate') {
        meshRef.current.position.x = position[0] + Math.sin(t * 10 * type.visuals.pulseSpeed) * 0.02;
        meshRef.current.position.y = position[1] + Math.cos(t * 11 * type.visuals.pulseSpeed) * 0.02;
      } else if (type.visuals.motionStyle === 'pulse') {
        const s = scale * (1 + Math.sin(t * 2 * type.visuals.pulseSpeed) * 0.1);
        meshRef.current.scale.set(s, s, s);
      } else if (type.visuals.motionStyle === 'chaotic') {
        meshRef.current.position.x = position[0] + Math.sin(t * 2) * 0.1;
        meshRef.current.position.y = position[1] + Math.cos(t * 3) * 0.1;
        meshRef.current.position.z = position[2] + Math.sin(t * 4) * 0.1;
      } else {
        meshRef.current.position.set(...position);
      }
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.01 * type.visuals.pulseSpeed;
      pointsRef.current.rotation.z += 0.005;
    }

    if (auraRef.current) {
      auraRef.current.rotation.y -= 0.005;
      const auraScale = 1.2 + Math.sin(t * type.visuals.pulseSpeed) * 0.05;
      auraRef.current.scale.set(auraScale, auraScale, auraScale);
    }
  });

  const renderForm = () => {
    switch (type.visuals.form) {
      case 'Crystal':
        return <octahedronGeometry args={[0.6, 0]} />;
      case 'Wave':
        return <torusKnotGeometry args={[0.4, 0.1, 64, 16]} />;
      case 'Particle':
        return <icosahedronGeometry args={[0.5, 2]} />;
      case 'Fluid':
        return <sphereGeometry args={[0.6, 32, 32]} />;
      default:
        return <sphereGeometry args={[0.6, 32, 32]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        {/* Core */}
        <mesh 
          ref={meshRef} 
          onClick={onClick}
          onDoubleClick={onDoubleClick}
          onContextMenu={onContextMenu}
          {...props}
        >
          {renderForm()}
          <MeshDistortMaterial
            color={type.color}
            emissive={type.color}
            emissiveIntensity={type.visuals.coreGlow}
            distort={type.properties.volatility * 0.4}
            speed={type.visuals.pulseSpeed}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Aura Glow */}
        <Sphere ref={auraRef} args={[0.8, 32, 32]}>
          <meshBasicMaterial 
            color={type.secondaryColor} 
            transparent 
            opacity={0.1 * type.visuals.auraIntensity} 
            side={THREE.BackSide}
          />
        </Sphere>

        {/* Orbit Particles */}
        <Points ref={pointsRef} positions={particles}>
          <PointMaterial
            transparent
            color={type.secondaryColor}
            size={0.05}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Points>

        {/* Energy Field Lines */}
        {(type.properties.charge !== 0 || type.visuals.form === 'Field') && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.9, 0.01, 16, 100]} />
            <meshBasicMaterial color={type.secondaryColor} transparent opacity={0.3} />
          </mesh>
        )}
      </group>
    </Float>
  );
}
