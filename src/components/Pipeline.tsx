import React, { useState, useEffect } from 'react';
import { 
  Filter, 
  Plus, 
  Search, 
  MoreHorizontal, 
  DollarSign, 
  Clock, 
  CheckCircle,
  Bolt
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Deal } from '../types';
import { useTheme } from '../lib/ThemeContext';
import { supabase } from '../lib/supabase';

const stages = [
  { id: 'Leads', label: 'Leads', color: 'bg-zinc-500' },
  { id: 'Qualified', label: 'Qualified', color: 'bg-secondary' },
  { id: 'Proposal', label: 'Proposal', color: 'bg-primary' },
  { id: 'Closed Won', label: 'Closed Won', color: 'bg-emerald-400' },
] as const;

export default function Pipeline() {
  const { config } = useTheme();
  const primaryColor = config.primaryColor;
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('deals')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setDeals(data);
    } catch (err) {
      console.error('Error fetching deals:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getStageStats = (stageId: string) => {
    const stageDeals = deals.filter(d => d.stage === stageId);
    const totalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
    return {
      count: stageDeals.length,
      value: new Intl.NumberFormat('en-US', { 
        style: 'currency', 
        currency: 'USD', 
        notation: 'compact',
        maximumFractionDigits: 1 
      }).format(totalValue)
    };
  };

  const totalWeightedValue = deals.reduce((sum, d) => sum + (d.value * (d.probability / 100)), 0);

  return (
    <div className="p-8 h-full flex flex-col cinematic-glow">
      {/* Header Info */}
      <div className="flex justify-between items-end mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-4xl font-black tracking-tight text-on-surface mb-2">Global Sales Pipeline</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-primary text-xl font-bold tracking-tighter">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(totalWeightedValue)}
              </span>
              <span className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">Total Weighted Value</span>
            </div>
            <div className="w-px h-4 bg-white/10"></div>
            <div className="flex items-center gap-2">
              <span className="text-secondary text-xl font-bold tracking-tighter">{deals.length}</span>
              <span className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">Active Deals</span>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-4">
          <button className="px-6 py-2.5 rounded-xl border border-outline-variant/20 hover:bg-surface-container-highest transition-all duration-300 font-label text-xs uppercase tracking-widest text-on-surface flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold transition-all hover:shadow-[0_0_20px_rgba(78,222,163,0.3)] active:scale-95 duration-200 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create New Deal
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 flex-1 overflow-hidden">
        {stages.map((stage) => {
          const stats = getStageStats(stage.id);
          return (
            <div key={stage.id} className="flex flex-col h-full bg-surface-container-low/40 rounded-xl p-4 border border-white/5">
              <div className="flex justify-between items-center mb-6 px-2">
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", stage.color)}></div>
                  <h3 className="font-label text-xs uppercase tracking-widest font-bold text-on-surface">{stage.label}</h3>
                  <span className="bg-surface-container-highest px-2 py-0.5 rounded text-[10px] text-zinc-400">{stats.count}</span>
                </div>
                <span className="text-zinc-600 font-bold text-xs">{stats.value}</span>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
                {isLoading ? (
                  <div className="h-32 flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : deals.filter(d => d.stage === stage.id).map((deal) => (
                  <motion.div 
                    key={deal.id}
                    whileHover={{ y: -4 }}
                    className={cn(
                      "group bg-surface-container-high rounded-xl p-5 border border-transparent hover:border-primary/20 transition-all duration-300 shadow-lg cursor-grab active:cursor-grabbing",
                      stage.id === 'Qualified' && "border-l-4 border-l-emerald-500"
                    )}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className={cn(
                        "text-[10px] font-label uppercase tracking-widest px-2 py-0.5 rounded",
                        deal.priority === 'High Priority' ? "bg-primary/10 text-primary" :
                        deal.priority === 'Warm' ? "bg-orange-500/10 text-orange-400" :
                        deal.priority === 'Sent - Follow-up' ? "bg-primary/20 text-primary" :
                        deal.priority === 'Finalized' ? "text-emerald-400" : "bg-secondary/10 text-secondary"
                      )}>
                        {deal.priority === 'Finalized' && <CheckCircle className="w-3 h-3 inline mr-1" />}
                        {deal.priority}
                      </span>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4 text-zinc-500" />
                      </button>
                    </div>

                    <h4 className="text-on-surface font-bold text-lg leading-tight mb-1">{deal.title}</h4>
                    <p className="text-on-surface-variant text-xs mb-4">{deal.company}</p>

                    {stage.id === 'Proposal' && (
                      <div className="bg-surface-container-lowest rounded-lg p-3 mb-4 flex items-center justify-between">
                        <span className="text-[10px] text-zinc-500 font-label uppercase tracking-widest">Confidence</span>
                        <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${deal.probability}%`, boxShadow: `0 0 10px ${primaryColor}80` }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-primary">{deal.probability}%</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-4 border-t border-white/5">
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(deal.value)}</span>
                      </div>
                      {deal.assigneeAvatar && (
                        <img src={deal.assigneeAvatar} alt="Assignee" className="w-6 h-6 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                      )}
                    </div>
                  </motion.div>
                ))}
                
                {/* Placeholder Dropzone */}
                <div className="border-2 border-dashed border-white/5 rounded-xl h-32 flex items-center justify-center group hover:bg-white/5 transition-all cursor-pointer">
                  <Plus className="w-8 h-8 text-zinc-800 group-hover:text-zinc-600 transition-colors" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center z-50"
        style={{ boxShadow: `0px 10px 40px ${primaryColor}4d` }}
      >
        <Bolt className="w-8 h-8 fill-on-primary" />
      </motion.button>
    </div>
  );
}
