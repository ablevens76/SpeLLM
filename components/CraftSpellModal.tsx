import React, { useState, useEffect } from 'react';
import { Spell, SpellIconName, SpellCategory } from '../types';
import { X, Zap, Scroll, Sword, Sparkles, Shield, Skull, Flame, FlaskConical, Terminal, Bot, Database, Cpu } from 'lucide-react';
import { generateId, cn } from '../lib/utils';

interface CraftSpellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (spell: Spell) => void;
  editingSpell?: Spell | null;
  onDelete?: (id: string) => void;
}

const COLORS = ['orange', 'purple', 'blue', 'red', 'green', 'amber'];
const ICONS: SpellIconName[] = ['Terminal', 'Bot', 'Zap', 'Scroll', 'Database', 'Cpu', 'Shield', 'Sparkles'];

const CraftSpellModal: React.FC<CraftSpellModalProps> = ({ isOpen, onClose, onSave, editingSpell, onDelete }) => {
  const [name, setName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [icon, setIcon] = useState<SpellIconName>('Terminal');
  const [color, setColor] = useState('orange');
  const [category, setCategory] = useState<SpellCategory>('prompt');

  useEffect(() => {
    if (editingSpell) {
      setName(editingSpell.name);
      setPrompt(editingSpell.prompt);
      setIcon(editingSpell.icon);
      setColor(editingSpell.color);
      setCategory(editingSpell.category || 'prompt');
    } else {
      setName('');
      setPrompt('');
      setIcon('Terminal');
      setColor('orange');
      setCategory('prompt');
    }
  }, [editingSpell, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: editingSpell?.id || generateId(),
      name,
      prompt,
      icon,
      color,
      category
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-slate-900/50 p-5 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-mono font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wider">
            {editingSpell ? 'Edit Protocol' : 'New Protocol'}
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Type</label>
                <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
                    <button type="button" onClick={() => setCategory('prompt')} className={cn("flex-1 py-2 rounded text-xs font-medium transition-all", category === 'prompt' ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300")}>Prompt</button>
                    <button type="button" onClick={() => setCategory('agent')} className={cn("flex-1 py-2 rounded text-xs font-medium transition-all", category === 'agent' ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300")}>Agent</button>
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Name</label>
                <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Code Refactor"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                required
                />
             </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold flex justify-between">
              <span>System Instructions / Content</span>
              <span className="normal-case font-normal text-orange-400/80">Use {"{{variable}}"} for inputs</span>
            </label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter prompt content..."
              className="w-full h-32 bg-slate-900 border border-slate-800 rounded-lg p-3 text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none font-mono text-xs leading-relaxed"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Icon</label>
              <div className="grid grid-cols-4 gap-2">
                {ICONS.map(i => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIcon(i)}
                    className={cn(
                      "p-2 rounded-lg border flex items-center justify-center transition-all",
                      icon === i ? "bg-orange-500/20 border-orange-500 text-orange-500" : "bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-600"
                    )}
                  >
                    {React.createElement(IconComponents[i], { size: 16 })}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Color</label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center",
                      color === c ? "border-white scale-110" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                    style={{ backgroundColor: `var(--color-${c})` }}
                  >
                     <div className={cn("w-4 h-4 rounded-full", 
                        c === 'purple' ? 'bg-purple-500' :
                        c === 'blue' ? 'bg-blue-500' :
                        c === 'red' ? 'bg-red-500' :
                        c === 'green' ? 'bg-emerald-500' :
                        c === 'orange' ? 'bg-orange-500' :
                        'bg-amber-500'
                     )} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-800">
             {editingSpell && onDelete ? (
                <button 
                  type="button" 
                  onClick={() => {
                      onDelete(editingSpell.id);
                      onClose();
                  }}
                  className="px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Delete
                </button>
             ) : <div />}
            
            <div className="flex gap-3">
                <button 
                type="button" 
                onClick={onClose}
                className="px-4 py-2 text-slate-400 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                Cancel
                </button>
                <button 
                type="submit"
                className="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg shadow-lg shadow-orange-900/20 transition-all font-bold text-xs uppercase tracking-wider"
                >
                {editingSpell ? 'Save Changes' : 'Create'}
                </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const IconComponents: any = { Zap, Scroll, Sword, Sparkles, Shield, Skull, Flame, Potion: FlaskConical, Terminal, Bot, Database, Cpu };

export default CraftSpellModal;