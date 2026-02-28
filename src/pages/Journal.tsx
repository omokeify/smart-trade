import React, { useState } from 'react';
import { useTrades } from '../context/TradeContext';
import { useForm } from 'react-hook-form';
import { TradeFormData } from '../types';
import { Plus, Filter, Search, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../utils';

const Journal = () => {
  const { trades, addTrade, deleteTrade } = useTrades();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TradeFormData>();

  const onSubmit = (data: TradeFormData) => {
    addTrade(data);
    setIsModalOpen(false);
    reset();
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center backdrop-blur-md py-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-navy-deep)]">Trade Journal</h1>
          <p className="opacity-60 mt-2 text-[var(--color-navy-deep)]">Log and review your trading history.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[var(--color-navy-deep)] text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Log New Trade
        </button>
      </header>

      {/* Filters & Search */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-navy-deep)] opacity-50" />
          <input 
            type="text" 
            placeholder="Search by pair, setup, or notes..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/40 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent placeholder-[var(--color-navy-deep)]/40 text-[var(--color-navy-deep)]"
          />
        </div>
        <button className="px-4 py-3 bg-white/40 border border-white/20 rounded-xl flex items-center gap-2 text-[var(--color-navy-deep)] hover:bg-white/60 font-medium">
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Trade Table */}
      <div className="liquid-glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/5 text-xs font-bold uppercase tracking-widest opacity-60 text-[var(--color-navy-deep)]">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Pair</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Setup</th>
                <th className="px-6 py-4">Result</th>
                <th className="px-6 py-4">P&L</th>
                <th className="px-6 py-4">Emotion</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {trades.map((trade) => (
                <tr key={trade.id} className="hover:bg-black/5 transition-colors">
                  <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] opacity-80">
                    {new Date(trade.entryDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-[var(--color-navy-deep)]">{trade.pair}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${
                      trade.direction === 'Long' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {trade.direction}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] opacity-80">{trade.setupType}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${
                      trade.status === 'Win' ? 'bg-green-100 text-green-700' : 
                      trade.status === 'Loss' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {trade.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-bold text-sm ${
                    trade.pnl > 0 ? 'text-green-600' : trade.pnl < 0 ? 'text-red-600' : 'text-[var(--color-navy-deep)]'
                  }`}>
                    {trade.pnl > 0 ? '+' : ''}{formatCurrency(trade.pnl)}
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] opacity-80">{trade.emotion}</td>
                  <td className="px-6 py-4 text-sm">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('Are you sure you want to delete this trade?')) {
                          deleteTrade(trade.id);
                        }
                      }}
                      className="p-2 text-[var(--color-navy-deep)] opacity-40 hover:opacity-100 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {trades.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-[var(--color-navy-deep)] opacity-50">
                    No trades logged yet. Start by adding your first trade.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Trade Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[var(--color-navy-deep)]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#F5EFE6] rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/50">
            <div className="p-6 border-b border-[var(--color-navy-deep)]/10 flex justify-between items-center sticky top-0 bg-[#F5EFE6] z-10">
              <h2 className="text-xl font-bold text-[var(--color-navy-deep)]">Log New Trade</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-[var(--color-navy-deep)] opacity-50 hover:opacity-100">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Pair</label>
                  <input {...register('pair', { required: true })} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="EURUSD" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Direction</label>
                  <select {...register('direction')} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white focus:ring-2 focus:ring-[var(--color-primary)]">
                    <option value="Long">Long</option>
                    <option value="Short">Short</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Entry Price</label>
                  <input type="number" step="0.00001" {...register('entryPrice', { required: true, valueAsNumber: true })} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Stop Loss</label>
                  <input type="number" step="0.00001" {...register('stopLoss', { required: true, valueAsNumber: true })} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Take Profit</label>
                  <input type="number" step="0.00001" {...register('takeProfit', { required: true, valueAsNumber: true })} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Lot Size</label>
                  <input type="number" step="0.01" {...register('lotSize', { required: true, valueAsNumber: true })} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Risk %</label>
                  <input type="number" step="0.1" {...register('riskPercentage', { required: true, valueAsNumber: true })} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Session</label>
                  <select {...register('session')} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white">
                    <option value="London">London</option>
                    <option value="New York">New York</option>
                    <option value="Asia">Asia</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Setup Type</label>
                  <input {...register('setupType')} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white" placeholder="Break & Retest" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Emotion</label>
                  <select {...register('emotion')} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white">
                    <option value="Calm">Calm</option>
                    <option value="Confident">Confident</option>
                    <option value="Anxious">Anxious</option>
                    <option value="Fearful">Fearful</option>
                    <option value="Greedy">Greedy</option>
                    <option value="Revenge">Revenge</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--color-navy-deep)] opacity-70">Notes</label>
                <textarea {...register('notes')} className="w-full p-3 rounded-xl border border-[var(--color-navy-deep)]/10 bg-white h-24" placeholder="What happened?" />
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-[var(--color-navy-deep)]/10">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-[var(--color-navy-deep)] hover:bg-black/5 rounded-xl font-medium transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-[var(--color-navy-deep)] text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">Save Trade</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Journal;
