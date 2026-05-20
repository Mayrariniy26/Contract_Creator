import React, { useState, useEffect, useRef } from 'react';
import { Contract, AppSettings, EmployerProfile, EmployeeProfile, ContractDetails } from '../types';
import { 
  Building2, 
  UserPlus, 
  Briefcase, 
  Coins, 
  ArrowRight, 
  ArrowLeft,
  Check, 
  Upload, 
  Trash2, 
  RefreshCcw,
  Sparkles
} from 'lucide-react';
import ContractPreview from './ContractPreview';

interface CreateContractViewProps {
  settings: AppSettings;
  editingContract: Contract | null;
  onSave: (contract: Contract) => void;
  onCancel: () => void;
}

type TabType = 'parties' | 'terms' | 'compensation' | 'approval';

export default function CreateContractView({
  settings,
  editingContract,
  onSave,
  onCancel
}: CreateContractViewProps) {
  
  // 1. Initial State Setup
  const [activeTab, setActiveTab] = useState<TabType>('parties');
  
  // Employer State
  const [employer, setEmployer] = useState<EmployerProfile>({
    companyName: settings.defaultEmployer.companyName,
    contactPerson: settings.defaultEmployer.contactPerson,
    street: settings.defaultEmployer.street,
    zip: settings.defaultEmployer.zip,
    city: settings.defaultEmployer.city,
    roleText: settings.defaultEmployer.roleText,
    logo: settings.defaultEmployer.logo,
    signature: settings.defaultEmployer.signature
  });

  // Employee State
  const [employee, setEmployee] = useState<EmployeeProfile>({
    name: '',
    street: '',
    zip: '',
    city: '',
    roleText: 'Arbeitnehmer',
    signature: ''
  });

  // Details State
  const [details, setDetails] = useState<ContractDetails>({
    title: settings.templateTitle || 'Arbeitsvertrag',
    startDate: '',
    durationType: 'unbefristet',
    probationPeriod: '3',
    noticePeriod: '3 Monate',
    workLocation: settings.defaultEmployer.city,
    jobRole: '',
    workPercentage: '100',
    weeklyHours: '42',
    salaryCurrency: 'CHF',
    salaryAmount: '',
    salaryPaymentDate: '25.',
    place: settings.defaultEmployer.city,
    contractDate: new Date().toISOString().split('T')[0]
  });

  const [legalTextOverride, setLegalTextOverride] = useState<string>('');
  const [status, setStatus] = useState<Contract['status']>('Entwurf');

  // Load editing contract values if in edit mode
  useEffect(() => {
    if (editingContract) {
      setEmployer({ ...editingContract.employer });
      setEmployee({ ...editingContract.employee });
      setDetails({ ...editingContract.details });
      setLegalTextOverride(editingContract.legalTextOverride || '');
      setStatus(editingContract.status);
    }
  }, [editingContract]);

  // Input refs for file uploads
  const logoRef = useRef<HTMLInputElement>(null);
  const employeeSigRef = useRef<HTMLInputElement>(null);
  const employerSigRef = useRef<HTMLInputElement>(null);

  // Helper for text formatting (Swiss Swiss salary format: e.g. 10000 -> 10'000)
  const formatSalaryAmount = (val: string) => {
    const clean = val.replace(/[^\d]/g, '');
    if (!clean) return '';
    return new Intl.NumberFormat('fr-CH').format(parseInt(clean));
  };

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatSalaryAmount(e.target.value);
    setDetails(prev => ({ ...prev, salaryAmount: formatted }));
  };

  const handleEmployerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmployer(prev => ({ ...prev, [name]: value }));
  };

  const handleEmployeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmployee(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, target: 'logo' | 'employerSig' | 'employeeSig') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (target === 'logo') {
          setEmployer(prev => ({ ...prev, logo: reader.result as string }));
        } else if (target === 'employerSig') {
          setEmployer(prev => ({ ...prev, signature: reader.result as string }));
        } else {
          setEmployee(prev => ({ ...prev, signature: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerReset = () => {
    if (confirm('Rebuild with base company profile defaults? Written fields will overwrite.')) {
      setEmployer({ ...settings.defaultEmployer });
      setDetails(prev => ({
        ...prev,
        title: settings.templateTitle,
        workLocation: settings.defaultEmployer.city,
        place: settings.defaultEmployer.city
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employee.name) {
      alert('Missing required field: Employee Name');
      setActiveTab('parties');
      return;
    }
    if (!details.startDate || !details.jobRole || !details.salaryAmount) {
      alert('Please fill out all key terms: Start Date, Role, and Salary Amount');
      setActiveTab('terms');
      return;
    }

    const payload: Contract = {
      id: editingContract?.id || `contract-${Date.now()}`,
      createdAt: editingContract?.createdAt || new Date().toISOString(),
      status,
      employer,
      employee,
      details,
      legalTextOverride: legalTextOverride || undefined
    };

    onSave(payload);
  };

  // Sidebar dynamic icon selectors for wizards
  const wizardTabs = [
    { id: 'parties' as const, label: 'Parties', desc: 'Employer & Candidate', icon: Building2 },
    { id: 'terms' as const, label: 'Core Terms', desc: 'Job role & Location', icon: Briefcase },
    { id: 'compensation' as const, label: 'Salary & Hours', desc: 'CHF base & rate', icon: Coins },
    { id: 'approval' as const, label: 'Sign & Status', desc: 'Uploads & File status', icon: Check }
  ];

  return (
    <div className="max-w-[1500px] mx-auto min-h-[calc(100vh-200px)] flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
      
      {/* 1. Editor Form Panel (Col-span 5) */}
      <div className="w-full lg:col-span-5 bg-white border border-stone-200 rounded-lg shadow-xs overflow-hidden flex flex-col shadow-sm">
        
        {/* Wizard Header Progress */}
        <div className="bg-[#FAF9F6] border-b border-stone-200 p-5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded bg-slate-900 text-white text-[10px] font-mono font-bold">WIZARD</span>
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-serif italic">
              {editingContract ? 'Edit Agreement' : 'New Employment File'}
            </h4>
          </div>
          <button
            type="button"
            onClick={triggerReset}
            className="text-xs text-stone-500 hover:text-slate-900 flex items-center gap-1 font-medium bg-white px-2.5 py-1 rounded border border-stone-200 cursor-pointer transition active:scale-95"
            title="Load profile presets"
          >
            <RefreshCcw className="w-3 h-3" /> Restore Defaults
          </button>
        </div>

        {/* Tab Selection Row */}
        <div className="grid grid-cols-4 border-b border-stone-100 divide-x divide-stone-100">
          {wizardTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 px-1 flex flex-col items-center justify-center transition cursor-pointer ${
                  isActive ? 'bg-[#F5F2ED] text-[#C5A059]' : 'text-stone-500 hover:bg-stone-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#C5A059]' : 'text-slate-400'}`} />
                <span className="text-[10px] font-semibold tracking-wider uppercase mt-1 hidden sm:block">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Form Containers */}
        <div className="p-6.5 flex-1 space-y-5">
          
          {/* TAB 1: PARTIES */}
          {activeTab === 'parties' && (
            <div className="space-y-5 animate-fade-in">
              <h5 className="text-xs font-bold text-[#131E33] uppercase tracking-wider border-b border-[#F0EDE6] pb-1.5 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#B48F57]" /> Section A: Employer
              </h5>

              <div className="grid grid-cols-1 gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Company name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={employer.companyName}
                      onChange={handleEmployerChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Street / Nr</label>
                    <input
                      type="text"
                      name="street"
                      value={employer.street}
                      onChange={handleEmployerChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">PLZ (Zip)</label>
                    <input
                      type="text"
                      name="zip"
                      value={employer.zip}
                      onChange={handleEmployerChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={employer.city}
                      onChange={handleEmployerChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Authorized Official Signatory</label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={employer.contactPerson}
                      onChange={handleEmployerChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Employer Role Title Label</label>
                    <input
                      type="text"
                      name="roleText"
                      value={employer.roleText}
                      onChange={handleEmployerChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                    />
                  </div>
                </div>
              </div>

              <h5 className="text-xs font-bold text-[#131E33] uppercase tracking-wider border-b border-[#F0EDE6] pt-2 pb-1.5 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[#B48F57]" /> Section B: Employee (Arbeitnehmer)
              </h5>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#7A746B] mb-1">Employee Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={employee.name}
                    onChange={handleEmployeeChange}
                    placeholder="e.g. Alice Müller"
                    className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#131E33] focus:outline-none focus:border-[#B48F57]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7A746B] mb-1">Home Address Street / Nr</label>
                  <input
                    type="text"
                    name="street"
                    value={employee.street}
                    onChange={handleEmployeeChange}
                    placeholder="Lindenweg 14"
                    className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">PLZ (Zip)</label>
                    <input
                      type="text"
                      name="zip"
                      value={employee.zip}
                      onChange={handleEmployeeChange}
                      placeholder="8048"
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={employee.city}
                      onChange={handleEmployeeChange}
                      placeholder="Zürich"
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7A746B] mb-1">Employee Contractual Label</label>
                  <input
                    type="text"
                    name="roleText"
                    value={employee.roleText}
                    onChange={handleEmployeeChange}
                    placeholder="Arbeitnehmer"
                    className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TERMS */}
          {activeTab === 'terms' && (
            <div className="space-y-4 animate-fade-in">
              <h5 className="text-xs font-bold text-[#131E33] uppercase tracking-wider border-b border-[#F0EDE6] pb-1.5 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#B48F57]" /> Section C: Position Specifications
              </h5>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#7A746B] mb-1">Document Title (Template header)</label>
                  <input
                    type="text"
                    name="title"
                    value={details.title}
                    onChange={handleDetailsChange}
                    className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Job Role / Function</label>
                    <input
                      type="text"
                      name="jobRole"
                      value={details.jobRole}
                      onChange={handleDetailsChange}
                      placeholder="Senior Project Manager"
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#B48F57]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Primary Work Location</label>
                    <input
                      type="text"
                      name="workLocation"
                      value={details.workLocation}
                      onChange={handleDetailsChange}
                      placeholder="Zurich Head Office"
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 y-2 text-sm text-slate-800 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pb-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Contract Commencement Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={details.startDate}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#B48F57]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Duration Contract Mode</label>
                    <select
                      name="durationType"
                      value={details.durationType}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none cursor-pointer"
                    >
                      <option value="unbefristet">Unbefristet (Permanent)</option>
                      <option value="befristet">Befristet (Temporary)</option>
                    </select>
                  </div>
                </div>

                {details.durationType === 'befristet' && (
                  <div className="animate-fade-in p-3 bg-amber-50 rounded-xl border border-amber-200 mt-1">
                    <label className="block text-xs font-semibold text-amber-900 mb-1">Term End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={details.endDate || ''}
                      onChange={handleDetailsChange}
                      className="w-full bg-white border border-amber-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Probation Period (Months)</label>
                    <select
                      name="probationPeriod"
                      value={details.probationPeriod}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none cursor-pointer"
                    >
                      <option value="1">1 Month</option>
                      <option value="2">2 Months</option>
                      <option value="3">3 Months (Standard)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Notice Period (Kündigungsfrist)</label>
                    <input
                      type="text"
                      name="noticePeriod"
                      value={details.noticePeriod}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COMPENSATION */}
          {activeTab === 'compensation' && (
            <div className="space-y-4 animate-fade-in">
              <h5 className="text-xs font-bold text-[#131E33] uppercase tracking-wider border-b border-[#F0EDE6] pb-1.5 flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#B48F57]" /> Section D: Scale, Currency &amp; Quotas
              </h5>

              <div className="grid grid-cols-1 gap-3">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Currency</label>
                    <select
                      name="salaryCurrency"
                      value={details.salaryCurrency}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none cursor-pointer"
                    >
                      <option value="CHF">CHF (Swiss)</option>
                      <option value="EUR">EUR</option>
                      <option value="USD">USD</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1 font-bold">Gross Monthly Salary (Lohn)</label>
                    <input
                      type="text"
                      name="salaryAmount"
                      value={details.salaryAmount}
                      onChange={handleSalaryChange}
                      placeholder="e.g. 9'200"
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-4 py-2 text-sm text-slate-900 font-bold focus:outline-none focus:border-[#B48F57]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Employment Quota (%)</label>
                    <input
                      type="number"
                      name="workPercentage"
                      value={details.workPercentage}
                      onChange={handleDetailsChange}
                      min="10"
                      max="100"
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Full-Time Basis Weekly Hours</label>
                    <input
                      type="text"
                      name="weeklyHours"
                      value={details.weeklyHours}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Salary Payment Day</label>
                    <input
                      type="text"
                      name="salaryPaymentDate"
                      value={details.salaryPaymentDate}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A746B] mb-1">Contract Issuing Place</label>
                    <input
                      type="text"
                      name="place"
                      value={details.place}
                      onChange={handleDetailsChange}
                      className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7A746B] mb-1">Signing / Issuing Date</label>
                  <input
                    type="date"
                    name="contractDate"
                    value={details.contractDate}
                    onChange={handleDetailsChange}
                    className="w-full bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl px-3 py-2 text-sm text-[#131E33] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: APPROVAL */}
          {activeTab === 'approval' && (
            <div className="space-y-4 animate-fade-in">
              <h5 className="text-xs font-bold text-[#131E33] uppercase tracking-wider border-b border-[#F0EDE6] pb-1.5 flex items-center gap-2">
                ✍️ Signature Blocks &amp; Registry Status
              </h5>

              <div className="space-y-4">
                
                {/* Employee signature container */}
                <div className="p-3 border border-[#EBE7DF] rounded-xl bg-slate-50 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Employee Signature Image</p>
                    <p className="text-[10px] text-slate-500 leading-none mt-1">Accepts PNG or JPG drawings</p>
                  </div>
                  <div>
                    {employee.signature ? (
                      <div className="flex items-center gap-2">
                        <img src={employee.signature} alt="Employee signing avatar" className="h-8 max-w-16 object-contain border border-[#EBE7DF] bg-white rounded p-0.5" />
                        <button type="button" onClick={() => setEmployee(prev => ({...prev, signature: ''}))} className="p-1 rounded bg-red-100 text-red-650 hover:bg-red-200 transition">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => employeeSigRef.current?.click()}
                        className="inline-flex items-center gap-1.5 text-xs text-amber-800 bg-white border border-[#CFC9BC] hover:bg-neutral-50 px-3 py-1.5 rounded-lg transition"
                      >
                        <Upload className="w-3.5 h-3.5" /> Connect Signature
                      </button>
                    )}
                    <input type="file" ref={employeeSigRef} accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'employeeSig')} />
                  </div>
                </div>

                {/* Company Logo swap */}
                <div className="p-3 border border-[#EBE7DF] rounded-xl bg-slate-50 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Company Logo override</p>
                    <p className="text-[10px] text-slate-500 leading-none mt-1">Leaves empty to default settings</p>
                  </div>
                  <div>
                    {employer.logo ? (
                      <div className="flex items-center gap-2">
                        <img src={employer.logo} alt="Custom Logo" className="h-8 max-w-16 object-contain border border-[#EBE7DF] bg-white rounded p-0.5" />
                        <button type="button" onClick={() => setEmployer(prev => ({...prev, logo: ''}))} className="p-1 rounded bg-red-100 text-red-650 hover:bg-red-200 transition">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => logoRef.current?.click()}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-700 bg-white border border-[#CFC9BC] hover:bg-neutral-50 px-3 py-1.5 rounded-lg transition"
                      >
                        <Upload className="w-3.5 h-3.5" /> Upload Custom Logo
                      </button>
                    )}
                    <input type="file" ref={logoRef} accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'logo')} />
                  </div>
                </div>

                {/* File Registry Status */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">Contract File Status</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['Entwurf', 'Aktiv', 'Unterzeichnet', 'Archiviert'] as Contract['status'][]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatus(st)}
                        className={`py-2 text-[11px] font-bold rounded-lg transition border ${
                          status === st 
                            ? 'bg-[#131E33] border-transparent text-white shadow-xs' 
                            : 'bg-[#FAF9F5] border-[#EBE7DF] text-slate-700 hover:bg-neutral-50'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Custom legal text paragraph override */}
                <div className="space-y-1 pt-1">
                  <label className="block text-xs font-bold text-[#131E33]">Paragraph 7 Overwrite (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Provide specific legal stipulations or customized non-compete/bonus clauses for this person..."
                    value={legalTextOverride}
                    onChange={(e) => setLegalTextOverride(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#EBE7DF] focus:outline-none focus:border-[#B48F57] rounded-xl p-3 text-xs text-slate-800 leading-normal"
                  />
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Action Bottom Navigators */}
        <div className="border-t border-stone-100 bg-[#FAF9F6] p-5 flex justify-between items-center">
          
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-semibold text-stone-500 hover:text-slate-900 border border-stone-200 bg-white rounded-lg px-4 py-2.5 transition cursor-pointer"
          >
            Cancel &amp; Return
          </button>

          <div className="flex gap-2">
            {activeTab !== 'parties' && (
              <button
                type="button"
                onClick={() => {
                  const idx = wizardTabs.findIndex(t => t.id === activeTab);
                  if (idx > 0) setActiveTab(wizardTabs[idx - 1].id);
                }}
                className="flex items-center gap-1 bg-white border border-stone-200 hover:bg-neutral-50 px-4 py-2.5 text-xs text-slate-800 font-semibold rounded-lg transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#C5A059]" /> Back
              </button>
            )}

            {activeTab !== 'approval' ? (
              <button
                type="button"
                onClick={() => {
                  const idx = wizardTabs.findIndex(t => t.id === activeTab);
                  if (idx < wizardTabs.length - 1) setActiveTab(wizardTabs[idx + 1].id);
                }}
                className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 px-4.5 py-2.5 text-xs text-white font-semibold rounded-lg transition cursor-pointer"
              >
                <span>Proceed</span> <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                id="wizard-save-contract-button"
                className="flex items-center gap-1.5 bg-[#C5A059] hover:bg-[#B38D4A] text-white border border-transparent font-bold px-5 py-2.5 rounded-lg text-xs transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Compile &amp; Save</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* 2. Live Document Preview Panel (Col-span 7) */}
      <div className="w-full lg:col-span-7 flex flex-col space-y-4">
        
        {/* Helper preview bar */}
        <div className="bg-[#FAF9F6] border border-stone-200 rounded-lg px-5 py-3.5 flex justify-between items-center shadow-xs">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059] animate-pulse" />
            <span className="text-xs font-semibold text-slate-800">Autofilling WYSIWYG A4 Mockup</span>
          </div>
          <span className="text-[10px] text-stone-400 font-mono select-none">SWISS LAW PROTOCOL v1.2</span>
        </div>

        {/* Physical A4 rendered paper sheet */}
        <div className="max-h-[750px] overflow-y-auto rounded-lg border border-stone-300 shadow-lg bg-slate-500/5 p-4 relative custom-scroller">
          <ContractPreview 
            contract={{ employer, employee, details, legalTextOverride, status }} 
            legalTextDefault={settings.defaultLegalText}
          />
        </div>

      </div>

    </div>
  );
}
