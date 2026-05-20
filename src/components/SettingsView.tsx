import React, { useState, useRef } from 'react';
import { AppSettings, EmployerProfile } from '../types';
import { Save, CheckCircle, Upload, Trash2, Eye, Building2, UserCheck } from 'lucide-react';
import { PREMIUM_LOGO_SVG, SIGNATURE_EMPLOYER_SVG } from '../utils/dummyData';

interface SettingsViewProps {
  settings: AppSettings;
  onSaveSettings: (settings: Partial<AppSettings>) => void;
}

export default function SettingsView({ settings, onSaveSettings }: SettingsViewProps) {
  const [profile, setProfile] = useState<EmployerProfile>({ ...settings.defaultEmployer });
  const [showSavedNotification, setShowSavedNotification] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const signatureInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'logo' | 'signature') => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size exceeds the 2MB recommendation threshold.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUpload = (field: 'logo' | 'signature') => {
    setProfile(prev => ({ ...prev, [field]: '' }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      defaultEmployer: profile
    });
    setShowSavedNotification(true);
    setTimeout(() => setShowSavedNotification(false), 3000);
  };

  const restoreSystemDefaults = () => {
    if (confirm('Revert defaults to pre-configured system assets?')) {
      setProfile({
        companyName: 'Vectra Capital AG',
        contactPerson: 'Dr. Beat Kaelin',
        street: 'Bahnhofstrasse 45',
        zip: '8001',
        city: 'Zürich',
        roleText: 'Arbeitgeberin (Vectra Capital AG)',
        logo: PREMIUM_LOGO_SVG,
        signature: SIGNATURE_EMPLOYER_SVG
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Introduction */}
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-serif italic font-semibold text-slate-900">Company Profile Settings</h3>
          <p className="text-xs text-stone-500 mt-1">
            Specify the default employer corporate details, logos, and signatures. Saved entries automatically populate all newly-instantiated contracts.
          </p>
        </div>
        <button
          onClick={restoreSystemDefaults}
          className="text-xs font-semibold text-[#C5A059] hover:text-[#B38D4A] hover:underline cursor-pointer"
        >
          Reset to Mock Assets
        </button>
      </div>

      {showSavedNotification && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-850 px-5 py-4 rounded-xl text-sm flex items-center gap-3 animate-fade-in shadow-xs">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <div className="font-medium">
            Company credentials updated and cached offline!
          </div>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Top Split details cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1: Employer Address details */}
          <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <Building2 className="w-5 h-5 text-[#C5A059]" />
              <h4 className="font-serif italic font-bold text-slate-900 text-sm">Corporate Legal Address</h4>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1">Company legal name</label>
                <input
                  type="text"
                  name="companyName"
                  value={profile.companyName}
                  onChange={handleTextChange}
                  className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-3.5 py-2 text-sm text-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1">Street and Number</label>
                <input
                  type="text"
                  name="street"
                  value={profile.street}
                  onChange={handleTextChange}
                  className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-3.5 py-2 text-sm text-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-stone-500 mb-1">Postal Code (PLZ)</label>
                  <input
                    type="text"
                    name="zip"
                    value={profile.zip}
                    onChange={handleTextChange}
                    className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-3.5 py-2 text-sm text-slate-800"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-stone-500 mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={profile.city}
                    onChange={handleTextChange}
                    className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-3.5 py-2 text-sm text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Contact Signatory & Role Label */}
          <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <UserCheck className="w-5 h-5 text-[#C5A059]" />
              <h4 className="font-serif italic font-bold text-slate-900 text-sm">Signatory &amp; Role Text</h4>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1">Signatory Authorized Officer</label>
                <input
                  type="text"
                  name="contactPerson"
                  value={profile.contactPerson}
                  onChange={handleTextChange}
                  className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-3.5 py-2 text-sm text-slate-800"
                  placeholder="e.g. Dr. Beat Kaelin, Managing Director"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1">Employer Label (e.g. for contracts)</label>
                <input
                  type="text"
                  name="roleText"
                  value={profile.roleText}
                  onChange={handleTextChange}
                  className="w-full bg-[#FAF9F6] border border-stone-200 focus:border-[#C5A059] focus:outline-none rounded-lg px-3.5 py-2 text-sm text-slate-800"
                  placeholder="e.g. Arbeitgeberin (Vectra Capital AG)"
                  required
                />
              </div>

              <div className="rounded-lg bg-[#FAF9F6] p-3 text-[11px] text-stone-500 leading-relaxed border border-stone-200/80">
                <strong>German Swiss Standard:</strong> Under Swiss Code of Obligations, the employer is usually referred to as "die Arbeitgeberin" (feminine gender matching "Die Gesellschaft / Aktiengesellschaft").
              </div>
            </div>
          </div>

        </div>

        {/* Upload fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Company Logo Upload */}
          <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-xs space-y-4">
            <h4 className="font-serif italic font-medium text-sm text-slate-905">Company Logo (Optional)</h4>
            
            <div className="flex items-center gap-4">
              {profile.logo ? (
                <div className="relative border border-stone-200 rounded-lg p-3 bg-white w-32 h-20 flex items-center justify-center overflow-hidden">
                  <img src={profile.logo} referrerPolicy="no-referrer" alt="Uploaded Logo" className="max-h-full max-w-full object-contain" />
                  <button
                    type="button"
                    onClick={() => clearUpload('logo')}
                    className="absolute top-1 right-1 bg-red-105 text-red-600 hover:bg-red-200 p-1 rounded-full transition cursor-pointer"
                    title="Remove Logo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div 
                  onClick={() => logoInputRef.current?.click()}
                  className="w-32 h-20 rounded-lg border border-dashed border-stone-300 bg-[#FAF9F6] hover:bg-neutral-50 flex flex-col items-center justify-center cursor-pointer transition text-center p-2"
                >
                  <Upload className="w-5 h-5 text-stone-400 mb-1" />
                  <span className="text-[10px] text-stone-500 font-medium leading-none">Upload PNG/SVG</span>
                </div>
              )}
              
              <div className="flex-1 space-y-1">
                <input
                  type="file"
                  ref={logoInputRef}
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'logo')}
                  className="hidden"
                />
                <p className="text-xs font-semibold text-slate-850">Visual Header Branding</p>
                <p className="text-[11px] text-stone-500 leading-normal">
                  Displays in the top-right corner of Page 1. Clean SVG or small PNG works best. Minimal height recommended.
                </p>
              </div>
            </div>
          </div>

          {/* Employer Signature Upload */}
          <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-xs space-y-4">
            <h4 className="font-serif italic font-medium text-sm text-slate-905">Authorized Signature (Default)</h4>
            
            <div className="flex items-center gap-4">
              {profile.signature ? (
                <div className="relative border border-stone-200 rounded-lg p-3 bg-white w-32 h-20 flex items-center justify-center overflow-hidden">
                  <img src={profile.signature} referrerPolicy="no-referrer" alt="Uploaded Signature" className="max-h-full max-w-full object-contain" />
                  <button
                    type="button"
                    onClick={() => clearUpload('signature')}
                    className="absolute top-1 right-1 bg-red-105 text-red-600 hover:bg-red-200 p-1 rounded-full transition cursor-pointer"
                    title="Remove Signature"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div 
                  onClick={() => signatureInputRef.current?.click()}
                  className="w-32 h-20 rounded-lg border border-dashed border-stone-300 bg-[#FAF9F6] hover:bg-neutral-50 flex flex-col items-center justify-center cursor-pointer transition text-center p-2"
                >
                  <Upload className="w-5 h-5 text-stone-400 mb-1" />
                  <span className="text-[10px] text-stone-500 font-medium leading-none">Upload Sign</span>
                </div>
              )}
              
              <div className="flex-1 space-y-1">
                <input
                  type="file"
                  ref={signatureInputRef}
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'signature')}
                  className="hidden"
                />
                <p className="text-xs font-semibold text-slate-850">Official Signature</p>
                <p className="text-[11px] text-stone-500 leading-normal">
                  Prints in the bottom authorized signatory field of the completed Arbeitsvertrag. Transparent background recommended.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Submit Save */}
        <div className="pt-4 border-t border-stone-200 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-7 py-3 rounded-lg text-sm font-semibold transition shadow-xs cursor-pointer active:scale-95"
          >
            <Save className="w-4.5 h-4.5 text-[#C5A059]" /> Save Profile Coordinates
          </button>
        </div>

      </form>
    </div>
  );
}
