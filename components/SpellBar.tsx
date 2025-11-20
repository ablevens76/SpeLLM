import React from 'react';
import { Spell, SpellIconName } from '../types';
import { Zap, Scroll, Sword, Sparkles, Shield, Skull, Flame, FlaskConical, Terminal, Bot, Database, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';

interface SpellBarProps {
  title: string;
  spells: Spell[];
  onCast: (spell: Spell) => void;
  disabled: boolean;
  className?: string;
  extraAction?: React.ReactNode;
}

const ICON_MAP: Record<SpellIconName, React.FC<any>> = {
  Zap, Scroll, Sword, Sparkles, Shield, Skull, Flame, Potion: FlaskConical, Terminal, Bot, Database, Cpu
};

const SpellBar: React.FC<SpellBarProps> = ({ title, spells, onCast, disabled, className, extraAction }) => {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative group">
        
        {/* The Dock Container - Apple Style */}
        <div className="relative flex items-center gap-2 px-3 py-2 bg-slate-900/60 backdrop-blur-2xl border border-white/5 rounded-3xl shadow-2xl shadow-black/80 transition-all hover:bg-slate-900/70 hover:border-white/10">
          
          {/* Title Label integrated into border */}
          <div className="absolute -top-3 left-4 px-2 bg-slate-950 border border-slate-800 rounded-full z-10">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase font-mono">
              {title}
            </span>
          </div>

          {spells.length === 0 && (
             <div className="w-10 h-10 flex items-center justify-center opacity-20">
                <div className="w-1 h-1 bg-slate-500 rounded-full" />
             </div>
          )}

          {/* Icons */}
          {spells.map((spell) => {
            const Icon = ICON_MAP[spell.icon] || Sparkles;
            const colorClass = getDockColorClasses(spell.color);

            return (
              <div key={spell.id} className="group/icon relative">
                {/* Tooltip */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/icon:opacity-100 transition-all duration-200 pointer-events-none transform group-hover/icon:-translate-y-1 z-20">
                   <div className="bg-slate-900 text-slate-300 text-[10px] font-mono py-1 px-2 rounded border border-white/10 whitespace-nowrap shadow-xl">
                      {spell.name}
                   </div>
                </div>

                <button
                  onClick={() => !disabled && onCast(spell)}
                  disabled={disabled}
                  className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ease-out relative overflow-hidden",
                    "hover:-translate-y-1 hover:scale-105 hover:rounded-xl", 
                    "active:scale-95 active:translate-y-0",
                    colorClass,
                    disabled && "opacity-50 grayscale cursor-not-allowed hover:translate-y-0 hover:scale-100"
                  )}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
            );
          })}
          
          {extraAction && (
            <>
              <div className="w-[1px] h-5 bg-white/10 mx-1" />
              {extraAction}
            </>
          )}

        </div>
      </div>
    </div>
  );
};

function getDockColorClasses(colorName: string) {
  switch (colorName) {
    case 'purple': return "bg-purple-500/10 hover:bg-purple-500/30 text-purple-400 hover:text-purple-200 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]";
    case 'blue': return "bg-blue-500/10 hover:bg-blue-500/30 text-blue-400 hover:text-blue-200 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]";
    case 'red': return "bg-red-500/10 hover:bg-red-500/30 text-red-400 hover:text-red-200 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]";
    case 'green': return "bg-emerald-500/10 hover:bg-emerald-500/30 text-emerald-400 hover:text-emerald-200 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]";
    case 'amber': return "bg-amber-500/10 hover:bg-amber-500/30 text-amber-400 hover:text-amber-200 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]";
    case 'orange': return "bg-orange-500/10 hover:bg-orange-500/30 text-orange-400 hover:text-orange-200 hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]";
    default: return "bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-slate-200";
  }
}

export default SpellBar;