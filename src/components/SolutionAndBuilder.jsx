import React, { useState } from 'react';
import { Sparkles, CheckCircle2, MapPin, Calendar, IndianRupee } from 'lucide-react';
import { SOLUTION_STEPS } from '../data/presentationData';

const OCCASIONS = [
  { id: 'birthday', label: 'Birthday Surprise', match: 'Boho Rooftop + Live Cello', tier: 'Intimate Luxury' },
  { id: 'anniversary', label: 'Anniversary Dinner', match: 'Cabana Under The Stars + 4-Course Italian', tier: 'Romantic Bespoke' },
  { id: 'proposal', label: 'Proposal Setup', match: 'Private Garden + Acoustic Violin + Florals', tier: 'Signature Moment' },
  { id: 'offsite', label: 'Corporate Offsite', match: 'Vineyard Villa Takeover + Team Culinary', tier: 'Enterprise Retainer' },
];

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi-NCR', 'Goa', 'Dubai (GCC)'];

export default function SolutionAndBuilder() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [city, setCity] = useState('Bengaluru');
  const [budget, setBudget] = useState(15000);
  const [booked, setBooked] = useState(false);

  const inclusions = [
    budget >= 5000 ? 'Curated Venue & Theme Decor' : null,
    budget >= 10000 ? 'Bespoke Cake & Floral Styling' : null,
    budget >= 15000 ? 'Live Acoustic Musician (Cello / Violin)' : null,
    budget >= 25000 ? 'Dedicated AI + Stylist Concierge Handover' : null,
    budget >= 40000 ? 'Private Chef 4-Course Tasting Menu' : null,
  ].filter(Boolean);

  return (
    <section id="builder" className="border-b border-[#E4DFD5] bg-[#FAF8F4] py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* SLIDE 4: OUR SOLUTION */}
        <div className="max-w-3xl">
          <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
            03 | Our Solution
          </span>
          <h2 className="mt-2 font-serif-display text-4xl font-semibold tracking-tight text-[#141A16] sm:text-5xl">
            One platform. Thousands of coordinated possibilities.
          </h2>
          <p className="mt-4 text-base text-[#4A524D] sm:text-lg">
            Amazauria converts raw human intent into a perfectly executed, end-to-end memory.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTION_STEPS.map((s) => (
            <div key={s.step} className="rounded-2xl border border-[#E4DFD5] bg-white p-6">
              <span className="font-mono-metric text-[11px] font-semibold uppercase tracking-widest text-[#C86D3B]">
                {s.step}
              </span>
              <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[#141A16]">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A524D]">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* SLIDE 5: INTERACTIVE 5-STEP CELEBRATION BUILDER */}
        <div className="mt-16 rounded-3xl border border-[#E4DFD5] bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
                  04 | Interactive Celebration Builder
                </span>
                <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#141A16]">
                  Plan an extraordinary moment in 60 seconds
                </h3>
                <p className="mt-2 text-sm text-[#4A524D]">
                  Zero vendor clutter, real-time budget dial, and Uber-style live timeline guarantee.
                </p>
              </div>

              {/* Occasion */}
              <div>
                <label className="block font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">
                  1. Select Occasion
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ.id}
                      type="button"
                      onClick={() => {
                        setOccasion(occ);
                        setBooked(false);
                      }}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        occasion.id === occ.id
                          ? 'bg-[#141A16] text-[#FAF8F4]'
                          : 'border border-[#E4DFD5] bg-[#FAF8F4] text-[#4A524D] hover:border-[#C86D3B]'
                      }`}
                    >
                      {occ.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* City */}
              <div>
                <label className="block font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">
                  2. Select City
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setCity(c);
                        setBooked(false);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        city === c
                          ? 'bg-[#C86D3B] text-white'
                          : 'border border-[#E4DFD5] bg-white text-[#4A524D] hover:border-[#C86D3B]'
                      }`}
                    >
                      <MapPin className="h-3 w-3" />
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">
                    3. Interactive Budget Dial
                  </label>
                  <span className="font-mono-metric text-base font-semibold text-[#141A16]">
                    ₹{budget.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={60000}
                  step={2500}
                  value={budget}
                  onChange={(e) => {
                    setBudget(Number(e.target.value));
                    setBooked(false);
                  }}
                  className="mt-3 w-full cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono-metric text-[11px] text-[#78807B]">
                  <span>₹5,000</span>
                  <span>₹25,000 (Concierge Bridge)</span>
                  <span>₹60,000+</span>
                </div>
              </div>
            </div>

            {/* Live Match Preview Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E4DFD5] bg-[#FAF8F4] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono-metric text-[11px] font-semibold uppercase tracking-wider text-[#C86D3B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Curated Match
                  </span>
                  <span className="rounded-full bg-[#1F3A2E]/10 px-2.5 py-0.5 font-mono-metric text-[11px] font-medium text-[#1F3A2E]">
                    {occasion.tier}
                  </span>
                </div>

                <h4 className="mt-3 font-serif-display text-2xl font-semibold text-[#141A16]">
                  {occasion.match}
                </h4>
                <p className="mt-1 flex items-center gap-3 text-xs text-[#4A524D]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#C86D3B]" /> {city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <IndianRupee className="h-3.5 w-3.5 text-[#C86D3B]" /> All-inclusive
                  </span>
                </p>

                <div className="mt-5 border-t border-[#E4DFD5] pt-4">
                  <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#78807B]">
                    Live Bundle Inclusions
                  </p>
                  <ul className="mt-3 space-y-2">
                    {inclusions.map((inc) => (
                      <li key={inc} className="flex items-center gap-2 text-sm text-[#141A16]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F3A2E]" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E4DFD5] pt-4">
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="w-full rounded-full bg-[#141A16] py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF8F4] transition-all hover:bg-[#C86D3B]"
                >
                  {booked ? '✓ Coordinated & Live Tracking Active' : 'Simulate 1-Click Checkout'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 8: REAL CUSTOMER JOURNEY */}
        <div className="mt-12 rounded-2xl border border-[#E4DFD5] bg-[#F3EFE7]/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
                07 | Customer Journey Case Study
              </span>
              <h3 className="mt-1 font-serif-display text-2xl font-semibold text-[#141A16] sm:text-3xl">
                Priya’s 30th Birthday: Planned by Rahul in under 3 minutes
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFD5] bg-white px-3.5 py-1.5 font-mono-metric text-xs text-[#141A16]">
              <Calendar className="h-3.5 w-3.5 text-[#C86D3B]" />
              Single Checkout · ₹15,000
            </span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: '01. Intent', d: 'Rahul types: "Surprise 30th birthday dinner, Italian food, acoustic music, budget ₹15k."' },
              { t: '02. Curated Bundles', d: 'AI generates 3 packages. Rahul picks "Cabana Under The Stars" with 4-course menu & cake.' },
              { t: '03. 1-Click Checkout', d: 'Enters date, time, address. Pays ₹15,000 in one single transaction. Zero coordination.' },
              { t: '04. Magic Delivery', d: 'Decor set by 6 PM, Chef serves at 8 PM, cake arrives on cue. Stress-free celebration.' },
            ].map((item) => (
              <div key={item.t} className="rounded-xl border border-[#E4DFD5] bg-white p-4">
                <p className="font-mono-metric text-xs font-semibold text-[#C86D3B]">{item.t}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A524D]">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
