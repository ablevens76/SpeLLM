import React, { useState } from 'react';
import { Spell, SpellIconName } from '../types';
import { Search, Plus, X, Edit2, Database, Zap, Scroll, Sword, Sparkles, Shield, Skull, Flame, FlaskConical, Terminal, Bot, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';

interface SpellBookProps {
  isOpen: boolean;
  onClose: () => void;
  spells: Spell[];
  onCast: (spell: Spell) => void;
  onAdd: () => void;
  onEdit: (spell: Spell) => void;
}

const ICON_MAP: Record<SpellIconName, React.FC<any>> = {
  Zap, Scroll, Sword, Sparkles, Shield, Skull, Flame, Potion: FlaskConical, Terminal, Bot, Database, Cpu
};

const SpellBook: React.FC<SpellBookProps> = ({ isOpen, onClose, spells, onCast, onAdd, onEdit }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'agent' | 'prompt'>('all');

  if (!isOpen) return null;

  const filteredSpells = spells.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.prompt.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || s.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-4xl h-[85vh] bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500/10 border border-orange-500/20 rounded-lg">
              <Database className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <h2 className="text-xl font-mono font-bold text-slate-200 tracking-tight">PROMPT_DATABASE</h2>
              <p className="text-xs text-slate-500 font-mono">Manage tactical subroutines.</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 border-b border-slate-800 flex flex-col md:flex-row gap-4 bg-slate-900/30">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input 
              type="text" 
              placeholder="Search protocols..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-300 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 font-mono"
            />
          </div>
          <div className="flex gap-2">
             <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
                <button onClick={() => setFilter('all')} className={cn("px-3 py-1.5 rounded text-xs font-medium transition-all", filter === 'all' ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300")}>All</button>
                <button onClick={() => setFilter('agent')} className={cn("px-3 py-1.5 rounded text-xs font-medium transition-all", filter === 'agent' ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300")}>Agents</button>
                <button onClick={() => setFilter('prompt')} className={cn("px-3 py-1.5 rounded text-xs font-medium transition-all", filter === 'prompt' ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300")}>Prompts</button>
             </div>
             <button 
                onClick={onAdd}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-xs font-bold tracking-wide uppercase transition-colors shadow-lg shadow-orange-900/20"
            >
                <Plus size={14} />
                <span>New</span>
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSpells.length === 0 ? (
             <div className="col-span-full flex flex-col items-center justify-center text-slate-600 py-20">
                <Terminal className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-mono text-sm">No data found.</p>
             </div>
          ) : (
            filteredSpells.map(spell => {
              const Icon = ICON_MAP[spell.icon];
              return (
                <div 
                  key={spell.id} 
                  className="group relative p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-orange-500/30 transition-all cursor-pointer flex flex-col gap-3 hover:bg-slate-900/80"
                  onClick={() => { onCast(spell); onClose(); }}
                >
                  <div className="flex items-start justify-between">
                    <div className={cn("p-2 rounded-lg border border-white/5", `bg-${spell.color}-500/10 text-${spell.color}-500`)}>
                      <Icon size={18} />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-mono text-slate-600 border border-slate-800 px-1.5 py-0.5 rounded">{spell.category}</span>
                        <button 
                        onClick={(e) => { e.stopPropagation(); onEdit(spell); }}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded transition-all"
                        >
                        <Edit2 size={14} />
                        </button>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-slate-300 group-hover:text-orange-400 transition-colors text-sm">{spell.name}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-mono leading-relaxed">{spell.prompt}</p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default SpellBook;