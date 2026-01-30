import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import JobListings from './pages/JobListings';
import JobDetails from './pages/JobDetails';
import DashboardCandidate from './pages/DashboardCandidate';
import DashboardEmployer from './pages/DashboardEmployer';
import DashboardAdmin from './pages/DashboardAdmin';
import HelpCenter from './pages/HelpCenter';
import { ViewState } from './types';
import { LanguageProvider } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [currentJobId, setCurrentJobId] = useState<string | undefined>(undefined);

  // Simple Router Function
  const navigate = (page: ViewState, id?: string) => {
    window.scrollTo(0, 0); // Reset scroll on navigation
    if (id) setCurrentJobId(id);
    setCurrentView(page);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return <Home onNavigate={navigate} />;
      case 'JOBS':
        return <JobListings onNavigate={navigate} />;
      case 'JOB_DETAIL':
        return <JobDetails jobId={currentJobId || '1'} onNavigate={navigate} />;
      case 'DASHBOARD_CANDIDATE':
        return <DashboardCandidate />;
      case 'DASHBOARD_EMPLOYER':
        return <DashboardEmployer />;
      case 'DASHBOARD_ADMIN':
        return <DashboardAdmin />;
      case 'HELP_CENTER':
        return <HelpCenter />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <Layout activeTab={currentView} onNavigate={navigate}>
      {renderContent()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;