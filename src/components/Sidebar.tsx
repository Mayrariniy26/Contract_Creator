import React from 'react';
import {
  FileText,
  LayoutDashboard,
  PlusCircle,
  History,
  Settings as SettingsIcon,
  Sliders
} from 'lucide-react';

interface SidebarProps {
  currentView: 'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings';
  onNavigate: (view: 'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings') => void;
  contractCount: number;
}

export default function Sidebar({ currentView, onNavigate, contractCount }: SidebarProps) {
  const menuItems = [
    {
      id: 'dashboard' as const,
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Analytics & KPIs'
    },
    {
      id: 'create-contract' as const,
      label: 'Create Contract',
      icon: PlusCircle,
      description: 'Arbeitsvertrag Wizard'
    },
    {
      id: 'contracts' as const,
      label: 'Contracts History',
      icon: History,
      description: 'Browse & search list'
    },
    {
      id: 'templates' as const,
      label: 'Legal Boilerplate',
      icon: Sliders,
      description: 'Clauses & defaults'
    },
    {
      id: 'settings' as const,
      label: 'Company Profile',
      icon: SettingsIcon,
      description: 'Default signatory & logo'
    }
  ];

  return (
    <div className="w-72 bg-white text-slate-800 border-r border-stone-200 flex flex-col no-print h-screen shrink-0">
      {/* Sidebar Header */}
      <div className="p-8 pb-6 border-b border-stone-100">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-slate-900 rounded-sm flex items-center justify-center text-[#C5A059] font-serif italic text-xl font-bold">C</div>
          <span className="font-serif italic text-xl tracking-tight text-slate-800">
            ContractCraft <span className="text-[#C5A059]">Pro</span>
          </span>
        </div>
        <p className="text-[10px] font-mono text-stone-400 tracking-widest uppercase">
          Swiss Legal Standard
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3.5 p-3 rounded-lg transition-all duration-200 text-left group ${
                isActive
                  ? 'bg-[#F5F2ED] text-slate-950 font-medium'
                  : 'hover:bg-stone-50 text-stone-500 hover:text-slate-900'
              }`}
            >
              <div
                className={`p-1.5 rounded transition-colors ${
                  isActive ? 'bg-[#C5A059]/10 text-[#C5A059]' : 'bg-stone-100 text-stone-400 group-hover:text-stone-600'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium leading-5 flex items-center justify-between">
                  <span className={isActive ? 'text-slate-950' : 'text-stone-600 group-hover:text-slate-900'}>
                    {item.label}
                  </span>
                  {item.id === 'contracts' && contractCount > 0 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                      isActive ? 'bg-[#C5A059] text-white font-semibold' : 'bg-stone-100 text-stone-500'
                    }`}>
                      {contractCount}
                    </span>
                  )}
                </div>
                <p className={`text-[11px] mt-0.5 max-w-[160px] truncate ${isActive ? 'text-stone-500' : 'text-stone-400 group-hover:text-stone-500'}`}>
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-6 border-t border-stone-100 bg-stone-50 text-xs space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-600" />
          <span className="text-[#C5A059] font-mono font-bold tracking-wider text-[10px] select-none">SWISS JURISDICTION</span>
        </div>
        <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
          Generating compliant Contracts in accordance with the Swiss Code of Obligations (OR).
        </p>
      </div>
    </div>
  );
}
