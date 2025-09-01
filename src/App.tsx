import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import StaffManagement from './components/StaffManagement';
import HireStaff from './components/HireStaff';
import Billing from './components/Billing';
import Productivity from './components/Productivity';
import Support from './components/Support';
import HIPAACompliance from './components/HIPAACompliance';
import SecuritySettings from './components/SecuritySettings';
import Notifications from './components/Notifications';
import UserGroups from './components/UserGroups';
import Settings from './components/Settings';
import Navigation from './components/Navigation';
import CandidatePool from './components/CandidatePool';

type View = 'dashboard' | 'staff' | 'hire' | 'billing' | 'productivity' | 'support' | 'hipaa' | 'security' | 'notifications' | 'user-groups' | 'settings' | 'candidates';

interface User {
  name: string;
  email: string;
  company: string;
}

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [user, setUser] = useState<User>({
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@medcare.com',
    company: 'MedCare Family Practice'
  });

  const handleLogout = () => {
    // For now, just reset to dashboard since we removed login
    setCurrentView('dashboard');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={user} onNavigate={setCurrentView} />;
      case 'staff':
        return <StaffManagement onNavigate={setCurrentView} />;
      case 'hire':
        return <HireStaff onNavigate={setCurrentView} />;
      case 'billing':
        return <Billing onNavigate={setCurrentView} />;
      case 'productivity':
        return <Productivity onNavigate={setCurrentView} />;
      case 'support':
        return <Support onNavigate={setCurrentView} />;
      case 'hipaa':
        return <HIPAACompliance onNavigate={setCurrentView} />;
      case 'security':
        return <SecuritySettings onNavigate={setCurrentView} />;
      case 'notifications':
        return <Notifications onNavigate={setCurrentView} />;
      case 'user-groups':
        return <UserGroups onNavigate={setCurrentView} />;
      case 'settings':
        return <Settings onNavigate={setCurrentView} />;
      case 'candidates':
        return <CandidatePool onNavigate={setCurrentView} />;
      default:
        return <Dashboard user={user} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        user={user} 
        currentView={currentView} 
        onNavigate={setCurrentView}
        onLogout={handleLogout}
      />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;