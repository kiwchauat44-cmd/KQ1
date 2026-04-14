export type EnergyCategory = 'Atomic' | 'Quantum' | 'Matter' | 'Energy' | 'Cosmic';

export interface EnergyProperties {
  heat: number;
  charge: number;
  mass: number;
  density: number;
  stability: number;
  volatility: number;
  radiation: number;
  resonance: number;
  fluidity: number;
  magneticAffinity: number;
  absorption: number;
  expansion: number;
  collapseTendency: number;
}

export type VisualizationMode = 
  | 'Orb' 
  | 'Wave' 
  | 'Field' 
  | 'Particle' 
  | 'Core' 
  | 'Crystal' 
  | 'Fluid' 
  | 'Storm' 
  | 'Atomic Orbit' 
  | 'Chain Reaction' 
  | 'Fusion' 
  | '3D Energy World';

export interface EnergyType {
  id: string;
  name: string;
  englishName: string;
  category: EnergyCategory;
  description: string;
  color: string;
  secondaryColor: string;
  properties: EnergyProperties;
  visuals: {
    coreGlow: number;
    auraIntensity: number;
    particleCount: number;
    pulseSpeed: number;
    motionStyle: 'orbit' | 'vibrate' | 'linear' | 'chaotic' | 'pulse';
    form: VisualizationMode;
  };
}

export interface ActiveOrb {
  instanceId: string;
  typeId: string;
  position: [number, number, number];
  velocity: [number, number, number];
  scale: number;
  lastPulseTime: number;
  rotation: [number, number, number];
}
