
import React from 'react';
import { PerplexityModel } from '../types';
import { cn } from '../lib/utils';
import { Cpu, BrainCircuit, Zap, Search } from 'lucide-react';

interface SidebarLeftProps {
  selectedModel: PerplexityModel;
  onSelectModel: (model: PerplexityModel) => void;
}

const MODELS: { id: PerplexityModel; label: string; desc: string; icon: any }[] = [
  { id: 'sonar-reasoning-pro', label: 'Sonar Reasoning Pro', desc: 'Deep research & CoT', icon: BrainCircuit },
  { id: 'sonar-reasoning', label: 'Sonar Reasoning', desc: 'Standard reasoning', icon: BrainCircuit },
  { id: 'sonar-pro', label: 'Sonar Pro', desc: 'High capacity search', icon: Search },
  { id: 'sonar', label: 'Sonar', desc: 'Low latency search', icon: Zap },
  { id: 'r1-1776', label: 'R1-1776', desc: 'Uncensored Reasoning', icon: Cpu },
];

const SidebarLeft: React.FC<SidebarLeftProps> = ({ selectedModel, onSelectModel }) => {
  return (
    <div className="w-64 bg-slate-950 border-r border-white/5 flex flex-col h-full flex-shrink-0 z-30">
      <div className="p-4 border-b border-white/5">
        <h2 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-1">Model Architecture</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {MODELS.map((model) => {
          const Icon = model.icon;
          const isSelected = selectedModel === model.id;
          
          return (
            <button
              key={model.id}
              onClick={() => onSelectModel(model.id)}
              className={cn(
                "w-full text-left p-3 rounded-lg border transition-all duration-200 group relative overflow-hidden",
                isSelected 
                  ? "bg-orange-500/10 border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.1)]" 
                  : "bg-slate-900/40 border-transparent hover:bg-slate-900 hover:border-slate-800"
              )}
            >
              {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500" />}
              
              <div className="flex items-start gap-3 relative z-10">
                <Icon size={18} className={cn("mt-0.5", isSelected ? "text-orange-400" : "text-slate-600 group-hover:text-slate-400")} />
                <div>
                  <div className={cn("text-xs font-bold font-mono", isSelected ? "text-orange-100" : "text-slate-400 group-hover:text-slate-200")}>
                    {model.label}
                  </div>
                  <div className="text-[10px] text-slate-600 mt-1 font-medium">
                    {model.desc}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-white/5 text-[10px] text-slate-600 font-mono text-center">
        SUBSCRIPTION ACTIVE
      </div>
    </div>
  );
};

export default SidebarLeft;
