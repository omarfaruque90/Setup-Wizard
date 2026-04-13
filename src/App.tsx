import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SetupWizard from './components/SetupWizard';
import Contacts from './components/Contacts';
import Pipeline from './components/Pipeline';
import { Screen } from './types';
import { ThemeProvider } from './lib/ThemeContext';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'setup':
        return <SetupWizard />;
      case 'contacts':
        return <Contacts />;
      case 'pipeline':
        return <Pipeline />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <Layout activeScreen={activeScreen} onScreenChange={setActiveScreen}>
        {renderScreen()}
      </Layout>
    </ThemeProvider>
  );
}
