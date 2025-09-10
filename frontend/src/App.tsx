import React, { useState } from 'react';
import Navigation from './components/Navigation';
import InventoryScreen from './components/screens/InventoryScreen';
import WorkflowScreen from './components/screens/WorkflowScreen';
import InsightsScreen from './components/screens/InsightsScreen';
import SettingsScreen from './components/screens/SettingsScreen';

function App() {
  const [activeTab, setActiveTab] = useState('inventory');

  const renderScreen = () => {
    switch (activeTab) {
      case 'inventory':
        return <InventoryScreen />;
      case 'workflows':
        return <WorkflowScreen />;
      case 'insights':
        return <InsightsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <InventoryScreen />;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f6fa',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      {renderScreen()}
    </div>
  );
}

export default App;