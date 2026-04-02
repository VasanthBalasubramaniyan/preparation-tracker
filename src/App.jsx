import React, { useState } from 'react';
import Layout from './components/Layout';
import DashboardView from './components/DashboardView';
import TopicView from './components/TopicView';
import PlannerView from './components/PlannerView';
import AchievementsView from './components/AchievementsView';
import { useTrackerState } from './hooks/useTrackerState';
import { Toaster } from 'react-hot-toast';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Hydrate root state + context
  useTrackerState();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'planner':
        return <PlannerView />;
      case 'achievements':
        return <AchievementsView />;
      case 'python':
      case 'mysql':
      case 'bigdata':
      case 'aws':
        return <TopicView sectionId={currentView} />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <>
      <Toaster position="bottom-right" />
      <Layout currentView={currentView} setCurrentView={setCurrentView}>
        {renderView()}
      </Layout>
    </>
  );
}

export default App;
