
import React, { useState, useEffect } from 'react';
import { Lock, Key, CheckCircle2 } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
  currentKey: string;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave, currentKey }) => {
  const [key, setKey] = useState('');

  useEffect(() => {
    setKey(currentKey);
  }, [currentKey, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <div className="p-6">
            <div className="flex flex-col items-center mb-6">
                <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-3 border border-orange-500/20">
                    <Lock className="w-6 h-6 text-orange-500" />
                </div>
                <h2 className="text-lg font-mono font-bold text-white uppercase tracking-widest">Authentication</h2>
                <p className="text-xs text-slate-400 text-center mt-2 max-w-xs">
                    Enter your Perplexity API Key to access the neural network. Keys are stored locally.
                </p>
            </div>

            <div className="space-y-4">
                <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input 
                        type="password" 
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="pplx-xxxxxxxxxxxxxxxxxxxxxx"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none font-mono"
                    />
                </div>

                <button 
                    onClick={() => { onSave(key); onClose(); }}
                    className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-orange-900/20 flex items-center justify-center gap-2"
                >
                    <CheckCircle2 size={14} />
                    Authenticate
                </button>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/5 text-center">
                <a href="https://www.perplexity.ai/settings/api" target="_blank" rel="noreferrer" className="text-[10px] text-slate-500 hover:text-orange-400 transition-colors underline">
                    Generate API Key
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
