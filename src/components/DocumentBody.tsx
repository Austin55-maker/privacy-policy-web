import React from 'react';
import { ShieldAlert, UserX, Activity, RefreshCw, Mail, Check } from 'lucide-react';
import { PolicySection } from '../types';
import { highlightText } from '../utils';

// Static mapping for Icon names to avoid unsafe dynamic strings
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldAlert,
  UserX,
  Activity,
  RefreshCw,
  Mail,
};

interface DocumentBodyProps {
  sections: PolicySection[];
  searchQuery: string;
  fontSizeClass: string;
  densityClass: string;
  activeAnchor: string;
  onSectionClick: (id: string) => void;
}

export default function DocumentBody({
  sections,
  searchQuery,
  fontSizeClass,
  densityClass,
  activeAnchor,
  onSectionClick,
}: DocumentBodyProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
      {/* Table of Contents Mini Sidebar (no-print) */}
      <aside className="lg:col-span-1 no-print">
        <div className="sticky top-20 bg-black/[0.01] p-4 border border-black/5 rounded-none">
          <p className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-zinc-500 mb-3.5 block">
            Navigation Index
          </p>
          <nav className="space-y-1">
            {sections.map((section) => {
              const IconComponent = ICON_MAP[section.icon] || ShieldAlert;
              const isActive = activeAnchor === section.id;
              
              return (
                <button
                  key={section.id}
                  onClick={() => onSectionClick(section.id)}
                  id={`nav-anchor-${section.id}`}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs transition-all ${
                    isActive
                      ? 'bg-[#1A1A1A] text-white font-medium font-serif italic'
                      : 'text-zinc-600 hover:bg-black/5 hover:text-black'
                  }`}
                >
                  <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-zinc-200' : 'text-zinc-400'}`} />
                  <span className="truncate">{section.title.split('. ')[1] || section.title}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 pt-4 border-t border-black/10 text-[10px] text-zinc-500 space-y-2 font-serif italic">
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>No Cookies Utilized</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>No Location Storage</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Legal Clauses block */}
      <main className="lg:col-span-3 space-y-12 print-card">
        {sections.map((section, index) => {
          const isHighlightedAnchor = activeAnchor === section.id;
          const romanNumeral = ['I', 'II', 'III', 'IV', 'V'][index] || `0${index + 1}`;

          return (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-24 transition-all duration-300 ${
                isHighlightedAnchor ? 'bg-black/[0.02] -mx-4 px-4 py-4 border border-black/5' : ''
              }`}
            >
              {/* Header */}
              <div className="flex flex-col mb-4">
                <div className="text-[10px] uppercase tracking-[0.4em] font-sans font-bold text-zinc-400 mb-2.5 flex items-center">
                  <span className="w-8 h-[1px] bg-black/15 mr-3 block shrink-0" />
                  <span>Clause {romanNumeral}</span>
                </div>
                <h3 className="font-serif text-2xl font-normal italic text-[#1A1A1A] pb-1.5 border-b border-black/10">
                  {highlightText(section.title.includes('. ') ? section.title.split('. ')[1] : section.title, searchQuery)}
                </h3>
              </div>

              {/* Content Body */}
              <div className={`${densityClass} ${fontSizeClass} text-zinc-800 leading-relaxed font-sans space-y-4`}>
                <p className="font-serif text-[1.05rem] leading-snug text-zinc-900 md:text-zinc-800">
                  {highlightText(section.content, searchQuery)}
                </p>

                {/* Bullets List if available */}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-none space-y-3.5 pl-4 border-l-2 border-black/10 mt-3 text-zinc-700">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm">
                        <span className="text-zinc-400 mt-2 shrink-0 block w-1 h-1 rounded-full bg-black/40" />
                        <span className="font-sans text-zinc-700 leading-relaxed">
                          {highlightText(bullet, searchQuery)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Subtext description */}
                {section.subText && (
                  <p className="text-xs text-zinc-500 italic pt-1 font-serif">
                    {highlightText(section.subText, searchQuery)}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
