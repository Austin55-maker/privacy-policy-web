import React, { useState } from 'react';
import { Mail, Clipboard, ClipboardCheck, ArrowUpRight, Send, Check } from 'lucide-react';
import { POLICY_METADATA } from '../data';

export default function ContactCard() {
  const [copied, setCopied] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<'general' | 'regulatory' | 'tech'>('general');

  const templates = {
    general: {
      label: 'General Privacy Question',
      subject: `Inquiry: General Support - premium Digits Privacy`,
      body: `Dear premium Digits Team,\n\nI am utilizing your mobile utilities and had a general question about the data security parameters described in your June 14, 2026 Privacy Policy.\n\nThank you!`
    },
    regulatory: {
      label: 'Compliance / Legal Question',
      subject: `Compliance Inquiry - premium Digits`,
      body: `Dear Data Officer,\n\nI am reaching out regarding regulatory compliance parameters (such as COPPA or GDPR application) for your zero-collection mobile software.\n\nRegards.`
    },
    tech: {
      label: 'Performance / Logs Feedback',
      subject: `Technical Performance Inquiry - premium Digits`,
      body: `Dear premium Digits Developers,\n\nI would like to query about the aggregated non-personal performance/crash analytics logged on host systems.\n\nBest wishes.`
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(POLICY_METADATA.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentTpl = templates[selectedTemplate];
  const mailtoUrl = `mailto:${POLICY_METADATA.contactEmail}?subject=${encodeURIComponent(currentTpl.subject)}&body=${encodeURIComponent(currentTpl.body)}`;

  return (
    <section className="mt-12 bg-[#1A1A1A] text-white p-6 sm:p-10 rounded-none border border-black/10 no-print">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
        {/* Pitch / Header */}
        <div className="lg:col-span-2 space-y-4">
          <div className="inline-flex p-2 bg-white/5 rounded-none text-emerald-400">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal italic tracking-tight text-white">
            Have questions? Reach us directly.
          </h3>
          <p className="text-zinc-400 text-sm font-sans leading-relaxed">
            Because our apps collect absolutely zero profile metadata, we process and handle support inquiries personally without automated support scripts.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-none">
              <span className="font-mono text-xs text-zinc-300 truncate max-w-[165px]">
                {POLICY_METADATA.contactEmail}
              </span>
              <button
                onClick={copyEmail}
                id="btn-copy-email"
                className="text-zinc-400 hover:text-white transition-colors"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Clipboard className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            
            <a
              href={mailtoUrl}
              id="btn-send-direct"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-bold uppercase tracking-wider text-[10px] px-4 py-2 rounded-none transition-all shadow-xs"
            >
              <span>Compose</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Template Interactive Selector */}
        <div className="lg:col-span-3 bg-white/5 p-5 border border-white/10 rounded-none space-y-4">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-400 font-sans font-bold mb-2.5">
              Select Inquiry Template
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(templates) as Array<keyof typeof templates>).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedTemplate(key)}
                  id={`btn-tpl-${key}`}
                  className={`px-3 py-1.5 rounded-none text-[10px] tracking-wide transition-colors border uppercase font-medium ${
                    selectedTemplate === key
                      ? 'bg-white text-zinc-950 border-white'
                      : 'bg-transparent text-zinc-400 border-white/15 hover:text-zinc-200 hover:border-white/30'
                  }`}
                >
                  {templates[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black/40 p-4 font-mono text-[11px] text-zinc-300 border border-white/5 space-y-1 block max-h-40 overflow-y-auto">
            <span className="text-zinc-500">To:</span> {POLICY_METADATA.contactEmail}<br />
            <span className="text-zinc-500">Subject:</span> {currentTpl.subject}<br />
            <div className="border-t border-white/10 my-2 pt-2 text-zinc-400 whitespace-pre-wrap">
              {currentTpl.body}
            </div>
          </div>

          <div className="flex justify-end">
            <a
              href={mailtoUrl}
              id="btn-trigger-mailto"
              className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors font-serif italic"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Launch mail tool with template</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
