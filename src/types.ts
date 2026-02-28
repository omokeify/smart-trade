export type Direction = 'Long' | 'Short';
export type Session = 'London' | 'New York' | 'Asia';
export type Emotion = 'Calm' | 'Anxious' | 'Greedy' | 'Fearful' | 'Revenge' | 'Confident';

export interface Trade {
  id: string;
  pair: string;
  direction: Direction;
  entryPrice: number;
  exitPrice: number;
  stopLoss: number;
  takeProfit: number;
  lotSize: number;
  riskPercentage: number;
  setupType: string;
  session: Session;
  emotion: Emotion;
  followedRules: boolean;
  notes: string;
  entryDate: string; // ISO string
  exitDate?: string; // ISO string
  
  // Calculated fields
  pnl: number;
  rr: number;
  status: 'Open' | 'Win' | 'Loss' | 'BE';
}

export interface TradeFormData extends Omit<Trade, 'id' | 'pnl' | 'rr' | 'status' | 'entryDate' | 'exitDate'> {
  entryDate: string;
  exitDate?: string;
}
