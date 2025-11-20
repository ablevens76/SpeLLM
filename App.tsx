
import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import SpellBar from './components/SpellBar';
import SpellBook from './components/SpellBook';
import CraftSpellModal from './components/CraftSpellModal';
import VariableInputModal from './components/VariableInputModal';
import ApiKeyModal from './components/ApiKeyModal';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import { Message, Spell, AppSettings } from './types';
import { extractVariables, fillPrompt, generateId } from './lib/utils';
import { streamPerplexityResponse } from './services/perplexityService';
import { Terminal, SendHorizontal, Sparkles, Book, Lock } from 'lucide-react';

// Default Data
const DEFAULT_SPELLS: Spell[] = [
  // Agents
  { id: '1', name: 'Code Wizard', prompt: 'You are a senior software engineer. Review this code for performance and readability:\n\n{{code}}', icon: 'Bot', color: 'purple', category: 'agent' },
  { id: '2', name: 'Copywriter', prompt: 'You are an expert copywriter. Rewrite this text to be punchy and persuasive:\n\n{{text}}', icon: 'Scroll', color: 'blue', category: 'agent' },
  { id: '3', name: 'Translator', prompt: 'You are a polyglot translator. Translate the following to {{language}}:\n\n{{text}}', icon: 'Terminal', color: 'green', category: 'agent' },
  
  // Prompts
  { id: '4', name: 'Debug', prompt: 'Analyze the following error and provide a fix:\n\n{{error}}', icon: 'Skull', color: 'red', category: 'prompt' },
  { id: '5', name: 'Summarize', prompt: 'Provide a TL;DR summary of this text in 3 bullet points:\n\n{{text}}', icon: 'Database', color: 'amber', category: 'prompt' },
  { id: '6', name: 'Explain', prompt: 'Explain this concept like I am 5 years old: {{concept}}', icon: 'Sparkles', color: 'orange', category: 'prompt' },
];

