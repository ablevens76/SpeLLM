
import React, { useRef, useEffect } from 'react';
import { Message } from '../types';
import { Bot, User, Terminal, Cpu, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 h-full overflow-y-auto p-4 md:p-6 space-y-8 scroll-smooth relative z-10 no-scrollbar">
      {messages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-center opacity-30 select-none pointer-events-none">
          <div className="relative mb-6">
             <div className="absolute inset-0 bg-orange-500/10 blur-3xl rounded-full animate-pulse" />
             <Terminal className="w-16 h-16 text-slate-500 relative z-10" strokeWidth={1} />
          </div>
          <h1 className="text-xl font-mono text-slate-400 mb-2 tracking-widest uppercase">SPELLM // READY</h1>
          <p className="text-slate-600 max-w-xs mx-auto text-xs font-mono">
            Configure neural modules and select protocol to begin.
          </p>
        </div>
      )}

      {messages.map((msg) => (
        <div
          key={msg.id}
          className={cn(
            "flex gap-4 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300",
            msg.role === 'user' ? "justify-end" : "justify-start"
          )}
        >
          {(msg.role === 'assistant' || msg.role === 'ai') && (
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800 shrink-0 mt-1 shadow-md">
              <Bot size={16} className="text-orange-500" />
            </div>
          )}

          <div
            className={cn(
              "flex flex-col max-w-[85%]",
              msg.role === 'user' ? "items-end" : "items-start"
            )}
          >
              <div
                className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed font-sans border",
                  msg.role === 'user'
                    ? "bg-slate-800/80 border-slate-700 text-slate-200 rounded-tr-sm"
                    : "bg-slate-950/50 border-slate-800 text-slate-300 rounded-tl-sm backdrop-blur-sm"
                )}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>

              {/* Citations Display */}
              {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                    {msg.citations.map((citation, idx) => (
                        <a 
                            key={idx} 
                            href={citation} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 bg-slate-900/50 border border-slate-800/50 hover:border-blue-500/30 rounded-md transition-colors group"
                        >
                            <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center rounded-full bg-slate-800 text-[9px] text-slate-400 font-mono group-hover:text-blue-400">{idx + 1}</span>
                            <span className="text-[10px] text-slate-500 truncate group-hover:text-blue-300 transition-colors">{new URL(citation).hostname}</span>
                            <ExternalLink size={10} className="ml-auto text-slate-600 group-hover:text-blue-400" />
                        </a>
                    ))}
                  </div>
              )}
          </div>

          {msg.role === 'user' && (
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 shrink-0 mt-1 shadow-md">
              <User size={16} className="text-slate-400" />
            </div>
          )}
        </div>
      ))}

      {isLoading && (
        <div className="flex gap-4 max-w-3xl mx-auto animate-in fade-in duration-300">
           <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800 shrink-0 mt-1">
              <Cpu size={16} className="text-orange-500 animate-pulse" />
            </div>
            <div className="bg-slate-950/30 border border-white/5 p-4 rounded-2xl rounded-tl-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
        </div>
      )}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
};

export default ChatInterface;
