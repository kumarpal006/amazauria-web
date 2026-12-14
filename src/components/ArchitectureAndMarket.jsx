import React from 'react';
import {
  Sparkles,
  Compass,
  UtensilsCrossed,
  Gift,
  Mountain,
  Building2,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import {
  EXPERIENCE_CATEGORIES,
  TARGET_SEGMENTS,
  MARKET_HUBS,
  COMPETITORS,
  MOAT_PILLARS,
  TECH_STACK,
} from '../data/presentationData';

const ICON_MAP = {
  Sparkles,
  Compass,
  UtensilsCrossed,
  Gift,
  Mountain,
  Building2,
};

export default function ArchitectureAndMarket() {
  return (
    <>
      {/* SLIDES 6, 7, 9: PRODUCT ARCHITECTURE, TARGET CUSTOMERS & B2B ENGINE */}
      <section id="architecture" className="border-b border-[#E4DFD5] bg-[#F3EFE7]/50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              05 | Product Architecture
            </span>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold tracking-tight text-[#141A16] sm:text-5xl">
              6 Core Experience Categories under One Roof
            </h2>
            <p className="mt-4 text-base text-[#4A524D] sm:text-lg">
              A comprehensive lifestyle ecosystem answering every social and corporate celebration need.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCE_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Sparkles;
              return (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-[#E4DFD5] bg-white p-6 transition-all hover:border-[#C86D3B]/60"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F4] border border-[#E4DFD5] text-[#C86D3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#141A16]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A524D]">{cat.desc}</p>
                </div>
              );
            })}
          </div>

          {/* SLIDE 7: TARGET CUSTOMERS */}
          <div className="mt-20">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              06 | Target Customers
            </span>
            <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#141A16] sm:text-4xl">
              Three high-value, recurring customer segments
            </h3>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {TARGET_SEGMENTS.map((seg) => (
                <div key={seg.segment} className="rounded-2xl border border-[#E4DFD5] bg-white p-6 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif-display text-2xl font-semibold text-[#141A16]">
                      {seg.segment}
                    </h4>
                    <p className="mt-2 text-sm text-[#4A524D]">{seg.summary}</p>
                  </div>
                  <div className="mt-6 space-y-2 border-t border-[#E4DFD5] pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#78807B]">Avg Basket</span>
                      <span className="font-mono-metric font-semibold text-[#141A16]">{seg.basket}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78807B]">Frequency</span>
                      <span className="font-mono-metric font-semibold text-[#C86D3B]">{seg.frequency}</span>
                    </div>
                    <p className="pt-1 text-[#4A524D]">
                      <strong className="text-[#141A16]">Needs:</strong> {seg.need}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SLIDE 9: B2B ENTERPRISE ENGINE */}
          <div className="mt-16 rounded-3xl border border-[#E4DFD5] bg-[#141A16] p-8 text-[#FAF8F4] sm:p-10">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              08 | B2B Enterprise Engine
            </span>
            <h3 className="mt-2 font-serif-display text-3xl font-semibold sm:text-4xl">
              Amazauria for Business: High margins, predictable recurring revenue
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-[#FAF8F4]/75">
              Companies spend millions on employee rewards, team retreats, and client dinners with zero modern tooling.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { t: 'Employee Milestones', d: 'Automated birthday, work anniversary, and achievement celebration kits.' },
                { t: 'Team Offsites & Retreats', d: 'End-to-end villa takeovers, team building, dinners, and outdoor activities.' },
                { t: 'VIP Client Hospitality', d: 'Executive dinners, golf days, yacht outings, and premium gifting.' },
                { t: 'Annual Retainer Contracts', d: 'Predictable corporate ARR with upfront credits & consolidated monthly billing.' },
              ].map((b) => (
                <div key={b.t} className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h4 className="font-serif-display text-xl font-semibold text-[#FAF8F4]">{b.t}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#FAF8F4]/75">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDES 10, 11, 12, 13: MARKET, COMPETITION, MOAT & TECH */}
      <section id="market" className="border-b border-[#E4DFD5] bg-[#FAF8F4] py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* SLIDE 10: MARKET OPPORTUNITY */}
          <div className="max-w-3xl">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              09 | Market Opportunity
            </span>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold tracking-tight text-[#141A16] sm:text-5xl">
              A $65B+ global experience & celebration economy
            </h2>
            <p className="mt-4 text-base text-[#4A524D]">
              Fueled by millennial/Gen-Z spending shifts from material goods to memorable experiences.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {MARKET_HUBS.map((hub) => (
              <div key={hub.region} className="rounded-2xl border border-[#E4DFD5] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-metric text-xs uppercase tracking-wider text-[#78807B]">
                    {hub.region}
                  </span>
                  <span className="rounded-full bg-[#C86D3B]/10 px-2.5 py-0.5 font-mono-metric text-[11px] font-semibold text-[#C86D3B]">
                    {hub.growth}
                  </span>
                </div>
                <p className="mt-3 font-serif-display text-4xl font-semibold text-[#141A16]">
                  {hub.tam}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A524D]">{hub.desc}</p>
              </div>
            ))}
          </div>

          {/* SLIDE 11: COMPETITIVE LANDSCAPE */}
          <div className="mt-16">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              10 | Competitive Landscape
            </span>
            <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#141A16]">
              Why existing options leave customers frustrated
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COMPETITORS.map((c) => (
                <div key={c.type} className="rounded-xl border border-[#E4DFD5] bg-[#F3EFE7]/60 p-5">
                  <p className="font-semibold text-sm text-[#141A16]">{c.type}</p>
                  <p className="font-mono-metric text-[11px] text-[#C86D3B] mt-0.5">{c.examples}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#4A524D]">{c.gap}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SLIDE 12 & 13: MOAT & TECH ARCHITECTURE */}
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
                11 | The Unfair Advantage
              </span>
              <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#141A16]">
                Why Amazauria builds an unbeatable moat
              </h3>
              <div className="mt-6 space-y-4">
                {MOAT_PILLARS.map((m) => (
                  <div key={m.title} className="flex gap-3.5 rounded-xl border border-[#E4DFD5] bg-white p-4">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#1F3A2E] mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm text-[#141A16]">{m.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A524D]">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
                12 | Technology Architecture
              </span>
              <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#141A16]">
                Useful AI that reduces human friction
              </h3>
              <div className="mt-6 space-y-4">
                {TECH_STACK.map((t) => (
                  <div key={t.title} className="flex gap-3.5 rounded-xl border border-[#E4DFD5] bg-white p-4">
                    <Cpu className="h-5 w-5 shrink-0 text-[#C86D3B] mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm text-[#141A16]">{t.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A524D]">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
