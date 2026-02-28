import React from 'react';
import { Calendar as CalendarIcon, AlertTriangle, Clock } from 'lucide-react';

const Calendar = () => {
  // Mock data for economic calendar
  const events = [
    { id: 1, time: '08:30', currency: 'USD', impact: 'High', event: 'Non-Farm Payrolls', actual: '250K', forecast: '190K', previous: '180K' },
    { id: 2, time: '08:30', currency: 'USD', impact: 'High', event: 'Unemployment Rate', actual: '3.6%', forecast: '3.5%', previous: '3.5%' },
    { id: 3, time: '10:00', currency: 'USD', impact: 'Medium', event: 'ISM Manufacturing PMI', actual: '52.1', forecast: '51.0', previous: '50.9' },
    { id: 4, time: '14:00', currency: 'USD', impact: 'High', event: 'FOMC Meeting Minutes', actual: '-', forecast: '-', previous: '-' },
    { id: 5, time: '02:00', currency: 'GBP', impact: 'Medium', event: 'GDP m/m', actual: '0.2%', forecast: '0.1%', previous: '0.1%' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[var(--color-navy-deep)]">Economic Calendar</h1>
        <p className="opacity-60 mt-2 text-[var(--color-navy-deep)]">Stay ahead of high-impact market events.</p>
      </header>

      <div className="liquid-glass rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-black/5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-[var(--color-navy-deep)] opacity-60" />
            <h2 className="font-bold text-[var(--color-navy-deep)]">Today, {new Date().toLocaleDateString()}</h2>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full uppercase tracking-wider">High Impact Only</span>
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-black/5">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Time</th>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Cur</th>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Impact</th>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Event</th>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Actual</th>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Forecast</th>
              <th className="px-6 py-4 text-xs font-bold text-[var(--color-navy-deep)] uppercase tracking-widest opacity-60">Previous</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {events.map((event) => (
              <tr key={event.id} className="hover:bg-black/5 transition-colors">
                <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] opacity-80 font-mono">{event.time}</td>
                <td className="px-6 py-4 text-sm font-bold text-[var(--color-navy-deep)]">{event.currency}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${
                    event.impact === 'High' ? 'bg-red-100 text-red-700' : 
                    event.impact === 'Medium' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {event.impact}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] font-medium">{event.event}</td>
                <td className={`px-6 py-4 text-sm font-mono font-bold ${
                  event.actual !== '-' ? 'text-green-600' : 'text-[var(--color-navy-deep)] opacity-40'
                }`}>{event.actual}</td>
                <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] opacity-60 font-mono">{event.forecast}</td>
                <td className="px-6 py-4 text-sm text-[var(--color-navy-deep)] opacity-60 font-mono">{event.previous}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-2xl p-6 flex items-start gap-4">
        <div className="p-3 bg-[var(--color-primary)]/20 rounded-xl text-[var(--color-primary)]">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[var(--color-navy-deep)]">News Trading Rule</h3>
          <p className="text-[var(--color-navy-deep)] opacity-80 mt-1">
            Remember your plan: Do not open new positions 30 minutes before or after high-impact USD news.
            Volatility can slip your stops and ruin your R:R.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