export default function App() {
  // State
  const [messages, setMessages] = useState<Message[]>([]);
  const [spells, setSpells] = useState<Spell[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  
  // Settings State
  const [settings, setSettings] = useState<AppSettings>({
    apiKey: '',
    model: 'sonar-pro',
    returnCitations: true,
    returnRelatedQuestions: false,
    temperature: 0.7
  });

  // UI State
  const [isSpellBookOpen, setIsSpellBookOpen] = useState(false);
  const [isCraftingOpen, setIsCraftingOpen] = useState(false);
  const [isApiKeyOpen, setIsApiKeyOpen] = useState(false);
  const [editingSpell, setEditingSpell] = useState<Spell | null>(null);
  
  // Casting State
  const [pendingSpell, setPendingSpell] = useState<Spell | null>(null);
  const [requiredVariables, setRequiredVariables] = useState<string[]>([]);
  const [isVariableModalOpen, setIsVariableModalOpen] = useState(false);

  // Load Data
  useEffect(() => {
    // Load Spells
    const savedSpells = localStorage.getItem('spellm_data');
    if (savedSpells) {
      const parsed = JSON.parse(savedSpells);
      const migrated = parsed.map((s: any) => ({
        ...s,
        category: s.category || 'prompt'
      }));
      setSpells(migrated);
    } else {
      setSpells(DEFAULT_SPELLS);
    }

    // Load Settings
    const savedKey = localStorage.getItem('spellm_key');
    if (savedKey) setSettings(s => ({ ...s, apiKey: savedKey }));
  }, []);

  const saveSpells = (newSpells: Spell[]) => {
    setSpells(newSpells);
    localStorage.setItem('spellm_data', JSON.stringify(newSpells));
  };

  const updateApiKey = (key: string) => {
      setSettings(prev => ({ ...prev, apiKey: key }));
      localStorage.setItem('spellm_key', key);
  }

  // Derived Lists
  const agentSpells = spells.filter(s => s.category === 'agent');
  const promptSpells = spells.filter(s => s.category === 'prompt');

  // --- Casting Logic ---

  const processPrompt = (text: string, originSpell?: Spell) => {
    if (!text.trim()) return;
    
    const vars = extractVariables(text);
    if (vars.length > 0) {
      const tempSpell: Spell = originSpell || {
        id: 'temp',
        name: 'Cast',
        prompt: text,
        icon: 'Sparkles',
        color: 'orange',
        category: 'prompt'
      };
      setPendingSpell(tempSpell);
      setRequiredVariables(vars);
      setIsVariableModalOpen(true);
    } else {
      executeCast(text);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processPrompt(inputText);
    setInputText('');
  };

  const confirmVariables = (values: Record<string, string>) => {
    if (!pendingSpell) return;
    const finalPrompt = fillPrompt(pendingSpell.prompt, values);
    setIsVariableModalOpen(false);
    setPendingSpell(null);
    executeCast(finalPrompt);
  };

  const executeCast = async (finalPrompt: string) => {
    if (isLoading) return;

    if (!settings.apiKey) {
        setIsApiKeyOpen(true);
        return;
    }

    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content: finalPrompt,
      timestamp: Date.now(),
    };
    
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsLoading(true);

    const aiMsgId = generateId();
    setMessages(prev => [...prev, {
      id: aiMsgId,
      role: 'assistant', // Perplexity uses 'assistant'
      content: '',
      timestamp: Date.now()
    }]);

    let fullContent = '';

    await streamPerplexityResponse(
      newMessages,
      settings.model,
      settings.apiKey,
      { returnCitations: settings.returnCitations, returnRelatedQuestions: settings.returnRelatedQuestions },
      (chunk, citations) => {
        fullContent += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === aiMsgId ? { ...msg, content: fullContent, citations: citations || msg.citations } : msg
        ));
      },
      () => setIsLoading(false),
      (error) => {
         setMessages(prev => prev.map(msg => 
          msg.id === aiMsgId ? { ...msg, content: `[SYSTEM ERROR]: ${error}` } : msg
        ));
        setIsLoading(false);
      }
    );
  };

  // --- Spell Management ---

  const handleSaveSpell = (spell: Spell) => {
    if (editingSpell) {
      saveSpells(spells.map(s => s.id === spell.id ? spell : s));
    } else {
      saveSpells([...spells, spell]);
    }
  };

  const handleDeleteSpell = (id: string) => {
    saveSpells(spells.filter(s => s.id !== id));
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-200 font-sans selection:bg-orange-500/30 flex flex-col relative overflow-hidden">
      
      {/* Global Background */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{ 
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
      }} />
      <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />

      {/* Top Header */}
      <header className="h-12 border-b border-white/5 bg-slate-950/80 backdrop-blur-sm flex items-center justify-between px-6 z-40 flex-shrink-0">
        <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-orange-600 rounded flex items-center justify-center shadow-lg shadow-orange-900/50">
                <Terminal className="text-white w-3 h-3" />
            </div>
            <h1 className="font-mono font-bold text-sm text-slate-200 tracking-widest">SPELLM <span className="text-slate-600">//</span> PERPLEXITY_OS</h1>
        </div>
        <div className="flex items-center gap-4">
             <button 
                onClick={() => setIsApiKeyOpen(true)}
                className={settings.apiKey ? "text-green-500 hover:text-green-400" : "text-red-500 hover:text-red-400"}
                title={settings.apiKey ? "Authenticated" : "Authentication Required"}
            >
                 <Lock size={14} />
            </button>
            <div className="flex items-center gap-2 px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-500">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shadow-[0_0_6px_rgba(249,115,22,0.8)] animate-pulse"></span>
                NET.ACTIVE
            </div>
        </div>
      </header>

      {/* 3-Column Layout */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        
        {/* Left Sidebar - Models */}
        <SidebarLeft 
            selectedModel={settings.model} 
            onSelectModel={(m) => setSettings(s => ({...s, model: m}))} 
        />

        {/* Center - Chat & Docks */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-950/50 relative">
             <main className="flex-1 flex flex-col overflow-hidden">
                <ChatInterface messages={messages} isLoading={isLoading} />
            </main>
            
            {/* Bottom Dock Overlay */}
            <div className="flex-shrink-0 flex flex-col items-center w-full px-4 pb-6 gap-4 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pt-10 z-20">
                {/* Single Line Input */}
                <div className="w-full max-w-2xl relative">
                    <form onSubmit={handleManualSubmit} className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/30 to-purple-600/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative flex items-center gap-3 bg-slate-900 border border-white/10 rounded-xl p-2 pr-2 shadow-2xl">
                            <div className="pl-2 text-slate-500">
                                <Terminal size={16} />
                            </div>
                            <input 
                                type="text" 
                                value={inputText} 
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Enter command prompt..."
                                className="flex-1 bg-transparent border-none text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-0 font-mono"
                            />
                            <button 
                                type="submit" 
                                disabled={!inputText.trim() || isLoading}
                                className="p-2 bg-slate-800 hover:bg-orange-600 text-slate-400 hover:text-white rounded-lg transition-colors"
                            >
                                <SendHorizontal size={16} />
                            </button>
                        </div>
                    </form>
                </div>

                {/* Docks */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-12 items-end mt-2">
                    <SpellBar 
                    title="AGENTS" 
                    spells={agentSpells} 
                    onCast={(spell) => processPrompt(spell.prompt, spell)}
                    disabled={isLoading}
                    />

                    <SpellBar 
                    title="PROMPTS" 
                    spells={promptSpells} 
                    onCast={(spell) => processPrompt(spell.prompt, spell)}
                    disabled={isLoading}
                    extraAction={
                        <button
                        onClick={() => setIsSpellBookOpen(true)}
                        className="w-10 h-10 rounded-2xl bg-slate-800 hover:bg-orange-600 hover:text-white border border-white/5 flex items-center justify-center text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:rounded-xl ml-1"
                        title="Open Prompt Database"
                        >
                        <Book className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                    }
                    />
                </div>
            </div>
        </div>

        {/* Right Sidebar - Modules */}
        <SidebarRight 
            returnCitations={settings.returnCitations}
            returnRelated={settings.returnRelatedQuestions}
            onToggleCitations={() => setSettings(s => ({...s, returnCitations: !s.returnCitations}))}
            onToggleRelated={() => setSettings(s => ({...s, returnRelatedQuestions: !s.returnRelatedQuestions}))}
        />

      </div>

      {/* Modals */}
      <SpellBook 
        isOpen={isSpellBookOpen}
        onClose={() => setIsSpellBookOpen(false)}
        spells={spells}
        onCast={(spell) => processPrompt(spell.prompt, spell)}
        onAdd={() => { setEditingSpell(null); setIsCraftingOpen(true); }}
        onEdit={(spell) => { setEditingSpell(spell); setIsCraftingOpen(true); }}
      />

      <CraftSpellModal 
        isOpen={isCraftingOpen} 
        onClose={() => setIsCraftingOpen(false)} 
        onSave={handleSaveSpell}
        editingSpell={editingSpell}
        onDelete={handleDeleteSpell}
      />

      <VariableInputModal 
        isOpen={isVariableModalOpen}
        variables={requiredVariables}
        onConfirm={confirmVariables}
        onCancel={() => { setIsVariableModalOpen(false); setPendingSpell(null); }}
      />

      <ApiKeyModal 
        isOpen={isApiKeyOpen}
        onClose={() => setIsApiKeyOpen(false)}
        onSave={updateApiKey}
        currentKey={settings.apiKey}
      />

    </div>
  );
}
