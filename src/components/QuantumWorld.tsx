import { useRef, useState, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera, Float, Sphere, MeshDistortMaterial, Environment } from '@react-three/drei';
import { useGesture } from '@use-gesture/react';
import * as THREE from 'three';
import { EnergyOrb } from './EnergyOrb';
import { EnergyType, ActiveOrb } from '../types';
import { ENERGY_LIBRARY } from '../constants';

interface QuantumWorldProps {
  activeOrbs: ActiveOrb[];
  onOrbClick: (orb: ActiveOrb) => void;
  onOrbDoubleTap: (orb: ActiveOrb) => void;
  onOrbLongPress: (orb: ActiveOrb) => void;
  onOrbDrag: (orb: ActiveOrb, delta: [number, number, number]) => void;
  onOrbSwipe: (orb: ActiveOrb, velocity: [number, number, number]) => void;
  onWorldPinch: (factor: number) => void;
  onWorldRotate: (rotation: [number, number, number]) => void;
}

function CentralWorld() {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.1;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.05;
      outerRef.current.rotation.z = Math.sin(t * 0.2) * 0.1;
    }
  });

  return (
    <group>
      {/* Core World */}
      <Sphere ref={meshRef} args={[2, 64, 64]}>
        <MeshDistortMaterial
          color="#1a0033"
          emissive="#330066"
          emissiveIntensity={0.5}
          distort={0.3}
          speed={1}
          roughness={0}
          metalness={1}
        />
      </Sphere>

      {/* Energy Layers */}
      <Sphere ref={outerRef} args={[2.5, 64, 64]}>
        <meshStandardMaterial
          color="#00ffff"
          transparent
          opacity={0.05}
          wireframe
        />
      </Sphere>

      {/* Atmospheric Glow */}
      <Sphere args={[3, 32, 32]}>
        <meshBasicMaterial
          color="#6600ff"
          transparent
          opacity={0.02}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}

function InteractionLayer({ activeOrbs, onOrbClick, onOrbDoubleTap, onOrbLongPress, onOrbDrag, onOrbSwipe, onWorldPinch, onWorldRotate }: QuantumWorldProps) {
  const { size, viewport, camera } = useThree();
  const controlsRef = useRef<any>(null);
  const orbsRef = useRef<ActiveOrb[]>(activeOrbs);

  // Sync orbsRef with activeOrbs prop
  useMemo(() => {
    orbsRef.current = activeOrbs;
  }, [activeOrbs]);

  useFrame((state, delta) => {
    // Simple physics simulation
    orbsRef.current.forEach((orb, i) => {
      // Apply velocity
      orb.position[0] += orb.velocity[0] * delta;
      orb.position[1] += orb.velocity[1] * delta;
      orb.position[2] += orb.velocity[2] * delta;

      // Friction
      orb.velocity[0] *= 0.98;
      orb.velocity[1] *= 0.98;
      orb.velocity[2] *= 0.98;

      // Boundary check (keep orbs within a sphere)
      const dist = Math.sqrt(orb.position[0]**2 + orb.position[1]**2 + orb.position[2]**2);
      if (dist > 8) {
        const factor = 8 / dist;
        orb.position[0] *= factor;
        orb.position[1] *= factor;
        orb.position[2] *= factor;
        orb.velocity[0] *= -0.5;
        orb.velocity[1] *= -0.5;
        orb.velocity[2] *= -0.5;
      }

      // Collision check with other orbs
      for (let j = i + 1; j < orbsRef.current.length; j++) {
        const other = orbsRef.current[j];
        const dx = orb.position[0] - other.position[0];
        const dy = orb.position[1] - other.position[1];
        const dz = orb.position[2] - other.position[2];
        const d = Math.sqrt(dx*dx + dy*dy + dz*dz);
        const minD = (orb.scale + other.scale) * 0.6;

        if (d < minD) {
          // Collision response
          const nx = dx / d;
          const ny = dy / d;
          const nz = dz / d;
          const p = 2 * (orb.velocity[0] * nx + orb.velocity[1] * ny + orb.velocity[2] * nz - 
                        (other.velocity[0] * nx + other.velocity[1] * ny + other.velocity[2] * nz)) / 2;
          
          orb.velocity[0] -= p * nx;
          orb.velocity[1] -= p * ny;
          orb.velocity[2] -= p * nz;
          other.velocity[0] += p * nx;
          other.velocity[1] += p * ny;
          other.velocity[2] += p * nz;

          // Push apart
          const push = (minD - d) / 2;
          orb.position[0] += nx * push;
          orb.position[1] += ny * push;
          orb.position[2] += nz * push;
          other.position[0] -= nx * push;
          other.position[1] -= ny * push;
          other.position[2] -= nz * push;
        }
      }
    });
  });

  const bind = useGesture(
    {
      onDrag: ({ args: [orb], delta: [dx, dy], velocity: [vx, vy], direction: [xDir, yDir], down }) => {
        if (orb) {
          const factor = viewport.width / size.width;
          onOrbDrag(orb, [dx * factor, -dy * factor, 0]);
          if (!down && (Math.abs(vx) > 0.5 || Math.abs(vy) > 0.5)) {
            onOrbSwipe(orb, [vx * xDir * 10, -vy * yDir * 10, 0]);
          }
        }
      },
      onPinch: ({ offset: [d, a] }) => {
        onWorldPinch(d);
        onWorldRotate([0, a, 0]);
      },
    },
    {
      drag: { filterTaps: true, threshold: 10 },
    }
  );

  return (
    <>
      <OrbitControls 
        ref={controlsRef}
        enablePan={false} 
        minDistance={5} 
        maxDistance={20}
        autoRotate={false}
      />
      
      <CentralWorld />

      {activeOrbs.map((orb) => {
        const type = ENERGY_LIBRARY.find(t => t.id === orb.typeId);
        if (!type) return null;
        return (
          <EnergyOrb 
            key={orb.instanceId}
            type={type}
            position={orb.position}
            scale={orb.scale}
            {...(bind(orb) as any)}
            onClick={() => onOrbClick(orb)}
            onDoubleClick={() => onOrbDoubleTap(orb)}
            onContextMenu={(e: any) => {
              e.nativeEvent.preventDefault();
              onOrbLongPress(orb);
            }}
          />
        );
      })}
    </>
  );
}

export function QuantumWorld(props: QuantumWorldProps) {
  return (
    <div className="w-full h-full bg-black touch-none">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <InteractionLayer {...props} />

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
