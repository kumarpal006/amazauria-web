import React, { useState } from 'react';
import { Briefcase, Hotel, Landmark, Send, CheckCircle2 } from 'lucide-react';

const PARTNER_TYPES = [
  { id: 'B2B Corporate', label: 'B2B Corporate', icon: Briefcase },
  { id: 'Hotel & Venue Group', label: 'Hotel & Venue Group', icon: Hotel },
  { id: 'Investor / Capital', label: 'Investor / Capital', icon: Landmark },
];

export default function PartnershipIntake() {
  const [partnerType, setPartnerType] = useState('B2B Corporate');
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [volume, setVolume] = useState('$50K–$250K / yr');
  const [notes, setNotes] = useState('');
  const [webhookStatus, setWebhookStatus] = useState('idle'); // idle | submitting | submitted
  const [lastPayload, setLastPayload] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!orgName.trim() || !contactName.trim() || !email.trim()) return;

    setWebhookStatus('submitting');
    const payload = {
      partnerType,
      organization: orgName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      estimatedVolume: volume,
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
      source: 'amazauria-web-intake',
    };

    // Google-Form-ready webhook / local persistence
    try {
      const existing = JSON.parse(localStorage.getItem('amazauria_partnerships_v1') || '[]');
      localStorage.setItem('amazauria_partnerships_v1', JSON.stringify([payload, ...existing]));
    } catch {
      // Ignore storage errors
    }

    setTimeout(() => {
      setLastPayload(payload);
      setWebhookStatus('submitted');
    }, 350);
  };

  const handleReset = () => {
    setOrgName('');
    setContactName('');
    setEmail('');
    setNotes('');
    setWebhookStatus('idle');
  };

  return (
    <section id="partnerships" className="border-t border-[#E4DFD5] bg-[#FAF8F4] py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <p className="font-mono-metric text-xs uppercase tracking-[0.2em] text-[#C86D3B]">
            03 · Strategic Alliances
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A16]">
            Strategic Partnership Intake
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A524D]">
            For B2B corporate accounts, hospitality groups, and strategic investors.
            Google-Form-ready payload with instant confirmation.
          </p>
        </div>

        {webhookStatus !== 'submitted' ? (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E4DFD5] bg-white p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-2">
                Partnership Track
              </label>
              <div className="grid gap-3 sm:grid-cols-3">
                {PARTNER_TYPES.map(({ id, label, icon: Icon }) => {
                  const active = partnerType === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPartnerType(id)}
                      className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                        active
                          ? 'border-[#C86D3B] bg-[#C86D3B]/10 text-[#141A16]'
                          : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#4A524D] hover:border-[#C86D3B]/50'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${active ? 'text-[#C86D3B]' : 'text-[#78807B]'}`} />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Organization / Fund *
                </label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Meridian Hospitality Group"
                  className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Primary Contact *
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Marcus Sterling"
                  className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marcus@meridian.com"
                  className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Estimated Annual Volume / Allocation
                </label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
                >
                  <option>$50K–$250K / yr</option>
                  <option>$250K–$1M / yr</option>
                  <option>$1M+ / yr</option>
                  <option>Seed / Strategic Equity</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                Partnership Scope & Objectives
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your target markets, property portfolio, or investment thesis..."
                className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono-metric text-[11px] text-[#78807B]">
                Google-Form-ready JSON webhook payload · Local backup enabled
              </span>
              <button
                type="submit"
                disabled={webhookStatus === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[#141A16] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#C86D3B] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {webhookStatus === 'submitting' ? 'Submitting...' : 'Submit Partnership Inquiry'}
              </button>
            </div>
          </form>
        ) : (
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-serif-display text-xl font-semibold text-[#141A16]">
                  Partnership Inquiry Logged
                </h3>
                <p className="mt-1 text-sm text-[#4A524D]">
                  Thank you, {lastPayload?.contactName}. Your {lastPayload?.partnerType} inquiry
                  for <span className="font-semibold">{lastPayload?.organization}</span> is queued.
                </p>
                <pre className="mt-4 overflow-x-auto rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] p-4 font-mono-metric text-xs text-[#4A524D]">
                  {JSON.stringify(lastPayload, null, 2)}
                </pre>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 text-xs font-semibold text-[#C86D3B] hover:underline"
                >
                  ← Submit another partnership inquiry
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
