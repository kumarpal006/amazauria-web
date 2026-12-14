import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Builder', href: '#builder' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Market & Moat', href: '#market' },
  { label: 'Unit Economics', href: '#economics' },
  { label: 'Roadmap', href: '#roadmap' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4DFD5] bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-baseline gap-2.5 group">
          <span className="font-serif-display text-2xl font-semibold tracking-tight text-[#141A16]">
            AMAZAURIA
          </span>
          <span className="hidden sm:inline-block font-mono-metric text-[11px] uppercase tracking-widest text-[#78807B]">
            Investor Dossier
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4A524D] transition-colors hover:text-[#C86D3B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#invest"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#141A16] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F4] transition-all hover:bg-[#C86D3B]"
          >
            Seed Round · $500K–$1M
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden rounded-lg border border-[#E4DFD5] p-2 text-[#141A16]"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E4DFD5] bg-[#FAF8F4] px-6 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-[#141A16] hover:text-[#C86D3B]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#invest"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141A16] px-4 py-2 text-xs font-semibold text-[#FAF8F4]"
          >
            Seed Round · $500K–$1M
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
