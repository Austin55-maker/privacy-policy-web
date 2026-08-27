import React from 'react';
import { Shield, ShieldCheck, Mail, Calendar, Building, Printer, Copy, Check, FileDown } from 'lucide-react';
import { POLICY_METADATA } from '../data';

interface DocumentHeaderProps {
  onPrint: () => void;
  onCopyAll: () => void;
  copied: boolean;
}

export default function DocumentHeader({ onPrint, onCopyAll, copied }: DocumentHeaderProps) {
  return (
    <header className="border-b border-black/10 pb-8 mb-8">
      {/* Verification Badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
        <div className="inline-flex items-center gap-2 bg-black text-white border border-black px-3.5 py-1.5 text-xs font-serif italic tracking-wide">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Verified Zero-Data Collection Architecture</span>
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
          </span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPrint}
            id="btn-print-ctrl"
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-zinc-650 hover:text-black bg-white hover:bg-zinc-100 px-3 py-1.5 border border-black/15 transition-all"
            title="Print or Save as PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
          
          <button
            onClick={onCopyAll}
            id="btn-copy-ctrl"
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-zinc-650 hover:text-black bg-white hover:bg-zinc-100 px-3 py-1.5 border border-black/15 transition-all"
            title="Copy entire policy text"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Text</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editorial Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-2 pb-2">
        <div className="max-w-xl">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500 mb-2">Legal Operations / Compliance</p>
          <h1 className="font-serif text-5xl sm:text-6xl italic leading-none tracking-tight text-[#1A1A1A]">
            Privacy Policy
          </h1>
        </div>
        <div className="md:text-right">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500 mb-1">Publisher</p>
          <p className="text-2xl font-serif tracking-tight text-[#1A1A1A]">{POLICY_METADATA.companyName}</p>
        </div>
      </div>

      {/* Metadata Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 bg-black/[0.02] p-5 border border-black/5 text-xs">
        <div className="flex items-start gap-2.5 text-[#1A1A1A]">
          <Calendar className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-zinc-500 uppercase tracking-widest font-sans font-bold text-[9px] mb-1">Effective Date</p>
            <p className="font-serif text-sm italic text-zinc-800">{POLICY_METADATA.effectiveDate}</p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-[#1A1A1A]">
          <Building className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-zinc-500 uppercase tracking-widest font-sans font-bold text-[9px] mb-1">Publisher Entity</p>
            <p className="font-serif text-sm italic text-zinc-800">{POLICY_METADATA.companyName}</p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-[#1A1A1A]">
          <Mail className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-zinc-500 uppercase tracking-widest font-sans font-bold text-[9px] mb-1">Official Inquiry Email</p>
            <a 
              href={`mailto:${POLICY_METADATA.contactEmail}`}
              id="header-email-link"
              className="font-serif text-sm italic text-zinc-800 hover:underline transition-colors block truncate"
            >
              {POLICY_METADATA.contactEmail}
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Scorecard Widgets */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6 no-print">
        {[
          { label: 'Anonymous Usage', value: '100% Secure', desc: 'No Registration Required' },
          { label: 'Personal Information', value: 'Zero Collected', desc: 'No Inputs/Forms' },
          { label: 'Cloud Logging/Storage', value: '0 Bytes Logged', desc: 'Local Context Only' }
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-black/10 p-3 sm:p-4 rounded-none text-center">
            <p className="text-[9px] text-zinc-400 uppercase tracking-widest font-bold mb-1.5">{stat.label}</p>
            <p className="text-sm sm:text-base font-serif italic font-semibold text-[#1A1A1A]">{stat.value}</p>
            <p className="text-[10px] text-zinc-500 mt-1 hidden sm:block italic font-sans">{stat.desc}</p>
          </div>
        ))}
      </div>
    </header>
  );
}
