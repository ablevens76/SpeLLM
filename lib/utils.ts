import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Extracts variable placeholders from a string.
 * Matches {{variableName}} pattern.
 */
export const extractVariables = (text: string): string[] => {
  const regex = /\{\{(.*?)\}\}/g;
  const matches = text.match(regex);
  if (!matches) return [];
  // Remove braces to get just the variable names
  return matches.map(match => match.replace(/\{\{|\}\}/g, '').trim());
};

/**
 * Replaces variables in the text with values.
 */
export const fillPrompt = (text: string, values: Record<string, string>): string => {
  let newText = text;
  Object.entries(values).forEach(([key, value]) => {
    const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'g');
    newText = newText.replace(regex, value);
  });
  return newText;
};

export const generateId = () => Math.random().toString(36).substring(2, 9);