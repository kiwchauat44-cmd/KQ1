import { EnergyType } from './types';

export const ENERGY_LIBRARY: EnergyType[] = [
  // Atomic Matter
  {
    id: 'proton',
    name: 'โปรตอน',
    englishName: 'Proton',
    category: 'Atomic',
    description: 'อนุภาคที่มีประจุบวก อยู่ในนิวเคลียสของอะตอม',
    color: '#ff4d00',
    secondaryColor: '#ffcc00',
    properties: {
      heat: 0.4, charge: 1.0, mass: 0.8, density: 0.9, stability: 0.9,
      volatility: 0.1, radiation: 0.2, resonance: 0.5, fluidity: 0.2,
      magneticAffinity: 0.7, absorption: 0.3, expansion: 0.1, collapseTendency: 0.1
    },
    visuals: { coreGlow: 1.5, auraIntensity: 0.8, particleCount: 20, pulseSpeed: 1, motionStyle: 'vibrate', form: 'Orb' }
  },
  {
    id: 'neutron',
    name: 'นิวตรอน',
    englishName: 'Neutron',
    category: 'Atomic',
    description: 'อนุภาคที่เป็นกลางทางไฟฟ้า อยู่ในนิวเคลียส มีมวลใกล้เคียงโปรตอน',
    color: '#44aaff',
    secondaryColor: '#88ccff',
    properties: {
      heat: 0.1, charge: 0.0, mass: 0.82, density: 0.9, stability: 0.95,
      volatility: 0.05, radiation: 0.1, resonance: 0.4, fluidity: 0.1,
      magneticAffinity: 0.2, absorption: 0.2, expansion: 0.05, collapseTendency: 0.1
    },
    visuals: { coreGlow: 1.0, auraIntensity: 0.5, particleCount: 15, pulseSpeed: 0.5, motionStyle: 'vibrate', form: 'Orb' }
  },
  {
    id: 'electron',
    name: 'อิเล็กตรอน',
    englishName: 'Electron',
    category: 'Atomic',
    description: 'อนุภาคที่มีประจุลบ เคลื่อนที่รอบนิวเคลียสด้วยความเร็วสูง',
    color: '#00ccff',
    secondaryColor: '#00ffff',
    properties: {
      heat: 0.2, charge: -1.0, mass: 0.1, density: 0.1, stability: 0.6,
      volatility: 0.8, radiation: 0.4, resonance: 0.9, fluidity: 0.9,
      magneticAffinity: 1.0, absorption: 0.1, expansion: 0.4, collapseTendency: 0.0
    },
    visuals: { coreGlow: 2.0, auraIntensity: 1.2, particleCount: 50, pulseSpeed: 3, motionStyle: 'orbit', form: 'Atomic Orbit' }
  },
  {
    id: 'photon',
    name: 'โฟตอน',
    englishName: 'Photon',
    category: 'Atomic',
    description: 'อนุภาคของแสงที่เป็นพาหะของแรงแม่เหล็กไฟฟ้า',
    color: '#ffffcc',
    secondaryColor: '#ffffff',
    properties: {
      heat: 0.5, charge: 0.0, mass: 0.0, density: 0.0, stability: 1.0,
      volatility: 0.2, radiation: 0.8, resonance: 1.0, fluidity: 1.0,
      magneticAffinity: 0.0, absorption: 0.0, expansion: 0.8, collapseTendency: 0.0
    },
    visuals: { coreGlow: 3.0, auraIntensity: 2.0, particleCount: 100, pulseSpeed: 5, motionStyle: 'linear', form: 'Wave' }
  },
  // Quantum Matter
  {
    id: 'quark',
    name: 'ควาร์ก',
    englishName: 'Quark',
    category: 'Quantum',
    description: 'อนุภาคพื้นฐานที่เป็นส่วนประกอบของโปรตอนและนิวตรอน',
    color: '#ff00ff',
    secondaryColor: '#ff66ff',
    properties: {
      heat: 0.8, charge: 0.6, mass: 0.3, density: 0.7, stability: 0.2,
      volatility: 0.9, radiation: 0.6, resonance: 0.8, fluidity: 0.5,
      magneticAffinity: 0.4, absorption: 0.6, expansion: 0.2, collapseTendency: 0.4
    },
    visuals: { coreGlow: 1.8, auraIntensity: 1.0, particleCount: 30, pulseSpeed: 2, motionStyle: 'chaotic', form: 'Particle' }
  },
  // Matter Types
  {
    id: 'plasma',
    name: 'พลาสมา',
    englishName: 'Plasma',
    category: 'Matter',
    description: 'ก๊าซที่มีประจุไฟฟ้าและมีความร้อนสูงมาก',
    color: '#cc00ff',
    secondaryColor: '#00ffff',
    properties: {
      heat: 1.0, charge: 0.8, mass: 0.2, density: 0.1, stability: 0.3,
      volatility: 0.9, radiation: 0.9, resonance: 0.7, fluidity: 0.8,
      magneticAffinity: 0.9, absorption: 0.4, expansion: 0.7, collapseTendency: 0.1
    },
    visuals: { coreGlow: 2.5, auraIntensity: 1.8, particleCount: 80, pulseSpeed: 4, motionStyle: 'chaotic', form: 'Fluid' }
  },
  {
    id: 'dark-matter',
    name: 'สสารมืด',
    englishName: 'Dark Matter',
    category: 'Matter',
    description: 'สสารที่มองไม่เห็นแต่มีแรงโน้มถ่วงมหาศาล',
    color: '#1a0033',
    secondaryColor: '#330066',
    properties: {
      heat: 0.0, charge: 0.0, mass: 1.0, density: 1.0, stability: 1.0,
      volatility: 0.0, radiation: 0.0, resonance: 0.1, fluidity: 0.1,
      magneticAffinity: 0.0, absorption: 1.0, expansion: 0.0, collapseTendency: 1.0
    },
    visuals: { coreGlow: 0.5, auraIntensity: 0.3, particleCount: 10, pulseSpeed: 0.5, motionStyle: 'vibrate', form: 'Field' }
  },
  {
    id: 'energy-crystal',
    name: 'ผลึกพลังงาน',
    englishName: 'Energy Crystal',
    category: 'Matter',
    description: 'โครงสร้างพลังงานที่ควบแน่นจนเป็นผลึก มีความเสถียรสูง',
    color: '#00ffcc',
    secondaryColor: '#ffffff',
    properties: {
      heat: 0.2, charge: 0.5, mass: 0.9, density: 0.9, stability: 1.0,
      volatility: 0.1, radiation: 0.3, resonance: 0.8, fluidity: 0.0,
      magneticAffinity: 0.6, absorption: 0.2, expansion: 0.0, collapseTendency: 0.0
    },
    visuals: { coreGlow: 2.0, auraIntensity: 0.8, particleCount: 40, pulseSpeed: 0.8, motionStyle: 'vibrate', form: 'Crystal' }
  },
  // Cosmic Energies
  {
    id: 'cosmic-energy',
    name: 'พลังงานคอสมิก',
    englishName: 'Cosmic Energy',
    category: 'Cosmic',
    description: 'พลังงานพื้นฐานที่แผ่กระจายอยู่ทั่วจักรวาล',
    color: '#ffcc00',
    secondaryColor: '#ff3300',
    properties: {
      heat: 0.6, charge: 0.2, mass: 0.1, density: 0.1, stability: 0.5,
      volatility: 0.4, radiation: 0.7, resonance: 0.9, fluidity: 0.8,
      magneticAffinity: 0.3, absorption: 0.4, expansion: 1.0, collapseTendency: 0.1
    },
    visuals: { coreGlow: 2.0, auraIntensity: 2.0, particleCount: 150, pulseSpeed: 1.5, motionStyle: 'chaotic', form: 'Storm' }
  }
];
