import React from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { EXECUTIVE_METRICS, PAIN_POINTS } from '../data/presentationData';

export default function HeroAndVision() {
  return (
    <>
      {/* SLIDE 1: HERO */}
      <section id="top" className="relative overflow-hidden border-b border-[#E4DFD5] bg-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E4DFD5] bg-white px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C86D3B]" />
                <span className="font-mono-metric text-[11px] font-medium uppercase tracking-widest text-[#4A524D]">
                  Investor Presentation · Simplified Executive Deck
                </span>
              </div>

              <h1 className="font-serif-display text-5xl font-semibold leading-[1.03] tracking-tight text-[#141A16] sm:text-6xl lg:text-7xl">
                Making Every Special Moment{' '}
                <span className="italic text-[#C86D3B]">Easier to Create.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A524D] sm:text-xl">
                Birthdays • Surprises • Luxury Dining • Adventures • Corporate Offsites.
                One intelligent platform orchestrating thousands of coordinated experiences.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#builder"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141A16] px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-all hover:bg-[#C86D3B]"
                >
                  Try 5-Step Celebration Builder
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#economics"
                  className="inline-flex items-center gap-2 rounded-full border border-[#141A16]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#141A16] transition-all hover:border-[#C86D3B] hover:text-[#C86D3B]"
                >
                  Explore Unit Economics
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-sm">
                <p className="font-mono-metric text-[11px] uppercase tracking-widest text-[#78807B]">
                  01 | The Big Idea
                </p>
                <p className="mt-3 font-serif-display text-2xl font-semibold leading-snug text-[#141A16]">
                  “What Uber did for cabs and Airbnb did for stays, Amazauria does for celebrations.”
                </p>
                <div className="mt-5 border-t border-[#E4DFD5] pt-4 text-sm text-[#4A524D] space-y-2">
                  <p>
                    <strong className="text-[#141A16]">Today:</strong> 10+ hours juggling 6 vendors with zero guarantee.
                  </p>
                  <p>
                    <strong className="text-[#C86D3B]">Amazauria:</strong> Curated, coordinated, and guaranteed in one click.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* EXECUTIVE METRICS BAR */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXECUTIVE_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[#E4DFD5] bg-white p-5 transition-colors hover:border-[#C86D3B]/50"
              >
                <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#78807B]">
                  {m.label}
                </p>
                <p className="mt-2 font-serif-display text-3xl font-semibold text-[#141A16]">
                  {m.value}
                </p>
                <p className="mt-1 text-xs text-[#4A524D]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 2 & 3: THE BIG IDEA & CUSTOMER PAIN */}
      <section id="vision" className="border-b border-[#E4DFD5] bg-[#F3EFE7]/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="font-mono-metric text-xs uppercase tracking-widest text-[#C86D3B]">
              02 | The Customer Pain
            </span>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold tracking-tight text-[#141A16] sm:text-5xl">
              Planning an extraordinary experience is painfully difficult
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A524D] sm:text-lg">
              Consumers and companies want memorable moments, but the journey to plan them is stressful and broken.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PAIN_POINTS.map((pain) => (
              <div
                key={pain.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E4DFD5] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-metric text-xs font-semibold text-[#C86D3B]">
                      {pain.num}
                    </span>
                    <AlertCircle className="h-4 w-4 text-[#78807B]" />
                  </div>
                  <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#141A16]">
                    {pain.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A524D]">{pain.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
