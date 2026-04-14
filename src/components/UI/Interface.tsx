import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Atom, 
  Globe, 
  Activity, 
  Menu, 
  X, 
  Plus, 
  RotateCcw, 
  Merge,
  Layers,
  Wind,
  Droplets,
  Cpu,
  Sparkles,
  Waves,
  Box
} from 'lucide-react';
import { EnergyType, EnergyCategory, VisualizationMode } from '../../types';
import { ENERGY_LIBRARY } from '../../constants';
import { cn } from '../../lib/utils';

interface InterfaceProps {
  onAddOrb: (type: EnergyType) => void;
  onReset: () => void;
  onFusion: () => void;
}

const CATEGORIES: { id: EnergyCategory; icon: any; label: string }[] = [
  { id: 'Atomic', icon: Atom, label: 'อะตอม' },
  { id: 'Quantum', icon: Waves, label: 'ควอนตัม' },
  { id: 'Matter', icon: Box, label: 'สสาร' },
  { id: 'Energy', icon: Zap, label: 'พลังงาน' },
  { id: 'Cosmic', icon: Globe, label: 'คอสมิก' },
];

const MODES: { id: VisualizationMode; icon: any; label: string }[] = [
  { id: 'Orb', icon: Globe, label: 'Orb' },
  { id: 'Wave', icon: Activity, label: 'Wave' },
  { id: 'Field', icon: Layers, label: 'Field' },
  { id: 'Particle', icon: Sparkles, label: 'Particle' },
  { id: 'Core', icon: Cpu, label: 'Core' },
  { id: 'Crystal', icon: Globe, label: 'Crystal' },
  { id: 'Fluid', icon: Droplets, label: 'Fluid' },
  { id: 'Storm', icon: Wind, label: 'Storm' },
  { id: 'Atomic Orbit', icon: Atom, label: 'Atomic Orbit' },
  { id: 'Chain Reaction', icon: Activity, label: 'Chain Reaction' },
  { id: 'Fusion', icon: Merge, label: 'Fusion' },
  { id: '3D Energy World', icon: Globe, label: '3D World' },
];

export function Interface({ onAddOrb, onReset, onFusion }: InterfaceProps) {
  const [activeCategory, setActiveCategory] = useState<EnergyCategory>('Atomic');
  const [isLibraryOpen, setIsLibraryOpen] = useState(true);
  const [isModesOpen, setIsModesOpen] = useState(false);

  const filteredLibrary = useMemo(() => {
    return ENERGY_LIBRARY.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-[60px] flex items-center justify-between px-4 md:px-8 z-50 pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="w-10 h-10 rounded-full bg-neon-blue/20 border border-neon-blue/50 flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.3)]">
            <Activity className="w-6 h-6 text-neon-blue animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold tracking-tighter text-text-main uppercase">Quantum Interface</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              <span className="text-[0.6rem] text-text-dim uppercase tracking-widest">System Active</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 pointer-events-auto">
          <div className="flex flex-col items-end">
            <span className="text-[0.6rem] text-text-dim uppercase">Resonance</span>
            <span className="text-xs text-neon-purple font-mono">432.18 Hz</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[0.6rem] text-text-dim uppercase">Shield</span>
            <span className="text-xs text-neon-orange font-mono">98.4%</span>
          </div>
        </div>

        <button 
          className="md:hidden pointer-events-auto w-10 h-10 rounded-lg bg-glass border border-border-blue flex items-center justify-center"
          onClick={() => setIsLibraryOpen(!isLibraryOpen)}
        >
          {isLibraryOpen ? <X className="w-6 h-6 text-neon-blue" /> : <Menu className="w-6 h-6 text-neon-blue" />}
        </button>
      </header>

      {/* Left Panel: Library (Collapsible on Mobile) */}
      <AnimatePresence>
        {isLibraryOpen && (
          <motion.aside 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="fixed left-0 top-[60px] bottom-[80px] w-full md:w-[240px] bg-glass backdrop-blur-xl border-r border-border-blue z-40 flex flex-col pointer-events-auto"
          >
            <div className="p-4 border-b border-border-blue">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-neon-blue tracking-widest uppercase">Energy Library</span>
                <span className="text-[0.6rem] text-text-dim">{filteredLibrary.length} Units</span>
              </div>
              
              <div className="flex md:flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300",
                      activeCategory === cat.id 
                        ? "bg-neon-blue/20 border-neon-blue text-neon-blue shadow-[0_0_10px_rgba(0,242,255,0.2)]" 
                        : "bg-transparent border-white/10 text-text-dim hover:border-white/30"
                    )}
                  >
                    <cat.icon className="w-3.5 h-3.5" />
                    <span className="text-[0.7rem] font-medium whitespace-nowrap">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
              {filteredLibrary.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onAddOrb(item)}
                  className="w-full group relative flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-neon-blue/30 hover:bg-white/10 transition-all duration-300 overflow-hidden"
                >
                  <div 
                    className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]" 
                    style={{ color: item.color, backgroundColor: item.color }} 
                  />
                  <div className="flex flex-col items-start">
                    <span className="text-xs font-bold text-text-main group-hover:text-neon-blue transition-colors">{item.name}</span>
                    <span className="text-[0.6rem] text-text-dim uppercase tracking-tighter">{item.englishName}</span>
                  </div>
                  <Plus className="ml-auto w-4 h-4 text-text-dim opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </button>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Right Panel Toggle (Mobile) */}
      <button 
        className="md:hidden fixed right-4 top-[70px] z-50 w-10 h-10 rounded-full bg-glass border border-border-blue flex items-center justify-center shadow-lg pointer-events-auto"
        onClick={() => setIsModesOpen(!isModesOpen)}
      >
        <Layers className="w-5 h-5 text-neon-purple" />
      </button>

      {/* Modes Panel (Mobile Overlay) */}
      <AnimatePresence>
        {isModesOpen && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="fixed right-0 top-[60px] bottom-[80px] w-[200px] bg-glass backdrop-blur-xl border-l border-border-blue z-40 p-4 overflow-y-auto pointer-events-auto"
          >
            <h3 className="text-xs font-bold text-neon-purple tracking-widest uppercase mb-4">Visual Modes</h3>
            <div className="space-y-2">
              {MODES.map((mode) => (
                <button
                  key={mode.id}
                  className="w-full flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/5 hover:border-neon-purple/30 text-left transition-all"
                >
                  <mode.icon className="w-4 h-4 text-neon-purple" />
                  <span className="text-[0.7rem] text-text-main">{mode.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Controls */}
      <footer className="fixed bottom-0 left-0 right-0 h-[80px] flex items-center justify-center px-4 z-50 pointer-events-none">
        <div className="flex items-center gap-4 p-2 bg-glass backdrop-blur-md border border-border-blue rounded-full pointer-events-auto shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          <button 
            onClick={onReset}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-text-dim hover:text-neon-orange hover:border-neon-orange/50 transition-all group"
          >
            <RotateCcw className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform" />
          </button>

          <button 
            onClick={onFusion}
            className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br from-neon-purple to-neon-blue border border-white/20 text-white shadow-[0_0_20px_rgba(188,19,254,0.4)] hover:scale-110 active:scale-95 transition-all"
          >
            <Merge className="w-8 h-8" />
          </button>

          <button className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-text-dim hover:text-neon-blue hover:border-neon-blue/50 transition-all">
            <Zap className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </>
  );
}
