import React, { useState } from 'react';
import { Contract } from '../types';
import { 
  Search, 
  SlidersHorizontal, 
  Printer, 
  Trash2, 
  Edit3, 
  Eye, 
  FileDown, 
  Plus, 
  AlertCircle 
} from 'lucide-react';

interface ContractListViewProps {
  contracts: Contract[];
  onNavigate: (view: 'dashboard' | 'create-contract' | 'contracts' | 'templates' | 'settings') => void;
  onSelectContract: (contract: Contract, action: 'view' | 'edit') => void;
  onDeleteContract: (id: string) => void;
}

export default function ContractListView({
  contracts,
  onNavigate,
  onSelectContract,
  onDeleteContract
}: ContractListViewProps) {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [durationFilter, setDurationFilter] = useState<string>('all');

  // Search & Filter algorithm
  const filteredContracts = contracts.filter((c) => {
    const matchesSearch = 
      c.employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.details.jobRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.details.workLocation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesDuration = durationFilter === 'all' || c.details.durationType === durationFilter;

    return matchesSearch && matchesStatus && matchesDuration;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-2xl font-serif italic font-semibold text-slate-900">Employment Registry</h3>
          <p className="text-xs text-stone-500 mt-1">Browse, query, audit, download, or edit all compliance files on record.</p>
        </div>
        <button
          onClick={() => onNavigate('create-contract')}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#C5A059]" /> Create New Contract
        </button>
      </div>

      {/* Query Bar */}
      <div className="bg-white border border-stone-200 rounded-lg p-5 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        
        {/* Search Input */}
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search employee, job role, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg pl-10 pr-4 py-2.5 text-sm transition-all text-slate-900 placeholder-stone-400"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-800 font-medium appearance-none cursor-pointer"
          >
            <option value="all">⏳ All Statuses</option>
            <option value="Entwurf">Entwurf (Draft)</option>
            <option value="Aktiv">Aktiv (Active)</option>
            <option value="Unterzeichnet">Unterzeichnet (Signed)</option>
            <option value="Archiviert">Archiviert (Archived)</option>
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">▼</div>
        </div>

        {/* Duration Type Filter */}
        <div className="relative">
          <select
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-800 font-medium appearance-none cursor-pointer"
          >
            <option value="all">💼 All Duration Types</option>
            <option value="unbefristet">Unbefristet (Permanent)</option>
            <option value="befristet">Befristet (Temporary)</option>
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">▼</div>
        </div>

      </div>

      {/* Main Ledger Table */}
      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden shadow-xs">
        {filteredContracts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <AlertCircle className="w-12 h-12 text-[#C5A059]/75 stroke-[1] mb-3" />
            <h4 className="font-serif italic font-semibold text-slate-900">No records found</h4>
            <p className="text-xs text-stone-450 max-w-md mt-1">
              No contracts on file match your selected queries. Search for spelling adjustments or reset filters.
            </p>
            {(searchTerm || statusFilter !== 'all' || durationFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setDurationFilter('all');
                }}
                className="mt-4 text-xs font-semibold text-[#C5A059] hover:underline cursor-pointer"
              >
                Reset Search Filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-stone-200 text-xs font-bold text-stone-500 uppercase tracking-wider">
                  <th className="py-4.5 px-6">Employee Name</th>
                  <th className="py-4.5 px-6">Start Date / Type</th>
                  <th className="py-4.5 px-6">Job Title &amp; Duty</th>
                  <th className="py-4.5 px-6 text-right">Base Salary</th>
                  <th className="py-4.5 px-6 text-center">Status</th>
                  <th className="py-4.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm text-slate-850">
                {filteredContracts.map((contract) => (
                  <tr key={contract.id} className="hover:bg-[#FAF9F6]/50 transition group">
                    
                    {/* Employee Profile */}
                    <td className="py-4.5 px-6">
                      <p className="font-semibold text-slate-900 leading-tight group-hover:text-[#C5A059] transition-colors">{contract.employee.name}</p>
                      <p className="text-xs text-stone-400 font-mono leading-none mt-1">{contract.employee.street}, {contract.employee.zip} {contract.employee.city}</p>
                    </td>

                    {/* Start Date & Duration */}
                    <td className="py-4.5 px-6">
                      <p className="font-medium text-slate-850 leading-tight">
                        {new Date(contract.details.startDate).toLocaleDateString('de-CH')}
                      </p>
                      <p className="text-xs text-stone-400 font-medium leading-none mt-1 flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${contract.details.durationType === 'unbefristet' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        {contract.details.durationType === 'unbefristet' ? 'Unbefristet' : `Befristet bis ${contract.details.endDate || '-'}`}
                      </p>
                    </td>

                    {/* Job Details */}
                    <td className="py-4.5 px-6">
                      <p className="font-medium text-slate-850 leading-tight">{contract.details.jobRole}</p>
                      <p className="text-xs text-stone-400 font-mono leading-none mt-1">{contract.details.workLocation} • {contract.details.workPercentage}%</p>
                    </td>

                    {/* Salary */}
                    <td className="py-4.5 px-6 text-right font-mono font-medium">
                      <p className="text-slate-900 leading-tight">
                        {contract.details.salaryCurrency} {contract.details.salaryAmount}
                      </p>
                      <p className="text-[10px] text-stone-400 font-sans leading-none mt-1">
                        gross salary p.m.
                      </p>
                    </td>

                    {/* Status badge */}
                    <td className="py-4.5 px-6 text-center">
                      <span className={`inline-block text-[10px] uppercase font-bold px-2 rounded-md ${
                        contract.status === 'Unterzeichnet' ? 'bg-emerald-50 text-emerald-700 border border-emerald-250' :
                        contract.status === 'Aktiv' ? 'bg-blue-50 text-blue-700 border border-blue-250' :
                        contract.status === 'Entwurf' ? 'bg-amber-50 text-amber-700 border border-amber-250' :
                        'bg-stone-50 text-stone-700 border border-stone-250'
                      }`}>
                        {contract.status}
                      </span>
                    </td>

                    {/* Actions Panel */}
                    <td className="py-4.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        
                        <button
                          id={`list-view-${contract.id}`}
                          onClick={() => onSelectContract(contract, 'view')}
                          className="p-2 rounded border border-stone-200 bg-white text-slate-800 hover:text-white hover:bg-slate-900 hover:border-transparent transition-all cursor-pointer"
                          title="View & Print Document"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          id={`list-edit-${contract.id}`}
                          onClick={() => onSelectContract(contract, 'edit')}
                          className="p-2 rounded border border-stone-200 bg-white text-slate-800 hover:text-white hover:bg-[#C5A059] hover:border-transparent transition-all cursor-pointer"
                          title="Edit Details"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          id={`list-delete-${contract.id}`}
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete the contract for ${contract.employee.name}? This action cannot be undone.`)) {
                              onDeleteContract(contract.id);
                            }
                          }}
                          className="p-2 rounded border border-stone-200 bg-white text-rose-600 hover:text-white hover:bg-rose-600 hover:border-transparent transition-all cursor-pointer"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
