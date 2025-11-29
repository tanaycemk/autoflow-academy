import React, { useState } from 'react';
import { ViewState } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import BasicsView from './views/BasicsView';
import WorkflowBuilder from './views/WorkflowBuilder';
import JobAutomator from './views/JobAutomator';
import BestPractices from './views/BestPractices';
import { Menu } from 'lucide-react';

export default function App() {
  const [currentView, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard setView={setView} />;
      case ViewState.BASICS:
        return <BasicsView mode={ViewState.BASICS} />;
      case ViewState.AGENTS_VS_WORKFLOWS:
        return <BasicsView mode={ViewState.AGENTS_VS_WORKFLOWS} />;
      case ViewState.N8N_BUILDER:
        return <WorkflowBuilder />;
      case ViewState.JOB_AUTOMATION:
        return <JobAutomator />;
      case ViewState.BEST_PRACTICES:
        return <BestPractices />;
      default:
        return <Dashboard setView={setView} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden selection:bg-orange-500/30">
      <Sidebar 
        currentView={currentView} 
        setView={setView} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />
      
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center p-4 border-b border-slate-800 bg-slate-900">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 text-slate-400 hover:text-white"
          >
            <Menu size={24} />
          </button>
          <span className="ml-4 font-bold text-white">AutoFlow Academy</span>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {renderView()}
        </div>
      </main>
    </div>
  );
}