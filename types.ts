
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  citations?: string[];
}

export type SpellIconName = 'Zap' | 'Scroll' | 'Sword' | 'Sparkles' | 'Shield' | 'Skull' | 'Flame' | 'Potion' | 'Terminal' | 'Bot' | 'Database' | 'Cpu';

export type SpellCategory = 'agent' | 'prompt';

export interface Spell {
  id: string;
  name: string;
  prompt: string;
  icon: SpellIconName;
  color: string; // Tailwind color class prefix
  category: SpellCategory;
  description?: string;
}

export interface VariableMap {
  [key: string]: string;
}

export type PerplexityModel = 
  | 'sonar-reasoning-pro' 
  | 'sonar-reasoning' 
  | 'sonar-pro' 
  | 'sonar' 
  | 'r1-1776';

export interface AppSettings {
  apiKey: string;
  model: PerplexityModel;
  returnCitations: boolean;
  returnRelatedQuestions: boolean;
  temperature: number;
}
