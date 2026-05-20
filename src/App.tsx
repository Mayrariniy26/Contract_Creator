import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import CreateContractView from './components/CreateContractView';
import ContractListView from './components/ContractListView';
import TemplatesView from './components/TemplatesView';
import SettingsView from './components/SettingsView';
import ContractDetailView from './components/ContractDetailView';
import { Contract, AppSettings } from './types';
import { INITIAL_CONTRACTS, INITIAL_SETTINGS } from './utils/dummyData';
import { Sparkles, FileSpreadsheet } from 'lucide-react';

const CONTRACT_STORAGE_KEY = 'contractcraft_registry';
const SETTINGS_STORAGE_KEY = 'contractcraft_settings';

export default function App() {
  // 1. Core Stateful Engines
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [currentView, setCurrentView] = useState<'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings' | 'view-contract'>('dashboard');
  
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [viewingContract, setViewingContract] = useState<Contract | null>(null);

  // Fallback email context
  const mockUserEmail = 'mayrariniycharlesjeyakumar@gmail.com';

  // 2. Initialize and Seed from local storage
  useEffect(() => {
    try {
      const storedContracts = localStorage.getItem(CONTRACT_STORAGE_KEY);
      if (storedContracts) {
        setContracts(JSON.parse(storedContracts));
      } else {
        // First-run seed
        setContracts(INITIAL_CONTRACTS);
        localStorage.setItem(CONTRACT_STORAGE_KEY, JSON.stringify(INITIAL_CONTRACTS));
      }

      const storedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      } else {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(INITIAL_SETTINGS));
      }
    } catch (err) {
      console.error('Failure seeding registry data context:', err);
    }
  }, []);

  // 3. Persistent state writers
  const handleSaveContract = (savedContract: Contract) => {
    setContracts((prev) => {
      const index = prev.findIndex((c) => c.id === savedContract.id);
      let updated: Contract[];
      if (index > -1) {
        // Edit existing
        updated = [...prev];
        updated[index] = savedContract;
      } else {
        // Appending new
        updated = [savedContract, ...prev];
      }
      localStorage.setItem(CONTRACT_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    // Reset workflow details and transition to view registry
    setEditingContract(null);
    setViewingContract(savedContract);
    setCurrentView('view-contract');
  };

  const handleDeleteContract = (id: string) => {
    setContracts((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      localStorage.setItem(CONTRACT_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    // If viewing target deleted, reset
    if (viewingContract?.id === id) {
      setViewingContract(null);
    }
  };

  const handleSaveSettings = (updatedPartial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...updatedPartial };
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleSelectContractAction = (contract: Contract, action: 'view' | 'edit') => {
    if (action === 'view') {
      setViewingContract(contract);
      setCurrentView('view-contract');
    } else if (action === 'edit') {
      setEditingContract(contract);
      setCurrentView('create-contract');
    }
  };

  const handleCancelCreateAction = () => {
    setEditingContract(null);
    setCurrentView('contracts');
  };

  const handleSidebarNavigate = (view: 'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings') => {
    if (view === 'create-contract') {
      setEditingContract(null); // Fresh wizard trigger
    }
    setCurrentView(view);
  };

  // 4. View Select router matching
  const renderCurrentViewContents = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView
            contracts={contracts}
            onNavigate={handleSidebarNavigate}
            onSelectContract={handleSelectContractAction}
          />
        );
      case 'create-contract':
        return (
          <CreateContractView
            settings={settings}
            editingContract={editingContract}
            onSave={handleSaveContract}
            onCancel={handleCancelCreateAction}
          />
        );
      case 'contracts':
        return (
          <ContractListView
            contracts={contracts}
            onNavigate={handleSidebarNavigate}
            onSelectContract={handleSelectContractAction}
            onDeleteContract={handleDeleteContract}
          />
        );
      case 'templates':
        return (
          <TemplatesView
            settings={settings}
            onSaveSettings={handleSaveSettings}
          />
        );
      case 'settings':
        return (
          <SettingsView
            settings={settings}
            onSaveSettings={handleSaveSettings}
          />
        );
      case 'view-contract':
        if (!viewingContract) {
          setCurrentView('dashboard');
          return null;
        }
        return (
          <ContractDetailView
            contract={viewingContract}
            settings={settings}
            onBack={() => setCurrentView('contracts')}
            onEdit={() => {
              setEditingContract(viewingContract);
              setCurrentView('create-contract');
            }}
          />
        );
      default:
        return (
          <div className="text-center py-20">
            <h2 className="text-[#131E33] font-display font-bold">Requested Screen Pending</h2>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F9F8F6] selection:bg-[#C5A059]/20 selection:text-slate-900">
      
      {/* Sidebar with no-print bounds */}
      <Sidebar
        currentView={currentView === 'view-contract' ? 'contracts' : currentView}
        onNavigate={handleSidebarNavigate}
        contractCount={contracts.length}
      />

      {/* Main Core workspace pane */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top bar with no-print bounds */}
        <Header
          currentView={currentView}
          onNavigate={handleSidebarNavigate}
          userEmail={mockUserEmail}
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto p-8 custom-scroller">
          {renderCurrentViewContents()}
        </main>
      </div>

    </div>
  );
}
