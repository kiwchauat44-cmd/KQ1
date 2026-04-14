import { motion, AnimatePresence } from 'motion/react';
import { X, Activity, Zap } from 'lucide-react';
import { EnergyType } from '../../types';
import { cn } from '../../lib/utils';

interface InspectorCardProps {
  energy: EnergyType | null;
  onClose: () => void;
}

function PropertyBar({ label, value, color }: { label: string; value: number; color: string }) {
  const colorMap: Record<string, string> = {
    orange: 'bg-neon-orange shadow-[#ff5e00]',
    blue: 'bg-neon-blue shadow-[#00f2ff]',
    purple: 'bg-neon-purple shadow-[#bc13fe]',
    green: 'bg-green-500 shadow-[#10b981]',
    pink: 'bg-pink-500 shadow-[#ec4899]',
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-[0.65rem] text-text-dim uppercase tracking-wider">
        <span>{label}</span>
        <span>{Math.round(value * 100)}%</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value * 100}%` }}
          className={cn("h-full rounded-full transition-all duration-1000", colorMap[color])}
        />
      </div>
    </div>
  );
}

export function InspectorCard({ energy, onClose }: InspectorCardProps) {
  if (!energy) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={energy.id}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        className="h-full w-full pointer-events-auto"
      >
        <div className="h-full bg-glass backdrop-blur-2xl border-t md:border-l border-border-blue md:rounded-l-3xl p-6 md:p-8 flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.5)] overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="w-4 h-4 rounded-full shadow-[0_0_15px_currentColor]" 
                  style={{ color: energy.color, backgroundColor: energy.color }} 
                />
                <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-text-main uppercase italic">
                  {energy.name}
                </h2>
              </div>
              <p className="text-xs text-neon-blue font-mono tracking-[3px] uppercase opacity-70">
                {energy.englishName} // {energy.category}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-dim hover:text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-8 flex-1">
            <section>
              <h3 className="text-[0.6rem] text-text-dim uppercase tracking-[4px] mb-3 font-bold">Description</h3>
              <p className="text-sm text-text-main leading-relaxed opacity-80">
                {energy.description}
              </p>
            </section>

            <section className="space-y-5">
              <h3 className="text-[0.6rem] text-text-dim uppercase tracking-[4px] mb-4 font-bold">Quantum Properties</h3>
              
              <div className="grid grid-cols-1 gap-4">
                <PropertyBar label="Heat (ความร้อน)" value={energy.properties.heat} color="orange" />
                <PropertyBar label="Charge (ประจุ)" value={Math.abs(energy.properties.charge)} color="blue" />
                <PropertyBar label="Mass (มวล)" value={energy.properties.mass} color="purple" />
                <PropertyBar label="Stability (ความเสถียร)" value={energy.properties.stability} color="green" />
                <PropertyBar label="Resonance (การสั่นพ้อง)" value={energy.properties.resonance} color="pink" />
              </div>
            </section>

            <div className="grid grid-cols-2 gap-3 pt-4">
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-xs font-bold uppercase tracking-wider hover:bg-neon-blue/20 transition-all">
                <Activity className="w-4 h-4" />
                Analyze
              </button>
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-neon-purple/10 border border-neon-purple/30 text-neon-purple text-xs font-bold uppercase tracking-wider hover:bg-neon-purple/20 transition-all">
                <Zap className="w-4 h-4" />
                Stabilize
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex justify-between items-center text-[0.6rem] text-text-dim uppercase tracking-widest">
              <span>Visual Mode</span>
              <span className="text-text-main">{energy.visuals.form}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
