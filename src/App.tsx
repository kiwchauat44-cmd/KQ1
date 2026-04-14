/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuantumWorld } from './components/QuantumWorld';
import { Interface } from './components/UI/Interface';
import { InspectorCard } from './components/UI/InspectorCard';
import { EnergyType, ActiveOrb } from './types';
import { ENERGY_LIBRARY } from './constants';

export default function App() {
  const [activeOrbs, setActiveOrbs] = useState<ActiveOrb[]>([]);
  const [selectedEnergy, setSelectedEnergy] = useState<EnergyType | null>(null);
  const [worldScale, setWorldScale] = useState(1);
  const [worldRotation, setWorldRotation] = useState<[number, number, number]>([0, 0, 0]);

  const handleAddOrb = useCallback((type: EnergyType) => {
    const newOrb: ActiveOrb = {
      instanceId: Math.random().toString(36).substring(7),
      typeId: type.id,
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      ],
      velocity: [0, 0, 0],
      scale: 1,
      lastPulseTime: Date.now(),
      rotation: [0, 0, 0]
    };
    setActiveOrbs(prev => [...prev, newOrb]);
  }, []);

  const handleOrbClick = useCallback((orb: ActiveOrb) => {
    const type = ENERGY_LIBRARY.find(t => t.id === orb.typeId);
    if (type) {
      setSelectedEnergy(type);
    }
  }, []);

  const handleOrbDoubleTap = useCallback((orb: ActiveOrb) => {
    // Pulse effect
    setActiveOrbs(prev => prev.map(o => 
      o.instanceId === orb.instanceId ? { ...o, scale: 2, lastPulseTime: Date.now() } : o
    ));
    setTimeout(() => {
      setActiveOrbs(prev => prev.map(o => 
        o.instanceId === orb.instanceId ? { ...o, scale: 1 } : o
      ));
    }, 300);
  }, []);

  const handleOrbLongPress = useCallback((orb: ActiveOrb) => {
    const type = ENERGY_LIBRARY.find(t => t.id === orb.typeId);
    if (type) {
      setSelectedEnergy(type);
    }
  }, []);

  const handleOrbDrag = useCallback((orb: ActiveOrb, delta: [number, number, number]) => {
    setActiveOrbs(prev => prev.map(o => 
      o.instanceId === orb.instanceId ? { 
        ...o, 
        position: [o.position[0] + delta[0], o.position[1] + delta[1], o.position[2] + delta[2]] 
      } : o
    ));
  }, []);

  const handleOrbSwipe = useCallback((orb: ActiveOrb, velocity: [number, number, number]) => {
    // Apply velocity to orb
    setActiveOrbs(prev => prev.map(o => 
      o.instanceId === orb.instanceId ? { ...o, velocity } : o
    ));
  }, []);

  const handleWorldPinch = useCallback((factor: number) => {
    setWorldScale(1 + factor / 100);
  }, []);

  const handleWorldRotate = useCallback((rotation: [number, number, number]) => {
    setWorldRotation(rotation);
  }, []);

  const handleReset = useCallback(() => {
    setActiveOrbs([]);
    setSelectedEnergy(null);
    setWorldScale(1);
    setWorldRotation([0, 0, 0]);
  }, []);

  const handleFusion = useCallback(() => {
    if (activeOrbs.length < 2) return;
    setActiveOrbs(prev => prev.map(orb => ({ ...orb, scale: 1.5 })));
    setTimeout(() => {
      setActiveOrbs(prev => prev.map(orb => ({ ...orb, scale: 1 })));
    }, 500);
  }, [activeOrbs]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-bg-dark grid grid-cols-1 md:grid-cols-[240px_1fr_300px] grid-rows-[60px_1fr_80px] gap-4 p-2 md:p-5">
      {/* 3D World (Main Stage) */}
      <div className="col-start-1 md:col-start-2 col-end-2 md:col-end-3 row-start-2 row-end-3 relative">
        <QuantumWorld 
          activeOrbs={activeOrbs} 
          onOrbClick={handleOrbClick} 
          onOrbDoubleTap={handleOrbDoubleTap}
          onOrbLongPress={handleOrbLongPress}
          onOrbDrag={handleOrbDrag}
          onOrbSwipe={handleOrbSwipe}
          onWorldPinch={handleWorldPinch}
          onWorldRotate={handleWorldRotate}
        />
        <div className="absolute bottom-5 left-0 right-0 text-center pointer-events-none">
          <div className="text-[0.7rem] text-text-dim uppercase tracking-wider">Scanning Quantum Field...</div>
          <div className="text-[0.6rem] text-neon-blue tracking-[2px]">LATENCY: 12ms | VIBRATION: 432Hz</div>
        </div>
      </div>

      {/* UI Overlay (Header & Library & Footer) */}
      <Interface 
        onAddOrb={handleAddOrb} 
        onReset={handleReset}
        onFusion={handleFusion}
      />

      {/* Inspector Card (Right Panel) */}
      <div className="hidden md:block col-start-3 row-start-2 row-end-3">
        <InspectorCard 
          energy={selectedEnergy} 
          onClose={() => setSelectedEnergy(null)} 
        />
      </div>

      {/* Mobile Inspector (Overlay) */}
      <div className="md:hidden">
        <AnimatePresence>
          {selectedEnergy && (
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed inset-x-0 bottom-0 z-[60] h-[70vh] pointer-events-auto"
            >
              <InspectorCard 
                energy={selectedEnergy} 
                onClose={() => setSelectedEnergy(null)} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background Noise/Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </div>
  );
}

