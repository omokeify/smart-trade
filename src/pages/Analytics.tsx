import React from 'react';
import { useTrades } from '../context/TradeContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const Analytics = () => {
  const { trades } = useTrades();

  // Helper to group data
  const groupBy = (key: keyof any) => {
    return trades.reduce((acc: any, trade: any) => {
      const group = trade[key] || 'Unknown';
      if (!acc[group]) acc[group] = { name: group, value: 0, count: 0, wins: 0 };
      acc[group].value += trade.pnl;
      acc[group].count += 1;
      if (trade.status === 'Win') acc[group].wins += 1;
      return acc;
    }, {});
  };

  const sessionData = Object.values(groupBy('session'));
  const emotionData = Object.values(groupBy('emotion'));
  const setupData = Object.values(groupBy('setupType'));

  // Flippay palette colors
  const COLORS = ['#3B507D', '#2A4068', '#1B2E44', '#E8DDCA', '#64748b', '#94a3b8'];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[var(--color-navy-deep)]">Analytics</h1>
        <p className="opacity-60 mt-2 text-[var(--color-navy-deep)]">Deep dive into your trading behavior and performance.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Session Performance */}
        <div className="liquid-glass p-6 rounded-2xl border border-white/20">
          <h3 className="text-lg font-bold text-[var(--color-navy-deep)] mb-6">Performance by Session</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sessionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(27, 46, 68, 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#3B507D'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#3B507D'}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)'}} />
                <Bar dataKey="value" fill="var(--color-navy-mid)" radius={[4, 4, 0, 0]} name="PnL" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Emotion Distribution */}
        <div className="liquid-glass p-6 rounded-2xl border border-white/20">
          <h3 className="text-lg font-bold text-[var(--color-navy-deep)] mb-6">Emotional State Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emotionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="count"
                >
                  {emotionData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)'}} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Setup Performance */}
        <div className="liquid-glass p-6 rounded-2xl border border-white/20 lg:col-span-2">
          <h3 className="text-lg font-bold text-[var(--color-navy-deep)] mb-6">Win Rate by Setup</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={setupData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(27, 46, 68, 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#3B507D'}} />
                <YAxis axisLine={false} tickLine={false} unit="%" tick={{fill: '#3B507D'}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)'}} />
                <Bar dataKey="wins" fill="var(--color-primary)" radius={[4, 4, 0, 0]} name="Wins" stackId="a" />
                <Bar dataKey="count" fill="rgba(27, 46, 68, 0.1)" radius={[4, 4, 0, 0]} name="Total" stackId="b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
