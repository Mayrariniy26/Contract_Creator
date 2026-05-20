import React from 'react';
import { Contract } from '../types';

interface ContractPreviewProps {
  contract: Partial<Contract>;
  legalTextDefault: string;
}

export default function ContractPreview({ contract, legalTextDefault }: ContractPreviewProps) {
  // Use fallbacks for previewing while the user fills out the form
  const employer = contract.employer || {
    companyName: 'Company Name',
    contactPerson: 'Authorized Signatory',
    street: 'Street address',
    zip: 'PLZ',
    city: 'City',
    roleText: 'Arbeitgeberin',
    logo: '',
    signature: ''
  };

  const employee = contract.employee || {
    name: 'Employee Full Name',
    street: 'Street address',
    zip: 'PLZ',
    city: 'City',
    roleText: 'Arbeitnehmer',
    signature: ''
  };

  const details = contract.details || {
    title: 'Arbeitsvertrag',
    startDate: '',
    durationType: 'unbefristet',
    probationPeriod: '3',
    noticePeriod: '3 Monate',
    workLocation: 'Work Address',
    jobRole: 'Desired Job Title',
    workPercentage: '100',
    weeklyHours: '42',
    salaryCurrency: 'CHF',
    salaryAmount: '0',
    salaryPaymentDate: '25.',
    place: 'Zurich',
    contractDate: ''
  };

  const legalText = contract.legalTextOverride || legalTextDefault;

  // Formatting Swiss date logic e.g. "2026-05-20" -> "20. Mai 2026" or "20.5.2026"
  const formatSwissDate = (dateStr?: string) => {
    if (!dateStr) return '__________';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
    } catch {
      return dateStr;
    }
  };

  // Human reader duration
  const getDurationText = () => {
    if (details.durationType === 'befristet') {
      return `Das Arbeitsverhältnis wird befristet abgeschlossen und endet am ${
        details.endDate ? formatSwissDate(details.endDate) : '________'
      }, ohne dass es einer separaten Kündigung bedarf.`;
    }
    return `Das Arbeitsverhältnis wird auf unbestimmte Zeit geschlossen.`;
  };

  return (
    <div id="contract-document" className="print-container w-full bg-white text-slate-900 mx-auto select-none overflow-hidden sm:shadow-lg rounded-xl border border-[#DCD9D0] font-sans">
      
      {/* ================= PAGE 1 ================= */}
      <div className="p-12 relative min-h-[1100px] flex flex-col justify-between border-b border-dashed border-[#EBE7DF] bg-white print:border-none print:shadow-none">
        
        <div className="space-y-8">
          {/* Header Block */}
          <div className="flex justify-between items-start">
            {/* Left Letterhead */}
            <div className="text-xs uppercase tracking-widest text-[#7A746B] font-medium max-w-[280px]">
              <p className="font-bold text-[#131E33] text-sm tracking-normal capitalize">{employer.companyName}</p>
              <p className="normal-case text-[11px] mt-0.5 text-slate-500 leading-normal">
                {employer.street}<br />
                {employer.zip} {employer.city}
              </p>
            </div>

            {/* Right Logo */}
            <div className="h-16 flex items-center justify-end">
              {employer.logo ? (
                <img 
                  src={employer.logo} 
                  referrerPolicy="no-referrer"
                  placeholder="Company branding"
                  className="max-h-16 max-w-[200px] object-contain object-right" 
                  alt="Company Logo"
                />
              ) : (
                <div className="text-right border-r-2 border-amber-600 pr-3.5 py-1">
                  <h4 className="font-display font-bold text-sm tracking-widest text-[#131E33]">CONFIDENTIAL</h4>
                  <p className="text-[9px] text-[#7A746B] font-mono uppercase tracking-widest">Swiss Employment Attest</p>
                </div>
              )}
            </div>
          </div>

          <div className="w-full h-0.5 bg-[#131E33] opacity-10" />

          {/* Title */}
          <div className="text-center py-6 space-y-2">
            <h1 className="text-3xl font-serif italic font-semibold border-b border-stone-800 pb-3 mb-4 max-w-lg mx-auto text-slate-900">
              {details.title || 'Arbeitsvertrag'}
            </h1>
            <p className="text-[10px] text-stone-500 font-sans uppercase tracking-widest leading-none">
              In Übereinstimmung mit dem Schweizerischen Obligationenrecht (OR)
            </p>
          </div>

          {/* Signatory Metadata Addresses */}
          <div className="grid grid-cols-2 gap-8 py-4 text-xs text-slate-800">
            {/* Employer Card */}
            <div className="bg-[#FAF9F6] p-4.5 rounded border border-stone-200/80 space-y-2.5">
              <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider block">Arbeitgeberin:</span>
              <div className="font-bold text-slate-900 leading-snug">{employer.companyName}</div>
              <div className="text-slate-600 leading-relaxed">
                {employer.street}<br />
                {employer.zip} {employer.city}
              </div>
              <div className="text-[11px] text-stone-400 italic pt-1 border-t border-stone-200">
                vertreten durch {employer.contactPerson || 'die Gesellschaft'}
              </div>
            </div>

            {/* Employee Card */}
            <div className="bg-[#FAF9F6] p-4.5 rounded border border-stone-200/80 space-y-2.5">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Arbeitnehmer/In:</span>
              <div className="font-bold text-slate-900 leading-snug">{employee.name || '________________'}</div>
              <div className="text-slate-600 leading-relaxed">
                {employee.street || '________________'}<br />
                {employee.zip || '____'} {employee.city || '________________'}
              </div>
              <div className="text-[11px] text-stone-400 italic pt-1 border-t border-stone-200">
                Anstellungs-Kategorie: {employee.roleText || 'Arbeitnehmer'}
              </div>
            </div>
          </div>

          {/* Introduction Clause */}
          <div className="text-xs text-slate-600 leading-relaxed">
            Die oben genannten Parteien schliessen hiermit auf der Grundlage des Schweizerischen Obligationenrechts (Art. 319 ff. OR) den folgenden Arbeitsvertrag ab:
          </div>

          {/* Contract Core Paragraphs */}
          <div className="space-y-5.5 text-xs text-slate-850">
            
            {/* Clause 1 */}
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900">1. Arbeitsbeginn</h4>
              <p className="leading-relaxed">
                Der Arbeitnehmer tritt die Stelle am <span className="font-semibold underline text-[#131E33]">{formatSwissDate(details.startDate)}</span> an.
              </p>
            </div>

            {/* Clause 2 */}
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900">2. Dauer &amp; Kündigung</h4>
              <p className="leading-relaxed">
                {getDurationText()} Die Probezeit beträgt <span className="font-semibold">{details.probationPeriod || '3'} Monate</span>. Während der Probezeit beträgt die Kündigungsfrist <span className="font-semibold">{details.noticePeriod || '7'} Kalendertage</span>. Nach Ablauf der Probezeit gelten die gesetzlichen Kündigungsfristen gemäss Art. 335c OR, sofern nichts anderes schriftlich vereinbart ist.
              </p>
            </div>

            {/* Clause 3 */}
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900">3. Arbeitsort</h4>
              <p className="leading-relaxed">
                Der Hauptarbeitsort des Arbeitnehmers befindet sich in <span className="font-semibold">{details.workLocation || '________________'}</span>. Reisetätigkeiten oder vorübergehende Einsätze an anderen Standorten der Arbeitgeberin bleiben vorbehalten.
              </p>
            </div>

            {/* Clause 4 */}
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900">4. Funktion &amp; Tätigkeit</h4>
              <p className="leading-relaxed">
                Der Arbeitnehmer wird als <span className="font-semibold text-slate-950 underline">{details.jobRole || '________________'}</span> beschäftigt. Der genaue Aufgabenbereich sowie die damit verbundenen Zuständigkeiten richten sich nach der entsprechenden Stellenbeschreibung und den Weisungen der Geschäftsleitung.
              </p>
            </div>

            {/* Clause 5 */}
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900">5. Arbeitszeit &amp; Auslastung</h4>
              <p className="leading-relaxed">
                Das vereinbarte Arbeitspensum beträgt <span className="font-semibold">{details.workPercentage || '100'}%</span>. Die wöchentliche Normalarbeitszeit beträgt <span className="font-semibold">{details.weeklyHours || '42'} Stunden</span> bei einem Arbeitspensum von 100%. Überstunden und Mehrarbeit werden nach den betrieblichen Richtlinien geregelt.
              </p>
            </div>

          </div>
        </div>

        {/* Footer Page 1 */}
        <div className="pt-6 border-t border-[#F0EDE6] flex justify-between text-[10px] text-[#7A746B] font-mono">
          <span>{employer.companyName} — {employee.name || 'Arbeitnehmer/in'}</span>
          <span className="font-semibold uppercase tracking-wider">Seite 1 / 2</span>
        </div>
      </div>

      {/* ================= PAGE 2 ================= */}
      <div className="p-12 relative min-h-[1100px] flex flex-col justify-between bg-white print:page-break">
        
        <div className="space-y-8">
          
          {/* Page 2 Mini-Header */}
          <div className="flex justify-between items-center text-[10px] text-[#7A746B] uppercase tracking-wider border-b border-[#F0EDE6] pb-3">
            <span>Zusatzvertrag &amp; Unterschriften</span>
            <span>Ref: {details.title} — {employee.name || 'A.N.'}</span>
          </div>

          <div className="space-y-6 text-xs text-slate-850">
            {/* Clause 6 */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900">6. Gehalt / Ferien / Auszahlung</h4>
              <p className="leading-relaxed">
                Der vertraglich geschuldete Bruttolohn beträgt brutto{' '}
                <span className="font-extrabold text-[#131E33] underline">
                  {details.salaryCurrency || 'CHF'} {details.salaryAmount || '0.-'}
                </span>{' '}
                inkl. 13. Monatslohn und Ferienanspruch und ist dem Arbeitnehmer jeweils zum{' '}
                <span className="font-semibold">{details.salaryPaymentDate || '25.'}</span> eines jeden Monats auszubezahlen. 
              </p>
              <p className="leading-relaxed">
                Der Ferienanspruch richtet sich nach den gesetzlichen Bestimmungen und beträgt 5 Wochen pro Kalenderjahr (bzw. pro rata temporis bei unterjährigem Eintritt oder Teilzeitpensum).
              </p>
            </div>

            {/* Clause 7 - Legal boilerplate text area editable */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900">7. Rechtliche Grundlage &amp; Schlussbestimmungen</h4>
              <p className="leading-relaxed whitespace-pre-wrap text-slate-700 bg-neutral-50 p-4 rounded-lg border border-[#EBE7DF]/70 italic">
                {legalText}
              </p>
            </div>

            {/* Signature Placement Datum */}
            <div className="pt-4 text-xs font-semibold text-[#131E33]">
              Ort, Datum: <span className="underline">{details.place || '__________'}</span>, den{' '}
              <span className="underline">{formatSwissDate(details.contractDate)}</span>
            </div>

          </div>

          {/* SIGNATURE SECTION */}
          <div className="grid grid-cols-2 gap-12 pt-12">
            
            {/* Employer Signature Block */}
            <div className="space-y-4 border-t border-slate-300 pt-4 flex flex-col justify-between h-36">
              <span className="text-[10px] font-bold text-[#7A746B] uppercase tracking-wider uppercase">
                FÜR DIE ARBEITGEBERIN ({employer.companyName})
              </span>
              
              {/* Image signature */}
              <div className="h-16 flex items-center justify-center">
                {employer.signature ? (
                  <img 
                    src={employer.signature} 
                    referrerPolicy="no-referrer"
                    alt="Employer signature" 
                    className="max-h-16 object-contain"
                  />
                ) : (
                  <div className="text-[11px] text-[#A39E93] italic font-mono select-none">
                    Unterschrift ausstehend
                  </div>
                )}
              </div>
              
              <div className="text-[11px] border-t border-dotted border-slate-200 pt-1 text-slate-600">
                {employer.contactPerson || 'ppa. Prokurist'}
              </div>
            </div>

            {/* Employee Signature Block */}
            <div className="space-y-4 border-t border-slate-300 pt-4 flex flex-col justify-between h-36">
              <span className="text-[10px] font-bold text-[#7A746B] uppercase tracking-wider uppercase">
                DER ARBEITNEHMER ({employee.name || 'Kandidat'})
              </span>
              
              {/* Image signature */}
              <div className="h-16 flex items-center justify-center">
                {employee.signature ? (
                  <img 
                    src={employee.signature} 
                    referrerPolicy="no-referrer"
                    alt="Employee signature" 
                    className="max-h-16 object-contain"
                  />
                ) : (
                  <div className="text-[11px] text-[#A39E93] italic font-mono select-none">
                    Unterschrift ausstehend
                  </div>
                )}
              </div>
              
              <div className="text-[11px] border-t border-dotted border-slate-200 pt-1 text-slate-600">
                {employee.name || 'Unterschrift des Angestellten'}
              </div>
            </div>

          </div>

        </div>

        {/* Footer Page 2 */}
        <div className="pt-6 border-t border-[#F0EDE6] flex justify-between text-[10px] text-[#7A746B] font-mono">
          <span>{employer.companyName} — {employee.name || 'Arbeitnehmer/in'}</span>
          <span className="font-semibold uppercase tracking-wider">Seite 2 / 2</span>
        </div>
      </div>

    </div>
  );
}
