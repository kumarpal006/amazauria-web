import React, { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { SWOT_DATA, GTM_PHASES, FINANCIAL_ROADMAP } from '../data/presentationData';

export default function UnitEconomicsAndRoadmap() {
  const [avgGmv, setAvgGmv] = useState(10000);
  const [takeRate, setTakeRate] = useState(18);
  const [monthlyBookings, setMonthlyBookings] = useState(500);

  const opsCostPct = 3; // ₹300 on ₹10,000 = 3%
  const vendorPayout = Math.round(avgGmv * ((100 - takeRate) / 100));
  const grossTake = Math.round(avgGmv * (takeRate / 100));
  const opsCost = Math.round(avgGmv * (opsCostPct / 100));
  const netContribution = grossTake - opsCost;
  const netMarginPct = takeRate - opsCostPct;

  const monthlyGmv = avgGmv * monthlyBookings;
  const monthlyNetRevenue = netContribution * monthlyBookings;
  const annualizedGmvCr = ((monthlyGmv * 12) / 10000000).toFixed(2);

  return (
    <>
      {/* SLIDE 14: INTERACTIVE UNIT ECONOMICS & ROI CALCULATOR */}
      <section id="economics" className="border-b border-[#E4DFD5] bg-[#F3EFE7]/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              13 | Business Model & Unit Economics
            </span>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold tracking-tight text-[#141A16] sm:text-5xl">
              Highly profitable, asset-light marketplace model
            </h2>
            <p className="mt-4 text-base text-[#4A524D]">
              Adjust average booking value, take rate, and monthly volume to model Amazauria’s contribution margin and annualized GMV.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Interactive Sliders */}
            <div className="lg:col-span-6 rounded-2xl border border-[#E4DFD5] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-[#141A16]">
                <Calculator className="h-5 w-5 text-[#C86D3B]" />
                <h3 className="font-serif-display text-2xl font-semibold">
                  Interactive Unit Economics Simulator
                </h3>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-mono-metric uppercase text-[#78807B]">Avg Booking Value (GMV)</span>
                  <span className="font-mono-metric font-semibold text-[#141A16]">₹{avgGmv.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={50000}
                  step={1000}
                  value={avgGmv}
                  onChange={(e) => setAvgGmv(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-mono-metric uppercase text-[#78807B]">Blended Take Rate</span>
                  <span className="font-mono-metric font-semibold text-[#C86D3B]">{takeRate}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={25}
                  step={1}
                  value={takeRate}
                  onChange={(e) => setTakeRate(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-mono-metric uppercase text-[#78807B]">Monthly Bookings</span>
                  <span className="font-mono-metric font-semibold text-[#141A16]">{monthlyBookings.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={250}
                  max={5000}
                  step={250}
                  value={monthlyBookings}
                  onChange={(e) => setMonthlyBookings(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer"
                />
              </div>

              <div className="rounded-xl bg-[#FAF8F4] border border-[#E4DFD5] p-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono-metric text-[11px] uppercase text-[#78807B]">Annualized GMV</p>
                  <p className="mt-1 font-serif-display text-2xl font-semibold text-[#141A16]">
                    ₹{annualizedGmvCr} Cr
                  </p>
                </div>
                <div>
                  <p className="font-mono-metric text-[11px] uppercase text-[#78807B]">Monthly Net Contribution</p>
                  <p className="mt-1 font-serif-display text-2xl font-semibold text-[#1F3A2E]">
                    ₹{(monthlyNetRevenue / 100000).toFixed(2)} L
                  </p>
                </div>
              </div>
            </div>

            {/* Per-Booking Breakdown + 4 Revenue Streams */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl border border-[#E4DFD5] bg-white p-6">
                <h4 className="font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">
                  Per-Booking Waterfall (₹{avgGmv.toLocaleString('en-IN')} GMV)
                </h4>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-[#E4DFD5] pb-2">
                    <span className="text-[#4A524D]">Vendor Partner Payout ({100 - takeRate}%)</span>
                    <span className="font-mono-metric font-medium">₹{vendorPayout.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E4DFD5] pb-2">
                    <span className="text-[#4A524D]">Amazauria Marketplace Take ({takeRate}%)</span>
                    <span className="font-mono-metric font-semibold text-[#C86D3B]">₹{grossTake.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E4DFD5] pb-2">
                    <span className="text-[#4A524D]">Payment Gateway & Ops Cost ({opsCostPct}%)</span>
                    <span className="font-mono-metric text-[#78807B]">-₹{opsCost.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="font-semibold text-[#141A16]">Net Contribution Margin ({netMarginPct}%)</span>
                    <span className="font-mono-metric text-base font-semibold text-[#1F3A2E]">
                      ₹{netContribution.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4DFD5] bg-white p-6">
                <h4 className="font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">
                  Expanded Revenue Streams
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-[#4A524D]">
                  <li><strong className="text-[#141A16]">1. Premium Styling & Concierge Fee:</strong> 5–10% add-on for luxury events &gt;₹50k.</li>
                  <li><strong className="text-[#141A16]">2. Corporate Retainers:</strong> Monthly SaaS + booking fee for enterprise culture &amp; gifting.</li>
                  <li><strong className="text-[#141A16]">3. Vendor Marketplace SaaS:</strong> ₹2,500/mo for priority matching &amp; CRM tools.</li>
                  <li><strong className="text-[#141A16]">4. Exclusive Curated Markups:</strong> Proprietary villa buyouts &amp; chef collabs (25–35% margin).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDES 15, 16, 17: SWOT, GTM & FINANCIAL ROADMAP */}
      <section id="roadmap" className="border-b border-[#E4DFD5] bg-[#FAF8F4] py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* SLIDE 16: GTM */}
          <div className="max-w-3xl">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              15 | Go-To-Market Strategy
            </span>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold tracking-tight text-[#141A16] sm:text-5xl">
              Land, expand, and dominate urban celebrations
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {GTM_PHASES.map((g) => (
              <div key={g.phase} className="rounded-2xl border border-[#E4DFD5] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-metric text-xs font-semibold text-[#C86D3B]">{g.timeline}</span>
                  <span className="text-xs font-medium text-[#78807B]">{g.geo}</span>
                </div>
                <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#141A16]">{g.phase}</h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#4A524D]">
                  {g.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-[#C86D3B]">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* SLIDE 17: FINANCIAL ROADMAP */}
          <div className="mt-16">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#C86D3B]" />
              <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
                16 | Financial Roadmap (FY 2027 – FY 2029)
              </span>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {FINANCIAL_ROADMAP.map((f) => (
                <div key={f.year} className="rounded-2xl border border-[#E4DFD5] bg-white p-6">
                  <p className="font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">{f.year}</p>
                  <h4 className="mt-1 font-serif-display text-2xl font-semibold text-[#141A16]">{f.stage}</h4>
                  <div className="mt-5 space-y-2 border-t border-[#E4DFD5] pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#78807B]">Gross GMV</span>
                      <span className="font-mono-metric font-semibold text-[#141A16]">{f.gmv}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78807B]">Net Revenue</span>
                      <span className="font-mono-metric font-semibold text-[#C86D3B]">{f.revenue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78807B]">Blended Take Rate</span>
                      <span className="font-mono-metric font-semibold text-[#141A16]">{f.takeRate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78807B]">Profitability</span>
                      <span className="font-mono-metric font-semibold text-[#1F3A2E]">{f.profitability}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SLIDE 15: CANDID SWOT */}
          <div className="mt-16">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              14 | Strategic Assessment (SWOT)
            </span>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Strengths (S)', items: SWOT_DATA.strengths, accent: 'text-[#1F3A2E]' },
                { title: 'Weaknesses (W)', items: SWOT_DATA.weaknesses, accent: 'text-[#78807B]' },
                { title: 'Opportunities (O)', items: SWOT_DATA.opportunities, accent: 'text-[#C86D3B]' },
                { title: 'Threats (T)', items: SWOT_DATA.threats, accent: 'text-[#141A16]' },
              ].map((col) => (
                <div key={col.title} className="rounded-xl border border-[#E4DFD5] bg-white p-5">
                  <h4 className={`font-serif-display text-xl font-semibold ${col.accent}`}>{col.title}</h4>
                  <ul className="mt-3 space-y-2 text-xs text-[#4A524D]">
                    {col.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
