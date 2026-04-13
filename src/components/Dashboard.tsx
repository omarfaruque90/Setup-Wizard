import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { TrendingUp, Plus, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../lib/ThemeContext';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 700 },
];

const conversionData = [
  { day: 'MON', value: 40, color: 'bg-zinc-600' },
  { day: 'TUE', value: 65, color: 'bg-zinc-600' },
  { day: 'WED', value: 90, color: 'bg-primary' },
  { day: 'THU', value: 55, color: 'bg-zinc-600' },
  { day: 'FRI', value: 75, color: 'bg-zinc-600' },
];

const recentLeads = [
  { id: 1, name: 'Alexander Sterling', email: 'alex@sterling-vanguard.com', company: 'Sterling Vanguard', stage: 'Negotiation', probability: 75, initials: 'AS', color: 'bg-secondary-container' },
  { id: 2, name: 'Marcus Laurent', email: 'laurent@luxe-holdings.co', company: 'Luxe Holdings', stage: 'Initial Meeting', probability: 30, initials: 'ML', color: 'bg-primary-container' },
  { id: 3, name: 'Elena Wright', email: 'elena@wright-tech.io', company: 'Wright Technologies', stage: 'Proposal Sent', probability: 90, initials: 'EW', color: 'bg-zinc-700' },
];

export default function Dashboard() {
  const { config } = useTheme();
  const primaryColor = config.primaryColor;

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-black tracking-tighter text-on-surface mb-1">Portfolio Insights</h2>
          <p className="text-on-surface-variant text-sm tracking-wide">Real-time surveillance of your executive network.</p>
        </motion.div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-gradient-to-br from-primary to-primary-container rounded-xl text-on-primary font-bold shadow-[0px_0px_20px_rgba(78,222,163,0.3)] hover:shadow-[0px_0px_30px_rgba(78,222,163,0.5)] transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Lead</span>
        </motion.button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Sales Forecast */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="col-span-12 lg:col-span-8 glass-card rounded-xl p-8 relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Revenue Projection</p>
              <h3 className="text-2xl font-bold tracking-tight text-on-surface">Sales Forecast</h3>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] text-zinc-400 font-bold">MONTHLY</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-[10px] text-primary font-bold">ANNUAL</span>
            </div>
          </div>

          <div className="h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={primaryColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={primaryColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1c1c', border: '1px solid #ffffff10', borderRadius: '8px' }}
                  itemStyle={{ color: primaryColor }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke={primaryColor} 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pipeline Value */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-12 lg:col-span-4 bg-gradient-to-br from-[#1c1c1c] to-[#131313] rounded-xl p-8 border border-white/5 shadow-2xl flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700"></div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold mb-6">Total Pipeline Value</p>
            <h4 className="text-6xl font-black tracking-tighter text-on-surface">$4.2M</h4>
            <div className="mt-4 flex items-center gap-2 text-primary">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-bold">+12.4% from last quarter</span>
            </div>
          </div>
          <div className="pt-8">
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 mb-2 uppercase tracking-widest">
              <span>Quota Progress</span>
              <span>84%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(78,222,163,0.5)]" style={{ width: '84%' }}></div>
            </div>
          </div>
        </motion.div>

        {/* Lead Conversion */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="col-span-12 lg:col-span-4 glass-card rounded-xl p-8"
        >
          <div className="mb-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">Efficiency Metrics</p>
            <h3 className="text-xl font-bold tracking-tight text-on-surface">Lead Conversion</h3>
          </div>
          <div className="h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1c1c1c', border: '1px solid #ffffff10', borderRadius: '8px' }}
                />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 10, fontWeight: 700 }}
                  dy={10}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {conversionData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color === 'bg-primary' ? primaryColor : '#3f3f46'} 
                      className={entry.color === 'bg-primary' ? "drop-shadow-[0_0_8px_rgba(78,222,163,0.5)]" : ""}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Leads */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="col-span-12 lg:col-span-8 glass-card rounded-xl overflow-hidden flex flex-col"
        >
          <div className="p-8 border-b border-white/5 flex justify-between items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-1">Operational Flow</p>
              <h3 className="text-xl font-bold tracking-tight text-on-surface">Recent Leads</h3>
            </div>
            <button className="text-xs font-bold text-primary hover:underline">View All Leads</button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[10px] uppercase tracking-widest text-zinc-500 border-b border-white/5">
                  <th className="px-8 py-4 font-bold">Lead Contact</th>
                  <th className="px-8 py-4 font-bold">Company</th>
                  <th className="px-8 py-4 font-bold">Stage</th>
                  <th className="px-8 py-4 font-bold">Probability</th>
                  <th className="px-8 py-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="group hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-on-surface font-bold text-[10px]", lead.color)}>
                          {lead.initials}
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{lead.name}</p>
                          <p className="text-[10px] text-zinc-500">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-zinc-400">{lead.company}</td>
                    <td className="px-8 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter",
                        lead.stage === 'Negotiation' ? "bg-primary/10 text-primary" : 
                        lead.stage === 'Initial Meeting' ? "bg-secondary/10 text-secondary" : "bg-zinc-800 text-zinc-400"
                      )}>
                        {lead.stage}
                      </span>
                    </td>
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full", lead.probability > 50 ? "bg-primary" : "bg-secondary")} 
                            style={{ width: `${lead.probability}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-bold text-zinc-400">{lead.probability}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-right">
                      <button className="p-2 text-zinc-500 hover:text-on-surface transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
