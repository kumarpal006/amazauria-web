import React, { useState, useEffect } from 'react';
import { Building2, Sparkles, UtensilsCrossed, Compass, Plus, CheckCircle2, Trash2, MapPin, Users } from 'lucide-react';

const STORAGE_KEY = 'amazauria_vendors_v1';

const CATEGORIES = [
  { id: 'Venue', label: 'Venue', icon: Building2 },
  { id: 'Decorator', label: 'Decorator', icon: Sparkles },
  { id: 'Caterer', label: 'Caterer', icon: UtensilsCrossed },
  { id: 'Experience Host', label: 'Experience Host', icon: Compass },
];

const SEED_VENDORS = [
  {
    id: 'seed-1',
    businessName: 'Villa Solis Conservatory',
    category: 'Venue',
    city: 'Napa Valley, CA',
    basePrice: 6800,
    capacity: '40–140 guests',
    email: 'bookings@villasolis.example',
    notes: 'Glasshouse botanical pavilion with acoustic courtyard.',
    isSeed: true,
  },
  {
    id: 'seed-2',
    businessName: 'Atelier Moss & Linen',
    category: 'Decorator',
    city: 'Austin, TX',
    basePrice: 3200,
    capacity: '20–200 guests',
    email: 'studio@mossandlinen.example',
    notes: 'Sculptural floral installations and bespoke tablescapes.',
    isSeed: true,
  },
  {
    id: 'seed-3',
    businessName: 'Hearth & Ember Culinary',
    category: 'Caterer',
    city: 'Brooklyn, NY',
    basePrice: 4500,
    capacity: '30–180 guests',
    email: 'events@hearthember.example',
    notes: 'Wood-fired seasonal tasting menus with sommelier pairing.',
    isSeed: true,
  },
];

const INITIAL_FORM = {
  businessName: '',
  category: 'Venue',
  city: '',
  basePrice: '',
  capacity: '',
  email: '',
  notes: '',
};

export default function VendorPortal() {
  const [vendors, setVendors] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : SEED_VENDORS;
    } catch {
      return SEED_VENDORS;
    }
  });
  const [form, setForm] = useState(INITIAL_FORM);
  const [filter, setFilter] = useState('All');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(vendors));
    } catch {
      // Ignore storage quota errors
    }
  }, [vendors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.businessName.trim() || !form.city.trim() || !form.email.trim()) return;

    const newVendor = {
      id: `vendor-${Date.now()}`,
      businessName: form.businessName.trim(),
      category: form.category,
      city: form.city.trim(),
      basePrice: Number(form.basePrice) || 2500,
      capacity: form.capacity.trim() || '20–100 guests',
      email: form.email.trim(),
      notes: form.notes.trim() || 'Curated Amazauria partner.',
      isSeed: false,
    };

    setVendors((prev) => [newVendor, ...prev]);
    setForm(INITIAL_FORM);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const handleRemove = (id) => {
    setVendors((prev) => prev.filter((v) => v.id !== id));
  };

  const filteredVendors =
    filter === 'All' ? vendors : vendors.filter((v) => v.category === filter);

  return (
    <section id="vendors" className="border-t border-[#E4DFD5] bg-[#FAF8F4] py-20 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono-metric text-xs uppercase tracking-[0.2em] text-[#C86D3B]">
            01 · Supply-Side Onboarding
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A16]">
            Vendor Registration Portal
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A524D]">
            Onboard vetted venues, decorators, caterers, and experience hosts into the live
            Amazauria directory. Entries persist locally in your browser.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Registration Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl border border-[#E4DFD5] bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-4 mb-6">
              <h3 className="font-serif-display text-xl font-semibold text-[#141A16]">
                Partner Application
              </h3>
              <span className="font-mono-metric text-[11px] uppercase tracking-wider text-[#78807B]">
                LocalStorage Sync
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Business Name *
                </label>
                <input
                  type="text"
                  name="businessName"
                  required
                  value={form.businessName}
                  onChange={handleChange}
                  placeholder="e.g. Maison Lumière"
                  className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] placeholder-[#78807B] focus:border-[#C86D3B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Category *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map(({ id, label, icon: Icon }) => {
                    const active = form.category === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, category: id }))}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                          active
                            ? 'border-[#C86D3B] bg-[#C86D3B]/10 text-[#141A16]'
                            : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#4A524D] hover:border-[#C86D3B]/50'
                        }`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#C86D3B]' : 'text-[#78807B]'}`} />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                    City / Region *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={form.city}
                    onChange={handleChange}
                    placeholder="e.g. Miami, FL"
                    className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] placeholder-[#78807B] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                    Base Package ($)
                  </label>
                  <input
                    type="number"
                    name="basePrice"
                    min="0"
                    value={form.basePrice}
                    onChange={handleChange}
                    placeholder="3500"
                    className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] placeholder-[#78807B] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                    Guest Capacity
                  </label>
                  <input
                    type="text"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    placeholder="e.g. 30–120 guests"
                    className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] placeholder-[#78807B] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="hello@vendor.com"
                    className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141A16] placeholder-[#78807B] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A524D] mb-1.5">
                  Signature Offering
                </label>
                <textarea
                  name="notes"
                  rows={2}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Describe your space, cuisine, or experience..."
                  className="w-full rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#141A16] placeholder-[#78807B] focus:border-[#C86D3B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141A16] px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#C86D3B]"
              >
                <Plus className="h-4 w-4" />
                Register Vendor in Directory
              </button>

              {submitted && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Vendor added to live directory and saved to localStorage.
                </div>
              )}
            </div>
          </form>

          {/* Live Directory Preview */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-[#141A16]">
                  Live Vendor Directory ({filteredVendors.length})
                </h3>
                <p className="text-xs text-[#78807B]">
                  Real-time preview of onboarded supply partners
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['All', ...CATEGORIES.map((c) => c.id)].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      filter === cat
                        ? 'bg-[#141A16] text-[#FAF8F4]'
                        : 'border border-[#E4DFD5] bg-white text-[#4A524D] hover:border-[#C86D3B]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {filteredVendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#E4DFD5] bg-white p-5 transition-all hover:border-[#C86D3B]/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-block rounded-full bg-[#FAF8F4] border border-[#E4DFD5] px-2.5 py-0.5 font-mono-metric text-[10px] uppercase tracking-wider text-[#C86D3B]">
                        {vendor.category}
                      </span>
                      {!vendor.isSeed && (
                        <button
                          type="button"
                          onClick={() => handleRemove(vendor.id)}
                          aria-label={`Remove ${vendor.businessName}`}
                          className="text-[#78807B] hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <h4 className="mt-3 font-serif-display text-lg font-semibold text-[#141A16]">
                      {vendor.businessName}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A524D]">
                      {vendor.notes}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E4DFD5] flex items-center justify-between text-xs text-[#78807B]">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#C86D3B]" />
                        {vendor.city}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {vendor.capacity}
                      </span>
                    </div>
                    <span className="font-mono-metric font-semibold text-[#141A16]">
                      ${Number(vendor.basePrice).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
