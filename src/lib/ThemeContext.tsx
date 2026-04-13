import React, { createContext, useContext, useState, useEffect } from 'react';

interface ThemeConfig {
  businessName: string;
  logoUrl: string;
  primaryColor: string;
}

interface ThemeContextType {
  config: ThemeConfig;
  updateConfig: (newConfig: Partial<ThemeConfig>) => void;
}

const defaultConfig: ThemeConfig = {
  businessName: 'Midnight Executive',
  logoUrl: '',
  primaryColor: '#4edea3',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<ThemeConfig>(() => {
    const saved = localStorage.getItem('crm-theme-config');
    return saved ? JSON.parse(saved) : defaultConfig;
  });

  useEffect(() => {
    localStorage.setItem('crm-theme-config', JSON.stringify(config));
    
    // Update CSS variables
    document.documentElement.style.setProperty('--primary', config.primaryColor);
    
    // Generate a darker version for container (simplified)
    // In a real app, we'd use a color library to darken it
    document.documentElement.style.setProperty('--primary-container', config.primaryColor + 'cc');
  }, [config]);

  const updateConfig = (newConfig: Partial<ThemeConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  return (
    <ThemeContext.Provider value={{ config, updateConfig }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
