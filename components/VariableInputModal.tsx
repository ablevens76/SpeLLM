import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

interface VariableInputModalProps {
  isOpen: boolean;
  variables: string[];
  onConfirm: (values: Record<string, string>) => void;
  onCancel: () => void;
}

const VariableInputModal: React.FC<VariableInputModalProps> = ({ isOpen, variables, onConfirm, onCancel }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setValues({});
      // Focus first input after animation
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [isOpen, variables]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(values);
  };

  const handleChange = (v: string, val: string) => {
    setValues(prev => ({ ...prev, [v]: val }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4 pb-32 md:pb-4">
       {/* Invisible Backdrop that closes on click */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onCancel} />
      
      <div className="relative w-full max-w-md bg-slate-900 border border-purple-500/30 rounded-xl shadow-[0_0_40px_rgba(168,85,247,0.2)] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-10 duration-300">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent pointer-events-none" />
        
        <div className="p-6 relative">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white font-display">Targeting Reagents</h3>
                    <p className="text-xs text-purple-300/70">This spell requires additional focus.</p>
                </div>
            </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {variables.map((v, idx) => (
              <div key={v} className="space-y-1">
                <label className="text-xs uppercase text-slate-400 font-semibold ml-1">{v}</label>
                <input
                  ref={idx === 0 ? firstInputRef : undefined}
                  type="text"
                  value={values[v] || ''}
                  onChange={(e) => handleChange(v, e.target.value)}
                  placeholder={`Enter ${v}...`}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                  autoComplete="off"
                />
              </div>
            ))}
            
            <div className="pt-2 flex gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 py-3 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 transition-colors font-medium"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex-[2] py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold shadow-lg shadow-purple-900/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                    Cast Spell
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VariableInputModal;