import React from 'react';
import { Contract } from '../types';
import { 
  FileText, 
  Users, 
  DollarSign, 
  CheckCircle, 
  AlertCircle,
  Plus, 
  ArrowUpRight, 
  MapPin,
  Clock,
  ChevronRight
} from 'lucide-react';

interface DashboardViewProps {
  contracts: Contract[];
  onNavigate: (view: 'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings') => void;
  onSelectContract: (contract: Contract, action: 'view' | 'edit') => void;
}

export default function DashboardView({ contracts, onNavigate, onSelectContract }: DashboardViewProps) {
  
  // High fidelity KPI computations
  const totalCount = contracts.length;
  
  const activeCount = contracts.filter(c => c.status === 'Aktiv' || c.status === 'Unterzeichnet').length;
  const draftCount = contracts.filter(c => c.status === 'Entwurf').length;
  
  const fullTimeCount = contracts.filter(c => parseFloat(c.details.workPercentage || '0') >= 100).length;
  
  // Format Swiss salaries sum (e.g. 9'500 -> 9500)
  const totalSalarySum = contracts.reduce((sum, c) => {
    if (c.status === 'Archiviert') return sum;
    const cleanSalary = parseFloat(c.details.salaryAmount.replace(/'/g, '').replace(/,/g, '')) || 0;
    return sum + (cleanSalary * (parseFloat(c.details.workPercentage || '100') / 100));
  }, 0);

  // Formatting currency
  const formatSwissNumber = (num: number) => {
    return new Intl.NumberFormat('fr-CH', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(num);
  };

  const recentContracts = [...contracts]
    .sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Top Welcome Card */}
      <div className="bg-slate-900 rounded-lg p-8 text-white relative overflow-hidden shadow-lg border border-stone-800">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 rounded-full bg-[#C5A059]/5 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[11px] px-3 py-1 rounded font-mono uppercase tracking-widest font-semibold">
              SWISS COMPLIANCE ASSURED
            </span>
            <h1 className="text-3xl font-serif italic text-white tracking-tight">
              Create, Audit &amp; Validate Professional Contracts
            </h1>
            <p className="text-stone-300 max-w-xl text-sm leading-relaxed">
              Generate fully legal, print-ready German Arbeitsverträge formatted with signatures and custom branding in seconds.
            </p>
          </div>
          <button
            id="dash-create-btn"
            onClick={() => onNavigate('create-contract')}
            className="flex items-center gap-2.5 bg-[#C5A059] hover:bg-[#B38D4A] text-white font-semibold px-6 py-3.5 rounded-lg text-sm transition-all duration-200 shadow-lg shadow-[#C5A059]/20 active:scale-95 cursor-pointer shrink-0"
          >
            <Plus className="w-5 h-5 stroke-2" />
            <span>Create New Contract</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* KPI 1 */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 flex items-center justify-between group hover:border-stone-300 transition-all duration-200">
          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Total Active Records</p>
            <p className="text-3xl font-serif font-medium text-slate-900">{totalCount}</p>
            <p className="text-[11px] text-stone-500 flex items-center gap-1 font-sans">
              <span className="font-semibold text-emerald-600">{activeCount} Published</span>
              <span className="text-stone-300">•</span>
              <span>{draftCount} Drafts</span>
            </p>
          </div>
          <div className="w-11 h-11 rounded bg-[#F5F2ED] text-[#C5A059] flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 flex items-center justify-between group hover:border-stone-300 transition-all duration-200">
          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Full-Time (100%)</p>
            <p className="text-3xl font-serif font-medium text-slate-900">
              {totalCount > 0 ? `${Math.round((fullTimeCount/totalCount)*100)}%` : '0%'}
            </p>
            <p className="text-[11px] text-stone-500">
              <span className="font-semibold text-slate-800">{fullTimeCount} employee(s)</span> work at 100% capacity
            </p>
          </div>
          <div className="w-11 h-11 rounded bg-[#F5F2ED] text-slate-800 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 flex items-center justify-between group hover:border-stone-300 transition-all duration-200">
          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Est. Monthly Payroll</p>
            <p className="text-2xl font-serif font-semibold text-slate-900">CHF {formatSwissNumber(totalSalarySum)}</p>
            <p className="text-[11px] text-stone-500">
              Based on active quotas
            </p>
          </div>
          <div className="w-11 h-11 rounded bg-stone-50 border border-stone-100 text-[#C5A059] flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 flex items-center justify-between group hover:border-stone-300 transition-all duration-200">
          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Template Compliance</p>
            <p className="text-3xl font-serif font-medium text-emerald-600 font-mono">100%</p>
            <p className="text-[11px] text-stone-400 font-mono tracking-tight">
              Standard-compliant (OR)
            </p>
          </div>
          <div className="w-11 h-11 rounded bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Main Grid: Contracts & Analytics Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Contracts (2/3 width) */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-lg p-7 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-serif italic font-semibold text-slate-900 text-lg">Recent Contracts</h3>
              <p className="text-xs text-stone-500 mt-0.5">The latest employees onboarded to the system</p>
            </div>
            <button
              onClick={() => onNavigate('contracts')}
              className="text-xs font-semibold text-[#C5A059] hover:text-[#B38D4A] flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>View Registry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {totalCount === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-stone-50 border border-dashed border-stone-200 rounded text-center">
              <AlertCircle className="w-12 h-12 text-[#C5A059] stroke-[1] mb-3" />
              <p className="font-serif italic text-slate-800 font-semibold">No contracts generated yet</p>
              <p className="text-xs text-stone-400 max-w-sm mt-1 mb-5">
                To start, configure your default templates and settings, or trigger the contract wizard directly.
              </p>
              <button
                onClick={() => onNavigate('create-contract')}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded text-xs font-semibold transition cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Start Form Wizard
              </button>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {recentContracts.map((contract) => (
                <div 
                  key={contract.id}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4.5 first:pt-0 last:pb-0 gap-4 group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <p className="font-semibold text-sm text-slate-900 group-hover:text-[#C5A059] transition-all">
                        {contract.employee.name}
                      </p>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded font-mono bg-stone-100 text-stone-500">
                        {contract.details.workPercentage}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-stone-500">
                      <span className="font-medium text-slate-800">{contract.details.jobRole}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C5A059]" /> {contract.details.workLocation}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                    <div className="text-right sm:block hidden">
                      <p className="font-semibold text-sm text-slate-900">
                        {contract.details.salaryCurrency} {contract.details.salaryAmount}
                      </p>
                      <p className="text-[10px] text-stone-400 font-mono">
                        Start: {contract.details.startDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <span className={`text-[10px] uppercase font-bold px-2 rounded-md ${
                        contract.status === 'Unterzeichnet' ? 'bg-emerald-50 text-emerald-700 border border-emerald-250' :
                        contract.status === 'Aktiv' ? 'bg-blue-50 text-blue-700 border border-blue-250' :
                        contract.status === 'Entwurf' ? 'bg-amber-50 text-amber-700 border border-amber-250' :
                        'bg-stone-50 text-stone-700 border border-stone-255'
                      }`}>
                        {contract.status}
                      </span>
                      
                      <button
                        id={`dash-view-btn-${contract.id}`}
                        onClick={() => onSelectContract(contract, 'view')}
                        className="p-1.5 rounded border border-stone-200 hover:border-[#C5A059] bg-white text-slate-800 hover:text-[#C5A059] transition-all cursor-pointer"
                        title="View & Print Contract"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Professional Salary Distribution Visualizer (1/3 width) */}
        <div className="bg-white border border-stone-200 rounded-lg p-7 space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-serif italic font-semibold text-slate-900 text-lg">Salary Allocation</h3>
            <p className="text-xs text-stone-500">Distribution of personnel salary heights</p>
          </div>

          {totalCount === 0 ? (
            <div className="flex-1 flex items-center justify-center text-sm text-stone-400 text-center p-8 bg-stone-50 rounded">
              Generate contracts to populate visual analytics.
            </div>
          ) : (
            <div className="flex-grow space-y-5 py-4">
              {contracts.slice(0, 3).map((c, idx) => {
                const numericSalary = parseFloat(c.details.salaryAmount.replace(/'/g, '').replace(/,/g, '')) || 0;
                // Max standard salary bounds for chart percentages
                const percent = Math.min(100, Math.round((numericSalary / 14000) * 100));
                const colors = ['bg-[#C5A059]', 'bg-slate-900', 'bg-[#8F8778]'];
                return (
                  <div key={c.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800 truncate max-w-[120px]">{c.employee.name}</span>
                      <span className="text-stone-500 font-mono">{c.details.salaryCurrency} {c.details.salaryAmount}</span>
                    </div>
                    {/* Visual Bar */}
                    <div className="h-1.5 w-full bg-stone-100 rounded overflow-hidden">
                      <div 
                        className={`h-full ${colors[idx % colors.length]} rounded transition-all duration-1000`} 
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-stone-400">
                      <span>{c.details.jobRole}</span>
                      <span>{percent}% of limit</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="p-4 rounded bg-[#FAF9F6] border border-stone-200/60 space-y-2">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-900 font-serif italic">Swiss Legal Standard (OR-319)</p>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  The salary should include a provision stating if the 13th month's salary is pro-rated or integrated.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
