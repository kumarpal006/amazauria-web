import React, { useState } from 'react';
import { Mail, Phone, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { USE_OF_PROCEEDS } from '../data/presentationData';

export default function InvestorCTA() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer id="invest" className="bg-[#141A16] text-[#FAF8F4] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Seed Round & Use of Proceeds */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
                17 | The Investment Ask
              </span>
              <h2 className="mt-2 font-serif-display text-4xl font-semibold sm:text-5xl">
                Join us in redefining the global celebration economy
              </h2>
              <p className="mt-4 text-base text-[#FAF8F4]/75">
                Raising Seed capital (<strong className="text-white">$500,000 – $1,000,000</strong> / ₹4 Cr – ₹8 Cr) to automate platform orchestration and capture Indian metros.
              </p>
            </div>

            {/* Use of Proceeds */}
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="font-mono-metric text-xs uppercase tracking-wider text-[#FAF8F4]/70">
                Use of Proceeds
              </p>
              <div className="mt-4 space-y-3">
                {USE_OF_PROCEEDS.map((u) => (
                  <div key={u.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#FAF8F4]/90">{u.label}</span>
                      <span className="font-mono-metric font-semibold text-white">{u.pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${u.pct}%`, backgroundColor: u.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Back Amazauria Today */}
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { t: 'Massive White Space', d: 'No dominant global brand owns end-to-end celebration orchestration.' },
                { t: 'Irresistible Economics', d: '18% take rate, zero inventory depreciation, organic referral loops.' },
                { t: 'Clear Exit Pathways', d: 'Strategic M&A target for travel giants (Airbnb, MMT) or standalone unicorn.' },
              ].map((w) => (
                <div key={w.t} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="font-semibold text-sm text-white">{w.t}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F4]/70">{w.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Investor Contact Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#FAF8F4] p-6 text-[#141A16] sm:p-8">
              <h3 className="font-serif-display text-3xl font-semibold">
                Request Data Room &amp; Founder Call
              </h3>
              <p className="mt-2 text-xs text-[#4A524D]">
                Let’s Create Extraordinary Moments Together.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#1F3A2E]/20 bg-[#1F3A2E]/5 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-[#1F3A2E]" />
                  <p className="mt-3 font-semibold text-sm text-[#141A16]">
                    Request Received
                  </p>
                  <p className="mt-1 text-xs text-[#4A524D]">
                    Our founding team will share the full data room &amp; calendar link shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block font-mono-metric text-[11px] uppercase tracking-wider text-[#78807B]">
                      Name / Fund
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarav Mehta · Horizon Ventures"
                      className="mt-1.5 w-full rounded-lg border border-[#E4DFD5] bg-white px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-metric text-[11px] uppercase tracking-wider text-[#78807B]">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="partner@fund.com"
                      className="mt-1.5 w-full rounded-lg border border-[#E4DFD5] bg-white px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#C86D3B] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141A16] py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF8F4] transition-all hover:bg-[#C86D3B]"
                  >
                    Request Investor Deck
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}

              <div className="mt-6 border-t border-[#E4DFD5] pt-5 space-y-2 text-xs text-[#4A524D]">
                <a
                  href="mailto:founder@amazauria.com"
                  className="flex items-center gap-2 hover:text-[#C86D3B]"
                >
                  <Mail className="h-4 w-4 text-[#C86D3B]" />
                  founder@amazauria.com
                </a>
                <a
                  href="tel:+917353319757"
                  className="flex items-center gap-2 hover:text-[#C86D3B]"
                >
                  <Phone className="h-4 w-4 text-[#C86D3B]" />
                  +91 73533 19757
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FAF8F4]/50">
          <p>© {new Date().getFullYear()} Amazauria. All rights reserved.</p>
          <p className="font-mono-metric">Seed Round · Bengaluru → Global</p>
        </div>
      </div>
    </footer>
  );
}
