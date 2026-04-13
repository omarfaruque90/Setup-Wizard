import React, { useState, useEffect } from 'react';
import { 
  UserPlus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Mail, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Heart,
  MoreHorizontal,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Contact, Activity } from '../types';
import { useTheme } from '../lib/ThemeContext';
import { supabase } from '../lib/supabase';

const activities: Activity[] = [
  { id: '1', time: 'Today, 2:15 PM', content: 'Proposal #QES-922 opened for the 4th time. High engagement detected.', type: 'proposal' },
  { id: '2', time: 'Yesterday, 9:00 AM', content: 'Virtual Meeting: Quarterly Roadmap Sync with Julianne and Engineering Team.', type: 'meeting' },
  { id: '3', time: 'Oct 24, 2023', content: 'Email Sent: Re: New Subscription Models', type: 'email' },
];

export default function Contacts() {
  const { config } = useTheme();
  const primaryColor = config.primaryColor;
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [newLead, setNewLead] = useState({
    name: '',
    email: '',
    company: '',
    status: 'New'
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) {
        const formatted = data.map(c => ({
          ...c,
          initials: c.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
        }));
        setContacts(formatted);
        if (formatted.length > 0 && !selectedContact) {
          setSelectedContact(formatted[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching contacts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data, error } = await supabase
        .from('contacts')
        .insert([newLead])
        .select();

      if (error) throw error;
      
      if (data) {
        setIsModalOpen(false);
        setNewLead({ name: '', email: '', company: '', status: 'New' });
        fetchContacts();
      }
    } catch (err) {
      console.error('Error adding lead:', err);
      alert('Failed to add lead. Please check your Supabase connection.');
    }
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* List Section */}
      <section className="flex-1 overflow-y-auto px-8 py-8">
        {/* Action Bar */}
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-on-surface mb-1">Contact Intelligence</h1>
              <p className="text-sm text-on-surface-variant tracking-wide">{contacts.length} Records • Synchronized Just Now</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold px-6 py-3 rounded-xl transition-all active:scale-95 flex items-center gap-2"
              style={{ boxShadow: `0px 4px 20px ${primaryColor}4d` }}
            >
              <UserPlus className="w-5 h-5" />
              <span>ADD CONTACT</span>
            </button>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
              <input 
                className="w-full bg-surface-container-lowest border-none rounded-xl py-3 pl-12 pr-4 text-on-surface focus:ring-1 focus:ring-primary/40 placeholder:text-zinc-600 outline-none" 
                placeholder="Search contacts, companies, or tags..." 
                type="text"
              />
            </div>
            <button className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface px-4 py-3 rounded-xl flex items-center gap-2 transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">Filters</span>
            </button>
            <button className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface px-4 py-3 rounded-xl flex items-center gap-2 transition-colors">
              <ArrowUpDown className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">Sort</span>
            </button>
          </div>
        </div>

        {/* Table View */}
        <div className="bg-surface-container-low rounded-xl overflow-hidden border border-white/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-black">
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Organization</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-xs uppercase tracking-widest font-bold">Synchronizing with Supabase...</span>
                    </div>
                  </td>
                </tr>
              ) : contacts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-on-surface-variant">
                    <p className="text-sm">No contacts found. Add your first lead to get started.</p>
                  </td>
                </tr>
              ) : contacts.map((contact) => (
                <motion.tr 
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={cn(
                    "hover:bg-white/[0.03] transition-colors cursor-pointer group",
                    selectedContact?.id === contact.id && "bg-white/[0.02]"
                  )}
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      {contact.avatar ? (
                        <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary font-bold border border-secondary/20">
                          {contact.initials}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-bold text-on-surface">{contact.name}</div>
                        <div className="text-xs text-on-surface-variant">{contact.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter border",
                      contact.status === 'Qualified' ? "bg-primary/10 text-primary border-primary/20" :
                      contact.status === 'In-Progress' ? "bg-secondary/10 text-secondary border-secondary/20" :
                      "bg-white/10 text-zinc-400 border-white/10"
                    )}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm text-on-surface-variant">{contact.company}</td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"><Mail className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-error transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-between items-center text-xs font-bold tracking-widest text-on-surface-variant uppercase">
          <span>Showing 1-{contacts.length} of {contacts.length} contacts</span>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded bg-surface-container flex items-center justify-center hover:bg-surface-variant transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded bg-surface-container flex items-center justify-center hover:bg-surface-variant transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* Detail Sidebar */}
      <AnimatePresence mode="wait">
        {selectedContact && (
          <motion.aside 
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="w-96 bg-surface-container-low border-l border-white/5 flex flex-col h-full hidden xl:flex"
          >
            {/* Preview Header */}
            <div className="p-8 pb-4">
              <div className="flex justify-between items-start mb-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-surface-container-highest to-surface-bright flex items-center justify-center text-4xl font-black text-secondary border border-white/10 shadow-xl overflow-hidden">
                  {selectedContact.avatar ? (
                    <img src={selectedContact.avatar} alt={selectedContact.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-secondary">{selectedContact.initials}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-surface-container-highest rounded-lg text-on-surface-variant hover:text-white transition-all"><Heart className="w-5 h-5" /></button>
                  <button className="p-2 bg-surface-container-highest rounded-lg text-on-surface-variant hover:text-white transition-all"><MoreHorizontal className="w-5 h-5" /></button>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-on-surface tracking-tight">{selectedContact.name}</h2>
              <p className="text-primary font-medium text-sm mb-4">Executive • {selectedContact.company}</p>
              <div className="flex gap-2 mb-8">
                <button className="flex-1 bg-surface-container-highest text-on-surface font-bold py-2 rounded-lg text-xs uppercase tracking-widest hover:bg-surface-variant transition-all">Message</button>
                <button className="flex-1 bg-surface-container-highest text-on-surface font-bold py-2 rounded-lg text-xs uppercase tracking-widest hover:bg-surface-variant transition-all">Schedule</button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex px-8 gap-6 border-b border-white/5 mb-6">
              <button className="pb-3 text-[10px] font-black uppercase tracking-widest border-b-2 border-primary text-on-surface">Activity</button>
              <button className="pb-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Details</button>
              <button className="pb-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Notes</button>
            </div>

            {/* Activity Feed */}
            <div className="flex-1 overflow-y-auto px-8 space-y-6 pb-8">
              {activities.map((activity) => (
                <div key={activity.id} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10 last:before:bottom-auto last:before:h-2">
                  <div className={cn(
                    "absolute left-[-4px] top-1 w-2 h-2 rounded-full ring-4 ring-background",
                    activity.type === 'proposal' ? "bg-primary" : activity.type === 'meeting' ? "bg-secondary" : "bg-zinc-600"
                  )}></div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{activity.time}</div>
                  <div className="bg-surface-container-high rounded-lg p-4 shadow-lg border border-white/5">
                    <p className="text-sm text-on-surface leading-relaxed">{activity.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Stats */}
            <div className="p-8 bg-surface-container-highest/50 border-t border-white/5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container rounded-xl p-4 border border-white/5">
                  <div className="text-[9px] uppercase tracking-widest font-black text-on-surface-variant mb-1">Total Pipeline</div>
                  <div className="text-xl font-black text-primary tracking-tight">$42.5k</div>
                </div>
                <div className="bg-surface-container rounded-xl p-4 border border-white/5">
                  <div className="text-[9px] uppercase tracking-widest font-black text-on-surface-variant mb-1">Health Score</div>
                  <div className="text-xl font-black text-secondary tracking-tight">98%</div>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Add Lead Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-surface-container-low rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-xl font-bold text-on-surface tracking-tight">Initialize New Lead</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X className="w-5 h-5 text-on-surface-variant" />
                </button>
              </div>
              <form onSubmit={handleAddLead} className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">Full Legal Name</label>
                  <input 
                    required
                    value={newLead.name}
                    onChange={e => setNewLead({...newLead, name: e.target.value})}
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-3 px-4 text-on-surface focus:ring-1 focus:ring-primary/40 outline-none" 
                    placeholder="e.g. Sterling Cooper"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">Work Email</label>
                  <input 
                    required
                    type="email"
                    value={newLead.email}
                    onChange={e => setNewLead({...newLead, email: e.target.value})}
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-3 px-4 text-on-surface focus:ring-1 focus:ring-primary/40 outline-none" 
                    placeholder="executive@hq.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">Organization</label>
                  <input 
                    required
                    value={newLead.company}
                    onChange={e => setNewLead({...newLead, company: e.target.value})}
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-3 px-4 text-on-surface focus:ring-1 focus:ring-primary/40 outline-none" 
                    placeholder="e.g. Quantum Edge Systems"
                  />
                </div>
                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold py-4 rounded-xl shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] uppercase tracking-widest text-xs"
                  >
                    Activate Lead Profile
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
