/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Search, RotateCcw, AlertCircle, Sparkles, Sliders, Type, HelpCircle, Eye, ShieldCheck, Mail } from 'lucide-react';
import { POLICY_SECTIONS, POLICY_METADATA } from './data';
import { UserPreferences } from './types';
import DocumentHeader from './components/DocumentHeader';
import DocumentBody from './components/DocumentBody';
import ContactCard from './components/ContactCard';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState('introduction');
  const [preferences, setPreferences] = useState<UserPreferences>({
    fontSize: 'base',
    density: 'comfortable',
    isHighContrast: false,
  });

  // Calculate search match counts
  const [matchCount, setMatchCount] = useState(0);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setMatchCount(0);
      return;
    }
    const query = searchQuery.toLowerCase().trim();
    let count = 0;
    POLICY_SECTIONS.forEach((section) => {
      const titleMatches = (section.title.toLowerCase().match(new RegExp(query, 'g')) || []).length;
      const contentMatches = (section.content.toLowerCase().match(new RegExp(query, 'g')) || []).length;
      let bulletMatches = 0;
      if (section.bullets) {
        section.bullets.forEach((bullet) => {
          bulletMatches += (bullet.toLowerCase().match(new RegExp(query, 'g')) || []).length;
        });
      }
      let subtextMatches = 0;
      if (section.subText) {
        subtextMatches += (section.subText.toLowerCase().match(new RegExp(query, 'g')) || []).length;
      }
      count += titleMatches + contentMatches + bulletMatches + subtextMatches;
    });
    setMatchCount(count);
  }, [searchQuery]);

  // Handle print commands
  const handlePrint = () => {
    window.print();
  };

  // Build beautifully formatted plaintext for copy interaction
  const handleCopyAll = () => {
    const text = `PRIVACY POLICY FOR PREMIUM DIGITS
Effective Date: ${POLICY_METADATA.effectiveDate}
Scope: Applies to ${POLICY_METADATA.policyScope}
Publisher Email: ${POLICY_METADATA.contactEmail}

At premium Digits, we value your privacy. We do not collect, request, or store any personal information from users. Our apps do not require sign-ins, registrations, or data input from you.

==================================================

${POLICY_SECTIONS.map((s) => {
  const bulletsStr = s.bullets ? s.bullets.map((b) => `  * ${b}`).join('\n') : '';
  const subtextStr = s.subText ? `\n  Note: ${s.subText}` : '';
  return `${s.title.toUpperCase()}\n\n${s.content}\n${bulletsStr}${subtextStr}`;
}).join('\n\n==================================================\n\n')}

==================================================
Contact/Inquiry: ${POLICY_METADATA.contactEmail}
Effective as of June 14, 2026.
`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleAnchorScroll = (id: string) => {
    setActiveAnchor(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Quick pre-set terms to guide search searches
  const quickTags = ['personal', 'analytics', 'email', 'crash', 'updates'];

  // Map settings to actual Tailwind responsive typography sizes
  const fontSizeClasses = {
    sm: 'text-xs sm:text-sm',
    base: 'text-sm sm:text-base',
    lg: 'text-base sm:text-lg',
    xl: 'text-lg sm:text-xl',
  };

  // Line height / leading configuration
  const densityClasses = {
    compact: 'space-y-3 leading-normal',
    comfortable: 'space-y-5 leading-relaxed',
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      preferences.isHighContrast ? 'bg-zinc-950 text-white selection:bg-yellow-400 selection:text-zinc-950' : 'bg-[#FAF9F6] text-[#1A1A1A]'
    }`}>
      {/* Interactive top controls (no-print) */}
      <div className={`sticky top-0 z-50 no-print border-b transition-colors shadow-xs ${
        preferences.isHighContrast ? 'bg-zinc-900/95 border-zinc-800' : 'bg-white/95 backdrop-blur-md border-black/10'
      }`}>
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className={`w-5 h-5 ${preferences.isHighContrast ? 'text-emerald-400' : 'text-zinc-800'}`} />
            <span className="font-serif text-sm italic tracking-wide font-medium">
              {POLICY_METADATA.companyName} Legal Console
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Contrast switch */}
            <button
              onClick={() => setPreferences(prev => ({ ...prev, isHighContrast: !prev.isHighContrast }))}
              id="btn-toggle-contrast"
              className={`inline-flex items-center gap-1.5 text-[10px] uppercase font-sans font-bold tracking-wider px-3 py-1.5 rounded-none border transition-colors ${
                preferences.isHighContrast
                  ? 'bg-zinc-800 border-zinc-700 text-yellow-400 hover:bg-zinc-700'
                  : 'bg-white border-black/15 text-zinc-650 hover:bg-zinc-50 hover:text-black hover:border-black/35'
              }`}
              title="Toggle high contrast dark reader"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{preferences.isHighContrast ? 'Light Mode' : 'High Contrast'}</span>
            </button>

            {/* Print action shortcut */}
            <button
              onClick={handlePrint}
              id="btn-print-shortcut"
              className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 hover:text-black transition-colors hidden sm:block"
            >
              Print Document
            </button>
          </div>
        </div>
      </div>

      {/* Main central container */}
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-16">
        {/* Document Frame */}
        <div className={`rounded-none border p-6 sm:p-10 md:p-16 transition-all ${
          preferences.isHighContrast
            ? 'bg-zinc-900 border-zinc-800 shadow-2xl shadow-black/40'
            : 'bg-white border-black/10 shadow-lg'
        } print-card`}>
          
          <DocumentHeader 
            onPrint={handlePrint}
            onCopyAll={handleCopyAll}
            copied={copied}
          />

          {/* Accessibility Settings Toolbar Panel (no-print) */}
          <div className={`no-print border-y my-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center ${
            preferences.isHighContrast ? 'border-zinc-800 text-zinc-300' : 'border-black/5 text-zinc-700'
          }`}>
            {/* Font Control */}
            <div className="flex items-center gap-3">
              <Type className="w-4 h-4 text-zinc-400 shrink-0" />
              <span className="text-xs uppercase tracking-wider font-bold font-sans min-w-[80px]">Text Size:</span>
              <div className="flex gap-1.5">
                {(['sm', 'base', 'lg', 'xl'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setPreferences(prev => ({ ...prev, fontSize: sz }))}
                    id={`btn-font-size-${sz}`}
                    className={`px-3 py-1.5 text-xs rounded-none transition-all uppercase font-semibold font-mono border ${
                      preferences.fontSize === sz
                        ? 'bg-[#1A1A1A] text-white border-black'
                        : preferences.isHighContrast
                        ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-750'
                        : 'bg-transparent text-zinc-500 border-black/5 hover:bg-black/5 hover:text-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Spacing density configuration */}
            <div className="flex items-center gap-3 md:justify-end">
              <Sliders className="w-4 h-4 text-zinc-400 shrink-0" />
              <span className="text-xs uppercase tracking-wider font-bold font-sans min-w-[80px]">Rhythm:</span>
              <div className="flex gap-1.5">
                {(['compact', 'comfortable'] as const).map((den) => (
                  <button
                    key={den}
                    onClick={() => setPreferences(prev => ({ ...prev, density: den }))}
                    id={`btn-spacing-${den}`}
                    className={`px-3 py-1.5 text-xs rounded-none transition-all capitalize font-semibold font-mono border ${
                      preferences.density === den
                        ? 'bg-[#1A1A1A] text-white border-black'
                        : preferences.isHighContrast
                        ? 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-750'
                        : 'bg-transparent text-zinc-500 border-black/5 hover:bg-black/5 hover:text-black'
                    }`}
                  >
                    {den}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Console interface (no-print) */}
          <div className="mb-8 no-print">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-zinc-400" />
              </div>
              <input
                id="policy-search-input"
                type="text"
                placeholder="Search privacy clauses, conditions, direct inquiry contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-12 py-2.5 rounded-none border transition-all text-sm outline-hidden ${
                  preferences.isHighContrast
                    ? 'bg-zinc-800/80 border-zinc-750 text-white placeholder-zinc-500 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400'
                    : 'bg-black/[0.01] border-black/15 text-zinc-900 placeholder-zinc-400 focus:border-black focus:bg-white focus:ring-0'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  id="btn-clear-search"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-zinc-400 hover:text-zinc-650"
                  title="Clear search term"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Keyword suggestions and count results */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-3.5 text-xs text-zinc-550">
              <div className="flex flex-wrap items-center gap-1.5 font-sans">
                <span className="text-zinc-400 font-bold uppercase tracking-wider text-[9px]">Filter keyterms:</span>
                {quickTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    id={`btn-tag-${tag}`}
                    className={`px-2.5 py-0.5 rounded-none hover:underline font-mono text-[11px] ${
                      searchQuery === tag
                        ? 'bg-yellow-500/20 text-yellow-800 font-bold'
                        : 'text-zinc-500 hover:text-black font-semibold'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>

              {searchQuery && (
                <div className={`p-1 px-2.5 rounded-none font-mono text-[10px] uppercase tracking-wider ${
                  matchCount > 0 
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/50' 
                    : 'bg-red-50 text-red-800 border border-red-200/50'
                }`}>
                  {matchCount} {matchCount === 1 ? 'match' : 'matches'} found
                </div>
              )}
            </div>
          </div>

          {/* Main Content Body */}
          <DocumentBody
            sections={POLICY_SECTIONS}
            searchQuery={searchQuery}
            fontSizeClass={fontSizeClasses[preferences.fontSize]}
            densityClass={densityClasses[preferences.density]}
            activeAnchor={activeAnchor}
            onSectionClick={handleAnchorScroll}
          />

          {/* Interactive Direct Contact Cards panel */}
          <ContactCard />

          {/* Legal Footnote */}
          <footer className={`mt-12 pt-6 border-t font-sans text-[10px] text-zinc-550 flex flex-wrap justify-between items-center gap-4 ${
            preferences.isHighContrast ? 'border-zinc-800' : 'border-black/10'
          }`}>
            <span className="uppercase tracking-widest font-bold">© 2026 premium Digits — Global Digital Ethics Standard</span>
            <span className="font-serif italic text-sm text-zinc-400">Sanctity in Software</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
