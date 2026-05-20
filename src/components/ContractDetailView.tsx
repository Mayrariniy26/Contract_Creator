import React from 'react';
import { Contract, AppSettings } from '../types';
import { ArrowLeft, Printer, CheckCircle, FileText, Download } from 'lucide-react';
import ContractPreview from './ContractPreview';

interface ContractDetailViewProps {
  contract: Contract;
  settings: AppSettings;
  onBack: () => void;
  onEdit: () => void;
}

export default function ContractDetailView({
  contract,
  settings,
  onBack,
  onEdit
}: ContractDetailViewProps) {
  
  // Triggers browser native print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Detail Action Bar - Marked with no-print */}
      <div className="bg-white border border-[#EBE7DF] rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4 no-print">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#7A746B] hover:text-[#131E33] bg-neutral-50 hover:bg-neutral-100 border border-[#EBE7DF] px-3.5 py-2' rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4 text-[#B48F57]" /> Back to Registry
        </button>

        <div className="flex items-center gap-2">
          
          <span className="text-xs text-[#7A746B] font-mono select-none flex items-center gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            File: {contract.id}
          </span>

          <button
            onClick={onEdit}
            className="text-xs font-semibold text-[#131E33] bg-[#FAF9F5] hover:bg-neutral-100 border border-[#EBE7DF] px-4 py-2.5 rounded-xl transition"
          >
            Edit Fields
          </button>

          <button
            onClick={handlePrint}
            id="print-action-button"
            className="flex items-center gap-2 bg-[#131E33] hover:bg-[#1E2E4E] text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition"
          >
            <Printer className="w-4 h-4 text-[#B48F57]" /> Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Instructional Callout - Marked with no-print */}
      <div className="p-4 bg-amber-50/50 border border-[#F3ECE0]/50 rounded-xl flex items-start gap-3 no-print text-[#7A746B] leading-relaxed">
        <FileText className="w-5 h-5 text-[#B48F57] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <p className="font-bold text-[#131E33]">A4 Swiss Print-Ready Output Calibration</p>
          <p>
            When you click <strong>"Print / Save as PDF"</strong>, the browser's print engine will load. We have configured styling parameters to safely isolate and fit both pages onto standard A4 paper, hiding sidebars, backgrounds, and action bars automatically. Ensure headers and footers are unchecked in your print dialog under "More Settings" for a clean look.
          </p>
        </div>
      </div>

      {/* Centered Document Core (Isolated, will stay visible during print!) */}
      <div className="flex justify-center flex-col items-center">
        <div className="w-full relative shadow-2xl rounded-2xl bg-white focus:outline-none select-none">
          {/* Centered actual document */}
          <ContractPreview 
            contract={contract} 
            legalTextDefault={settings.defaultLegalText} 
          />
        </div>
      </div>

    </div>
  );
}
