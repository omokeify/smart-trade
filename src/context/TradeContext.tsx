import React, { createContext, useContext, useState, useEffect } from 'react';
import { Trade, TradeFormData } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface TradeContextType {
  trades: Trade[];
  addTrade: (data: TradeFormData) => void;
  deleteTrade: (id: string) => void;
  updateTrade: (id: string, data: Partial<Trade>) => void;
}

const TradeContext = createContext<TradeContextType | undefined>(undefined);

export const useTrades = () => {
  const context = useContext(TradeContext);
  if (!context) {
    throw new Error('useTrades must be used within a TradeProvider');
  }
  return context;
};

export const TradeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [trades, setTrades] = useState<Trade[]>(() => {
    const saved = localStorage.getItem('smarttrade_journal_trades');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('smarttrade_journal_trades', JSON.stringify(trades));
  }, [trades]);

  const addTrade = (data: TradeFormData) => {
    const newTrade: Trade = {
      id: uuidv4(),
      ...data,
      pnl: 0, // Initial calculation logic will be refined in the form submission or here
      rr: 0,
      status: 'Open',
      entryDate: new Date().toISOString(),
    };
    
    // Calculate PnL and RR if exit price is provided
    if (data.exitPrice) {
      const risk = Math.abs(data.entryPrice - data.stopLoss);
      const reward = Math.abs(data.takeProfit - data.entryPrice);
      newTrade.rr = risk === 0 ? 0 : Number((reward / risk).toFixed(2));
      
      const pipValue = 10; // Simplified
      const pips = data.direction === 'Long' 
        ? (data.exitPrice - data.entryPrice) * 10000 
        : (data.entryPrice - data.exitPrice) * 10000;
      
      newTrade.pnl = Number((pips * pipValue * data.lotSize).toFixed(2));
      newTrade.status = newTrade.pnl > 0 ? 'Win' : newTrade.pnl < 0 ? 'Loss' : 'BE';
    }

    setTrades((prev) => [newTrade, ...prev]);
  };

  const deleteTrade = (id: string) => {
    setTrades((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTrade = (id: string, data: Partial<Trade>) => {
    setTrades((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
  };

  return (
    <TradeContext.Provider value={{ trades, addTrade, deleteTrade, updateTrade }}>
      {children}
    </TradeContext.Provider>
  );
};
