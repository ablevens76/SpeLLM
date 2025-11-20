
import React from 'react';
import { cn } from '../lib/utils';
import { BookOpen, HelpCircle, Layers, Microscope, Globe } from 'lucide-react';

interface SidebarRightProps {
  returnCitations: boolean;
  returnRelated: boolean;
  onToggleCitations: () => void;
  onToggleRelated: () => void;
}

const SidebarRight: React.FC<SidebarRightProps> = ({ 
  returnCitations, 
  returnRelated, 
  onToggleCitations, 
  onToggleRelated 
}) => {
  return (
    <div className="w-64 bg-slate-950 border-l border-white/5 flex flex-col h-full flex-shrink-0 z-30">
      <div className="p-4 border-b border-white/5">
        <h2 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-1">Active Modules</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        
        {/* Citations Module */}
        <button
          onClick={onToggleCitations}
          className={cn(
            "w-full text-left p-3 rounded-lg border transition-all duration-200 relative overflow-hidden",
            returnCitations
              ? "bg-blue-500/10 border-blue-500/50" 
              : "bg-slate-900/40 border-transparent hover:bg-slate-900 hover:border-slate-800"
          )}
        >
           {returnCitations && <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500" />}
           <div className="flex items-center gap-3">
              <div className={cn("p-1.5 rounded", returnCitations ? "bg-blue-500/20 text-blue-400" : "bg-slate-800 text-slate-600")}>
                  <BookOpen size={16} />
              </div>
              <div>
                  <div className={cn("text-xs font-bold font-mono", returnCitations ? "text-blue-100" : "text-slate-400")}>Citations</div>
                  <div className="text-[10px] text-slate-600">Source referencing</div>
              </div>
           </div>
        </button>

        {/* Related Questions Module */}
        <button
          onClick={onToggleRelated}
          className={cn(
            "w-full text-left p-3 rounded-lg border transition-all duration-200 relative overflow-hidden",
            returnRelated
              ? "bg-purple-500/10 border-purple-500/50" 
              : "bg-slate-900/40 border-transparent hover:bg-slate-900 hover:border-slate-800"
          )}
        >
           {returnRelated && <div className="absolute right-0 top-0 bottom-0 w-1 bg-purple-500" />}
           <div className="flex items-center gap-3">
              <div className={cn("p-1.5 rounded", returnRelated ? "bg-purple-500/20 text-purple-400" : "bg-slate-800 text-slate-600")}>
                  <HelpCircle size={16} />
              </div>
              <div>
                  <div className={cn("text-xs font-bold font-mono", returnRelated ? "text-purple-100" : "text-slate-400")}>Related Qs</div>
                  <div className="text-[10px] text-slate-600">Follow-up suggestions</div>
              </div>
           </div>
        </button>
        
        {/* Static Placeholders for "Research Labs" vibe */}
        <div className="pt-4 mt-4 border-t border-white/5">
            <h3 className="text-[10px] font-mono font-bold text-slate-600 uppercase mb-3 px-2">Environment</h3>
            
            <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/20 opacity-50 cursor-not-allowed">
                <div className="flex items-center gap-3 mb-1">
                    <Globe size={14} className="text-slate-500" />
                    <span className="text-xs text-slate-400 font-mono">Web Search</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-green-500/50"></div>
                </div>
            </div>
            
             <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/20 opacity-50 cursor-not-allowed mt-2">
                <div className="flex items-center gap-3 mb-1">
                    <Microscope size={14} className="text-slate-500" />
                    <span className="text-xs text-slate-400 font-mono">Analysis Depth</span>
                </div>
                 <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-orange-500/50"></div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default SidebarRight;
