import React from 'react';
import { Calendar, User, Plus, Award } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: 'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings') => void;
  userEmail: string;
}

export default function Header({ currentView, onNavigate, userEmail }: HeaderProps) {
  // Utility for clean readable Swiss Date
  const getSwissToday = () => {
    return new Date().toLocaleDateString('de-CH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard Overview';
      case 'create-contract':
        return 'Arbeitsvertrag Wizard';
      case 'contracts':
        return 'Contracts Registry';
      case 'templates':
        return 'Legal Contract Templates';
      case 'settings':
        return 'Corporate Settings';
      default:
        return 'ContractCraft Pro';
    }
  };

  return (
    <header className="h-20 bg-white border-b border-stone-200 px-10 flex items-center justify-between no-print shrink-0">
      {/* Title & Date */}
      <div>
        <h2 className="text-xl font-serif italic text-slate-800 tracking-tight">{getViewTitle()}</h2>
        <div className="flex items-center gap-1.5 text-xs text-stone-500 mt-0.5 font-medium">
          <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>{getSwissToday()}</span>
          <span className="text-stone-300">•</span>
          <span className="font-mono text-stone-400 uppercase tracking-widest text-[10px]">Zurich, SZ</span>
        </div>
      </div>

      {/* Profile & Fast Button */}
      <div className="flex items-center gap-5">
        {currentView !== 'create-contract' && (
          <button
            id="header-create-contract-btn"
            onClick={() => onNavigate('create-contract')}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-805 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/10 active:scale-95 border border-transparent"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>New Contract</span>
          </button>
        )}

        <div className="h-8 w-px bg-stone-200" />

        {/* User Identity Display */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-semibold text-slate-800 truncate max-w-[160px]">
              {userEmail ? 'Charles Jeyakumar' : 'HR Administrator'}
            </p>
            <p className="text-[10px] text-stone-400 truncate max-w-[160px] font-mono leading-none">
              {userEmail || 'admin@contractcraft.ch'}
            </p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#F5F2ED] border border-stone-200 flex items-center justify-center text-slate-800 relative">
            <User className="w-4.5 h-4.5 stroke-[2]" />
            <div className="absolute -bottom-0.5 -right-0.5 bg-[#C5A059] text-[8px] text-white font-bold p-0.5 rounded-full border border-white leading-none">
              <Award className="w-2.5 h-2.5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
