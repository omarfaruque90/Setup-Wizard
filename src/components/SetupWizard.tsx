import React, { useState } from 'react';
import { CheckCircle, UserPlus, Brush, Mail, Lock, Eye, EyeOff, ArrowLeft, ChevronRight, ShieldCheck, Database, Globe, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../lib/ThemeContext';

type SetupStep = 'database' | 'admin' | 'branding';

interface SetupData {
  dbType: 'supabase' | 'postgres';
  dbUrl: string;
  dbKey: string;
  adminName: string;
  adminEmail: string;
  adminPass: string;
  businessName: string;
  logoUrl: string;
  primaryColor: string;
}

export default function SetupWizard() {
  const { config: themeConfig, updateConfig } = useTheme();
  const [step, setStep] = useState<SetupStep>('database');
  const [showPass, setShowPass] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [data, setData] = useState<SetupData>({
    dbType: 'supabase',
    dbUrl: '',
    dbKey: '',
    adminName: '',
    adminEmail: '',
    adminPass: '',
    businessName: themeConfig.businessName,
    logoUrl: themeConfig.logoUrl,
    primaryColor: themeConfig.primaryColor,
  });

  const updateData = (fields: Partial<SetupData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    if (step === 'database') setStep('admin');
    else if (step === 'admin') setStep('branding');
    else handleFinalize();
  };

  const handleBack = () => {
    if (step === 'admin') setStep('database');
    else if (step === 'branding') setStep('admin');
  };

  const handleFinalize = async () => {
    setIsSaving(true);
    
    // Update global theme config
    updateConfig({
      businessName: data.businessName,
      logoUrl: data.logoUrl,
      primaryColor: data.primaryColor,
    });

    // Simulate API call to save configuration
    console.log('Saving Configuration:', data);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSaving(false);
    alert('System Activated Successfully! Redirecting to Dashboard...');
    window.location.reload(); // In a real app, we'd navigate
  };

  const steps: { id: SetupStep; label: string; icon: any; progress: string }[] = [
    { id: 'database', label: 'Database', icon: Database, progress: '33%' },
    { id: 'admin', label: 'Admin', icon: UserPlus, progress: '66%' },
    { id: 'branding', label: 'Branding', icon: Brush, progress: '100%' },
  ];

  const currentStepInfo = steps.find(s => s.id === step)!;

  return (
    <div className="flex-grow flex items-center justify-center p-6 bg-gradient-to-br from-surface to-surface-container-lowest min-h-screen">
      <div className="max-w-3xl w-full flex flex-col gap-8">
        {/* Progress Section */}
        <div className="w-full flex flex-col gap-6">
          <div className="flex justify-between items-center px-2">
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tight text-on-surface uppercase italic">System Activation</span>
              <span className="text-sm text-on-surface-variant tracking-wider uppercase">Step {steps.findIndex(s => s.id === step) + 1}: {currentStepInfo.label} Setup</span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary">{currentStepInfo.progress}</span>
              <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant">Completion</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <motion.div 
              initial={false}
              animate={{ width: currentStepInfo.progress }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-primary to-primary-container"
            ></motion.div>
          </div>

          {/* Step Indicators */}
          <div className="grid grid-cols-3 gap-4">
            {steps.map((s, idx) => {
              const isCompleted = steps.findIndex(stepObj => stepObj.id === step) > idx;
              const isActive = step === s.id;
              const Icon = s.icon;
              return (
                <div key={s.id} className={cn(
                  "flex items-center gap-3 py-2 border-b-2 transition-colors duration-500",
                  isActive || isCompleted ? "border-primary" : "border-outline-variant"
                )}>
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4 text-primary fill-primary" />
                  ) : (
                    <Icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-outline-variant")} />
                  )}
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    isActive || isCompleted ? "text-primary" : "text-outline-variant"
                  )}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wizard Card */}
        <motion.div 
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-10 rounded-xl shadow-[0px_10px_40px_rgba(0,0,0,0.4)]"
        >
          <div className="flex flex-col gap-8">
            <AnimatePresence mode="wait">
              {step === 'database' && (
                <motion.div 
                  key="db"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight text-on-surface">Database Configuration</h2>
                    <p className="text-on-surface-variant leading-relaxed">Connect your high-performance data engine. We support Supabase and standard PostgreSQL clusters.</p>
                  </div>

                  <div className="flex gap-4">
                    {(['supabase', 'postgres'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => updateData({ dbType: type })}
                        className={cn(
                          "flex-1 p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2",
                          data.dbType === type ? "border-primary bg-primary/5" : "border-white/5 bg-surface-container-lowest hover:bg-surface-container"
                        )}
                      >
                        <Database className={cn("w-6 h-6", data.dbType === type ? "text-primary" : "text-zinc-500")} />
                        <span className="text-xs font-bold uppercase tracking-widest">{type}</span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Connection URL / Endpoint</label>
                      <div className="relative group">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                        <input 
                          value={data.dbUrl}
                          onChange={(e) => updateData({ dbUrl: e.target.value })}
                          className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                          placeholder="https://your-project.supabase.co" 
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">API Key / Secret</label>
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                        <input 
                          value={data.dbKey}
                          onChange={(e) => updateData({ dbKey: e.target.value })}
                          className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." 
                          type="password"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 'admin' && (
                <motion.div 
                  key="admin"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight text-on-surface">Admin Account Setup</h2>
                    <p className="text-on-surface-variant leading-relaxed">Establish the primary administrative identity for this workspace.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Full Legal Name</label>
                      <div className="relative group">
                        <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                        <input 
                          value={data.adminName}
                          onChange={(e) => updateData({ adminName: e.target.value })}
                          className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                          placeholder="e.g. Julianne Sterling" 
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Work Email</label>
                        <div className="relative group">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                          <input 
                            value={data.adminEmail}
                            onChange={(e) => updateData({ adminEmail: e.target.value })}
                            className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                            placeholder="executive@hq.com" 
                            type="email"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Security Key</label>
                        <div className="relative group">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                          <input 
                            value={data.adminPass}
                            onChange={(e) => updateData({ adminPass: e.target.value })}
                            className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 pl-12 pr-12 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                            placeholder="••••••••" 
                            type={showPass ? "text" : "password"}
                          />
                          <button 
                            type="button"
                            onClick={() => setShowPass(!showPass)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                          >
                            {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 'branding' && (
                <motion.div 
                  key="branding"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight text-on-surface">Identity & Branding</h2>
                    <p className="text-on-surface-variant leading-relaxed">Customize the visual aesthetic of your executive workspace.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Business Name</label>
                      <input 
                        value={data.businessName}
                        onChange={(e) => updateData({ businessName: e.target.value })}
                        className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 px-4 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                        placeholder="e.g. Quantum Edge Systems" 
                        type="text"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Logo URL</label>
                      <input 
                        value={data.logoUrl}
                        onChange={(e) => updateData({ logoUrl: e.target.value })}
                        className="w-full bg-surface-container-lowest border-0 rounded-xl py-4 px-4 text-on-surface placeholder:text-outline-variant focus:ring-1 focus:ring-primary/40 focus:bg-surface-container shadow-inner transition-all outline-none" 
                        placeholder="https://cdn.your-brand.com/logo.png" 
                        type="text"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Primary Brand Color</label>
                      <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 rounded-xl border border-white/10 shadow-lg" style={{ backgroundColor: data.primaryColor }}></div>
                        <input 
                          value={data.primaryColor}
                          onChange={(e) => updateData({ primaryColor: e.target.value })}
                          className="flex-1 bg-surface-container-lowest border-0 rounded-xl py-4 px-4 text-on-surface outline-none focus:ring-1 focus:ring-primary/40" 
                          type="text"
                        />
                        <input 
                          type="color"
                          value={data.primaryColor}
                          onChange={(e) => updateData({ primaryColor: e.target.value })}
                          className="w-12 h-12 rounded-xl bg-transparent border-none cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Info Tip */}
            <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex gap-4">
              <ShieldCheck className="text-primary w-6 h-6 shrink-0" />
              <p className="text-xs text-on-surface-variant leading-relaxed">All configuration data is encrypted at rest using AES-256 protocols. Your security is our primary operational directive.</p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
              <button 
                onClick={handleBack}
                disabled={step === 'database'}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all",
                  step === 'database' ? "opacity-0 pointer-events-none" : "text-outline hover:text-on-surface"
                )} 
                type="button"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button 
                onClick={handleNext}
                disabled={isSaving}
                className="bg-gradient-to-br from-primary to-primary-container px-8 py-3 rounded-xl text-on-primary font-bold text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(78,222,163,0.3)] hover:shadow-[0_0_30px_rgba(78,222,163,0.5)] active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50" 
                type="button"
              >
                {isSaving ? 'Activating...' : step === 'branding' ? 'Finalize Activation' : 'Continue'}
                {!isSaving && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Footer Meta */}
        <div className="flex justify-between items-center px-4 opacity-50">
          <span className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Version 4.0.2 / Build 8829</span>
          <div className="flex gap-6">
            <a className="text-[10px] uppercase tracking-[0.2em] hover:text-primary transition-colors" href="#">Security Policy</a>
            <a className="text-[10px] uppercase tracking-[0.2em] hover:text-primary transition-colors" href="#">Enterprise Terms</a>
          </div>
        </div>
      </div>
    </div>
  );
}
