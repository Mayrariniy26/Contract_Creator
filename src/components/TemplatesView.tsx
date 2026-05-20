import React, { useState } from 'react';
import { AppSettings } from '../types';
import { FileText, Save, Info, RefreshCw, CheckCircle } from 'lucide-react';

interface TemplatesViewProps {
  settings: AppSettings;
  onSaveSettings: (settings: Partial<AppSettings>) => void;
}

export default function TemplatesView({ settings, onSaveSettings }: TemplatesViewProps) {
  const [templateTitle, setTemplateTitle] = useState(settings.templateTitle);
  const [legalText, setLegalText] = useState(settings.defaultLegalText);
  const [showSavedNotification, setShowSavedNotification] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      templateTitle,
      defaultLegalText: legalText
    });
    setShowSavedNotification(true);
    setTimeout(() => setShowSavedNotification(false), 3000);
  };

  const resetToDefault = () => {
    if (confirm('Are you sure you want to revert template definitions back to Swiss default templates?')) {
      setTemplateTitle('Arbeitsvertrag');
      setLegalText(
        `Alle übrigen Punkte werden gemäss den Anstellungsbedingungen in ihrer jeweils aktuellen Fassung geregelt. Sie sind integrierender Bestandteil dieses Vertrags und werden als Anhang beigefügt. Durch die Unterzeichnung dieses Arbeitsvertrags erklärt der/die Arbeitnehmer/in sein/ihr ausdrückliches Einverständnis damit.\nDarüber hinaus ist Schweizer Recht anwendbar.`
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Introduction */}
      <div>
        <h3 className="text-2xl font-display font-bold text-[#131E33]">Legal Templates Editor</h3>
        <p className="text-xs text-[#7A746B] mt-1">
          Customize default legal boilerplate clauses and text outlines. Safe changes apply globally to all newly generated contracts.
        </p>
      </div>

      {showSavedNotification && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-850 px-5 py-4 rounded-xl text-sm flex items-center gap-3 animate-fade-in shadow-xs">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <div className="font-medium">
            Template presets updated successfully! All future contracts will now inherit these definitions.
          </div>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white border border-[#EBE7DF] rounded-2xl p-7 shadow-xs space-y-6">
        
        {/* Template Title */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#131E33]">
            Default Contract Header Title
          </label>
          <input
            type="text"
            value={templateTitle}
            onChange={(e) => setTemplateTitle(e.target.value)}
            className="w-full bg-[#FDFBF9] border border-[#EBE7DF] focus:border-[#B48F57] focus:outline-none rounded-xl px-4.5 py-3 text-sm text-[#131E33]"
            placeholder="e.g. Arbeitsvertrag, Anstellungsvertrag"
            required
          />
          <p className="text-[11px] text-[#7A746B]">
            This is printed in bold capitals at the top center of page 1 of the generated PDF.
          </p>
        </div>

        {/* Legal Text Area */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="block text-sm font-semibold text-[#131E33]">
              Default Legal Clauses &amp; Jurisdiction (Paragraph 7 onwards)
            </label>
            <button
              type="button"
              onClick={resetToDefault}
              className="text-xs font-semibold text-amber-700 hover:text-amber-850 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Revert to Default
            </button>
          </div>
          <textarea
            rows={8}
            value={legalText}
            onChange={(e) => setLegalText(e.target.value)}
            className="w-full bg-[#FDFBF9] border border-[#EBE7DF] focus:border-[#B48F57] focus:outline-none rounded-xl p-4.5 text-sm text-[#131E33] leading-relaxed font-sans"
            placeholder="Enter standard boilerplate, legal regulations, references to the Swiss code of obligations (OR)..."
            required
          />
          <p className="text-[11px] text-[#7A746B]">
            This clause governs everything not explicitly customized above. Fits securely within the legal guidelines of Swiss employment legislation.
          </p>
        </div>

        {/* Dynamic Placeholder Guide */}
        <div className="bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-800">
            <Info className="w-4 h-4 text-[#B48F57]" />
            <h5 className="text-xs font-bold text-[#131E33] uppercase tracking-wider">Dynamic Placeholders Guide</h5>
          </div>
          <p className="text-xs text-[#7A746B] leading-relaxed">
            When drafting the wizard, variables like <code className="bg-[#ECE9E0] px-1 py-0.5 rounded text-slate-800 font-mono">Date</code>, <code className="bg-[#ECE9E0] px-1 py-0.5 rounded text-slate-800 font-mono">Employee</code>, and <code className="bg-[#ECE9E0] px-1 py-0.5 rounded text-slate-800 font-mono">Salary</code> are injected automatically under organized sections (1. Arbeitsbeginn, 2. Dauer, etc.) following professional guidelines. 
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px] text-slate-600 font-medium">
            <div className="bg-white px-2.5 py-1.5 rounded border border-[#EBE7DF]">1. Arbeitsbeginn</div>
            <div className="bg-white px-2.5 py-1.5 rounded border border-[#EBE7DF]">2. Dauer / Kündigung</div>
            <div className="bg-white px-2.5 py-1.5 rounded border border-[#EBE7DF]">3. Arbeitsort &amp; Scope</div>
            <div className="bg-white px-2.5 py-1.5 rounded border border-[#EBE7DF]">6. Lohn, Bonus &amp; Ferien</div>
          </div>
        </div>

        {/* Save Triggers */}
        <div className="pt-4 border-t border-[#F0EDE6] flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-[#131E33] hover:bg-[#1E2E4E] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
          >
            <Save className="w-4.5 h-4.5 text-[#B48F57]" /> Save Preset Changes
          </button>
        </div>

      </form>
    </div>
  );
}
