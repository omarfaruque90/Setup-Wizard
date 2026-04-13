import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  BarChart3, 
  HelpCircle, 
  LogOut, 
  Bell,
  Search
} from 'lucide-react';
import { Screen } from '../types';
import { cn } from '../lib/utils';
import { useTheme } from '../lib/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function Layout({ children, activeScreen, onScreenChange }: LayoutProps) {
  const { config } = useTheme();
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'setup', label: 'Setup', icon: Settings },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'pipeline', label: 'Pipeline', icon: BarChart3 },
  ] as const;

  return (
    <div className="flex min-h-screen bg-background text-on-surface font-sans selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#1c1c1c] border-r border-white/5 fixed h-screen z-40 shadow-[10px_0px_40px_rgba(0,0,0,0.2)]">
        <div className="px-6 py-8 mb-4 border-b border-white/5">
          <div className="flex items-center gap-3 mb-4">
            {config.logoUrl ? (
              <img src={config.logoUrl} alt="Logo" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-primary" />
              </div>
            )}
            <h1 className="text-primary font-bold uppercase tracking-widest text-sm truncate">{config.businessName}</h1>
          </div>
          <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em]">Premium Tier</p>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={cn(
                "w-full flex items-center px-6 py-4 transition-all duration-300 ease-in-out group",
                activeScreen === item.id 
                  ? "bg-white/10 text-primary border-r-4 border-primary" 
                  : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
              )}
            >
              <item.icon className={cn("mr-4 w-5 h-5", activeScreen === item.id ? "text-primary" : "text-zinc-500 group-hover:text-zinc-300")} />
              <span className="text-sm uppercase tracking-widest font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-6 py-6 mt-auto space-y-1 border-t border-white/5">
          <button className="w-full flex items-center py-3 text-zinc-400 hover:text-zinc-200 transition-colors group">
            <HelpCircle className="mr-4 w-5 h-5 text-zinc-500 group-hover:text-zinc-300" />
            <span className="text-sm uppercase tracking-widest font-medium">Support</span>
          </button>
          <button className="w-full flex items-center py-3 text-zinc-400 hover:text-zinc-200 transition-colors group">
            <LogOut className="mr-4 w-5 h-5 text-zinc-500 group-hover:text-zinc-300" />
            <span className="text-sm uppercase tracking-widest font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-background border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-30 shadow-[0px_4px_20px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              {config.logoUrl && <img src={config.logoUrl} alt="Logo" className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />}
              <span className="text-xl font-black tracking-tighter text-primary">{config.businessName} CRM</span>
            </div>
            <nav className="hidden lg:flex items-center space-x-6 text-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onScreenChange(item.id)}
                  className={cn(
                    "transition-colors tracking-tight",
                    activeScreen === item.id ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-white/5 rounded-full px-4 py-1.5 border border-white/10">
              <Search className="text-zinc-400 w-4 h-4 mr-2" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none text-sm focus:ring-0 text-on-surface p-0 w-32 lg:w-48 placeholder-zinc-500"
              />
            </div>
            <button className="p-2 text-zinc-400 hover:bg-white/5 transition-all duration-300 rounded-full active:scale-95">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-zinc-400 hover:bg-white/5 transition-all duration-300 rounded-full active:scale-95">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full border border-white/10 ml-2 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100" 
                alt="Profile"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 relative overflow-hidden">
          {children}
          
          {/* Background Cinematic Glows */}
          <div className="fixed top-0 right-0 w-1/3 h-1/3 bg-secondary/5 blur-[120px] pointer-events-none -z-10"></div>
          <div className="fixed bottom-0 left-0 w-1/4 h-1/4 bg-primary/5 blur-[100px] pointer-events-none -z-10"></div>
        </main>
      </div>
    </div>
  );
}
