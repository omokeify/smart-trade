import React from 'react';
import { useTrades } from '../context/TradeContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Target, Activity, Plus } from 'lucide-react';
import { formatCurrency } from '../utils';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, trend, icon: Icon, colorClass }: any) => (
  <div className={`p-6 rounded-2xl ${colorClass} text-white shadow-lg`}>
    <div className="flex justify-between items-start mb-4">
      <span className="text-xs font-bold opacity-60 uppercase tracking-wider">{title}</span>
      <Icon className="w-6 h-6 opacity-60" />
    </div>
    <div className="text-2xl font-bold mb-1">{value}</div>
    {trend !== undefined && (
      <div className="text-xs opacity-50">
        {trend > 0 ? '+' : ''}{trend}% from last month
      </div>
    )}
  </div>
);

const Dashboard = () => {
  const { trades } = useTrades();

  // Calculate stats
  const totalTrades = trades.length;
  const wins = trades.filter(t => t.status === 'Win').length;
  const winRate = totalTrades > 0 ? ((wins / totalTrades) * 100).toFixed(1) : 0;
  const totalPnL = trades.reduce((acc, t) => acc + (t.pnl || 0), 0);
  
  // Mock data for chart if no trades
  const chartData = trades.length > 0 
    ? trades.reduce((acc: any[], t, i) => {
        const prevPnl = acc.length > 0 ? acc[acc.length - 1].pnl : 0;
        acc.push({ name: `Trade ${i+1}`, pnl: prevPnl + t.pnl });
        return acc;
      }, [])
    : [
        { name: 'Jan', pnl: 1000 },
        { name: 'Feb', pnl: 1500 },
        { name: 'Mar', pnl: 1200 },
        { name: 'Apr', pnl: 2000 },
        { name: 'May', pnl: 1800 },
        { name: 'Jun', pnl: 2500 },
      ];

  return (
    <div className="space-y-8">
      <header className="sticky top-0 z-10 flex justify-between items-center backdrop-blur-md py-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-navy-deep)]">Dashboard</h2>
          <p className="opacity-60 text-sm text-[var(--color-navy-deep)]">Welcome back, trading operations are active.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full border border-black/5">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-sm font-medium text-[var(--color-navy-deep)]">Market Open</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Portfolio Card */}
        <div className="lg:col-span-2 liquid-glass p-8 rounded-2xl border border-white/20">
          <div className="flex justify-between items-start mb-10">
            <div>
              <span className="text-sm font-semibold opacity-60 uppercase tracking-wider text-[var(--color-navy-deep)]">Total P&L</span>
              <div className="text-5xl font-bold mt-2 text-[var(--color-navy-deep)]">{formatCurrency(totalPnL)}</div>
              <div className="flex items-center gap-2 text-green-600 font-medium text-sm mt-2">
                <TrendingUp className="w-4 h-4" />
                <span>+12.5% all time</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Link to="/journal" className="bg-[var(--color-navy-deep)] text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Log Trade
              </Link>
            </div>
          </div>
          
          {/* Chart */}
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-navy-mid)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-navy-mid)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(27, 46, 68, 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#3B507D', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#3B507D', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)', backgroundColor: 'rgba(255, 255, 255, 0.9)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="pnl" 
                  stroke="var(--color-navy-deep)" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPnl)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4">
          <StatCard 
            title="Win Rate" 
            value={`${winRate}%`} 
            trend={2.1} 
            icon={Target} 
            colorClass="bg-[var(--color-navy-deep)]" 
          />
          <StatCard 
            title="Total Trades" 
            value={totalTrades} 
            trend={5} 
            icon={Activity} 
            colorClass="bg-[var(--color-navy-mid)]" 
          />
          <StatCard 
            title="Avg R:R" 
            value="1:2.5" 
            trend={0} 
            icon={TrendingDown} 
            colorClass="bg-[var(--color-primary)]" 
          />
        </div>
      </div>

      <div className="liquid-glass rounded-2xl overflow-hidden">
        <div className="p-6 flex justify-between items-center border-b border-black/5">
          <h3 className="text-xl font-bold text-[var(--color-navy-deep)]">Recent Trades</h3>
          <Link to="/journal" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/5 text-xs font-bold uppercase tracking-widest opacity-60 text-[var(--color-navy-deep)]">
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Pair</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">P&L</th>
                <th className="px-6 py-4 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {trades.slice(0, 5).map((trade) => (
                <tr key={trade.id} className="hover:bg-black/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${trade.status === 'Win' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {trade.status === 'Win' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-[var(--color-navy-deep)]">{trade.pair}</div>
                    <div className="text-xs opacity-50 text-[var(--color-navy-deep)]">{trade.session}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-md bg-[var(--color-navy-mid)]/10 text-[10px] font-bold uppercase text-[var(--color-navy-deep)]">
                      {trade.direction}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`font-bold ${trade.pnl > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {trade.pnl > 0 ? '+' : ''}{formatCurrency(trade.pnl)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm opacity-60 text-[var(--color-navy-deep)]">
                    {new Date(trade.entryDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {trades.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[var(--color-navy-deep)] opacity-50">
                    No trades logged yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
