import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const calculateRR = (entry: number, sl: number, tp: number, direction: 'Long' | 'Short') => {
  const risk = Math.abs(entry - sl);
  const reward = Math.abs(tp - entry);
  if (risk === 0) return 0;
  return Number((reward / risk).toFixed(2));
};

export const calculatePnL = (entry: number, exit: number, lotSize: number, direction: 'Long' | 'Short') => {
  // Simplified calculation assuming standard lot size (100,000 units) for forex pairs
  // This is a rough estimation. In a real app, pip value depends on the pair.
  // We'll assume 1 pip = $10 for 1 lot on EURUSD-like pairs for simplicity in MVP.
  
  const pipValue = 10; // Value per pip for 1 standard lot
  const pips = direction === 'Long' ? (exit - entry) * 10000 : (entry - exit) * 10000;
  return Number((pips * pipValue * lotSize).toFixed(2));
};
