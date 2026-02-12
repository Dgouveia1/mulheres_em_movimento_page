import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import SplashScreen from './components/SplashScreen';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <>
      {currentView === AppView.LANDING ? (
        <LandingPage onEnterApp={() => setCurrentView(AppView.DASHBOARD)} />
      ) : (
        <Dashboard onLogout={() => setCurrentView(AppView.LANDING)} />
      )}
    </>
  );
};

export default App;