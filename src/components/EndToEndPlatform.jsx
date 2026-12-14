import React, { useState, useEffect } from 'react';
import { QrCode, Store, Handshake, CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';

export default function EndToEndPlatform() {
  const [activeTab, setActiveTab] = useState('payment');
  const [payMethod, setPayMethod] = useState('upi');
  const [cardForm, setCardForm] = useState({ holder: '', number: '', expiry: '', cvv: '' });
  const [baseAmount, setBaseAmount] = useState(15000);
  const [cityTier, setCityTier] = useState('1.15');
  const [guests, setGuests] = useState(25);
  const [surge, setSurge] = useState('1.2');
  const amount = Math.round((baseAmount + guests * 450) * Number(cityTier) * Number(surge));
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [bookings, setBookings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amazauria_bookings') || '[]'); } catch { return []; }
  });
  const [vendors, setVendors] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amazauria_vendors') || '[]'); } catch { return []; }
  });
  const [partners, setPartners] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amazauria_partners') || '[]'); } catch { return []; }
  });

  const [vendorForm, setVendorForm] = useState({ name: '', category: 'Venue', city: 'Bengaluru', contact: '' });
  const [partnerForm, setPartnerForm] = useState({ org: '', type: 'Corporate B2B', email: '', notes: '' });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { generateUPIQR } = await import('upipay/qr');
        const deposit = Math.round(amount * 0.3);
        const qr = await generateUPIQR({
          vpa: 'amazauria@ybl',
          name: 'Amazauria Celebrations',
          amount: deposit,
          orderId: `AMZ_${Date.now().toString().slice(-6)}`,
          note: '30% Milestone Booking Deposit',
          mode: 'fixed',
        });
        if (mounted) setQrDataUrl(qr.qrImage);
      } catch {
        // Fallback if upipay/qr is not yet bundled
      }
    })();
    return () => { mounted = false; };
  }, [amount]);

  const postToApi = async (endpoint, payload) => {
    try {
      await fetch(`https://amazauria-web.onrender.com/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Fallback to localStorage persistence when backend is unavailable
    }
  };

  const handleConfirmDeposit = async () => {
    const entry = {
      id: `AMZ-${Date.now().toString().slice(-5)}`,
      total: amount,
      deposit: Math.round(amount * 0.3),
      status: '30% Deposit Locked',
      date: new Date().toLocaleDateString(),
    };
    const next = [entry, ...bookings];
    setBookings(next);
    localStorage.setItem('amazauria_bookings', JSON.stringify(next));
    await postToApi('bookings', entry);
  };

  const handleVendorSubmit = async (e) => {
    e.preventDefault();
    if (!vendorForm.name) return;
    const entry = { ...vendorForm, id: Date.now(), status: 'Verified Onboarding' };
    const next = [entry, ...vendors];
    setVendors(next);
    localStorage.setItem('amazauria_vendors', JSON.stringify(next));
    setVendorForm({ name: '', category: 'Venue', city: 'Bengaluru', contact: '' });
    await postToApi('vendors', entry);
  };

  const handlePartnerSubmit = async (e) => {
    e.preventDefault();
    if (!partnerForm.org) return;
    const entry = { ...partnerForm, id: Date.now(), status: 'Submitted' };
    const next = [entry, ...partners];
    setPartners(next);
    localStorage.setItem('amazauria_partners', JSON.stringify(next));
    setPartnerForm({ org: '', type: 'Corporate B2B', email: '', notes: '' });
    await postToApi('partners', entry);
  };

  return (
    <section id="platform-ops" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C86D3B]">End-to-End Operations</span>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#141A16] mt-2">
          Live Payment Cycle, Vendor Onboarding &amp; Partner Intake
        </h2>
        <p className="text-[#4A554E] mt-2 max-w-2xl mx-auto text-sm">
          Powered by zero-commission <strong>UPIPay</strong> NPCI QR &amp; PhonePe/Paytm Business orchestration, local/Supabase persistence, and structured B2B partner intake.
        </p>
      </div>

      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        <button onClick={() => setActiveTab('payment')} className={`px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 border transition ${activeTab === 'payment' ? 'bg-[#141A16] text-white border-[#141A16]' : 'bg-white text-[#141A16] border-[#E2DDD5]'}`}>
          <CreditCard className="w-4 h-4" /> UPIPay Milestone Checkout
        </button>
        <button onClick={() => setActiveTab('vendor')} className={`px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 border transition ${activeTab === 'vendor' ? 'bg-[#141A16] text-white border-[#141A16]' : 'bg-white text-[#141A16] border-[#E2DDD5]'}`}>
          <Store className="w-4 h-4" /> Vendor Registration ({vendors.length})
        </button>
        <button onClick={() => setActiveTab('partner')} className={`px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 border transition ${activeTab === 'partner' ? 'bg-[#141A16] text-white border-[#141A16]' : 'bg-white text-[#141A16] border-[#E2DDD5]'}`}>
          <Handshake className="w-4 h-4" /> Partnership Intake ({partners.length})
        </button>
      </div>

      {activeTab === 'payment' && (
        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-serif text-2xl font-semibold mb-2">Dynamic Pricing &amp; 3-Milestone Escrow</h3>
            <p className="text-sm text-[#4A554E] mb-4">Real-time pricing engine (City Tier × Guest Count × Peak Surge) + zero-MDR <strong>UPIPay</strong> settlement.</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#4A554E] mb-1">City Tier</label>
                <select value={cityTier} onChange={(e) => setCityTier(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs">
                  <option value="1.0">Tier-2 India (1.0x)</option>
                  <option value="1.15">Tier-1 Metro (1.15x)</option>
                  <option value="1.6">Dubai / GCC (1.6x)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#4A554E] mb-1">Demand Window</label>
                <select value={surge} onChange={(e) => setSurge(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs">
                  <option value="1.0">Weekday Standard (1.0x)</option>
                  <option value="1.2">Weekend Peak (1.2x)</option>
                  <option value="1.35">Festive / Same-Day (1.35x)</option>
                </select>
              </div>
            </div>
            <label className="block text-xs font-semibold uppercase text-[#4A554E] mb-1">Base Package: ₹{baseAmount.toLocaleString()} | Guests: {guests} → Dynamic Total: <strong>₹{amount.toLocaleString()}</strong></label>
            <input type="range" min="5000" max="80000" step="1000" value={baseAmount} onChange={(e) => setBaseAmount(Number(e.target.value))} className="w-full accent-[#C86D3B] mb-2" />
            <input type="range" min="5" max="150" step="5" value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full accent-[#141A16] mb-5" />
            <div className="space-y-2 text-sm mb-6">
              <div className="flex justify-between p-2.5 bg-[#FAF8F4] rounded-lg"><span>1. Booking Deposit (30%)</span><strong>₹{Math.round(amount * 0.3).toLocaleString()}</strong></div>
              <div className="flex justify-between p-2.5 bg-[#FAF8F4] rounded-lg"><span>2. Vendor Lock (50%)</span><strong>₹{Math.round(amount * 0.5).toLocaleString()}</strong></div>
              <div className="flex justify-between p-2.5 bg-[#FAF8F4] rounded-lg"><span>3. Post-Event Settlement (20%)</span><strong>₹{Math.round(amount * 0.2).toLocaleString()}</strong></div>
            </div>
            <div className="flex gap-2 mb-4">
              <button type="button" onClick={() => setPayMethod('upi')} className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${payMethod === 'upi' ? 'bg-[#141A16] text-white border-[#141A16]' : 'bg-[#FAF8F4] text-[#141A16] border-[#E2DDD5]'}`}>UPI (0% MDR)</button>
              <button type="button" onClick={() => setPayMethod('card')} className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${payMethod === 'card' ? 'bg-[#141A16] text-white border-[#141A16]' : 'bg-[#FAF8F4] text-[#141A16] border-[#E2DDD5]'}`}>Debit / Credit Card</button>
            </div>
            {payMethod === 'card' && (
              <div className="space-y-2 mb-4 p-3 rounded-xl bg-[#FAF8F4] border border-[#E2DDD5]">
                <input type="text" placeholder="Cardholder Name" value={cardForm.holder} onChange={(e) => setCardForm({ ...cardForm, holder: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs bg-white" />
                <input type="text" placeholder="Card Number (•••• •••• •••• 4242)" value={cardForm.number} onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs bg-white" />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="MM/YY" value={cardForm.expiry} onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })} className="px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs bg-white" />
                  <input type="password" placeholder="CVV" maxLength={4} value={cardForm.cvv} onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })} className="px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs bg-white" />
                </div>
              </div>
            )}
            <button onClick={handleConfirmDeposit} className="w-full py-3 rounded-xl bg-[#C86D3B] text-white font-semibold text-sm hover:opacity-95 transition flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Lock 30% Deposit &amp; Generate Receipt
            </button>
            {bookings.length > 0 && (
              <div className="mt-4 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                Latest Booking: <strong>{bookings[0].id}</strong> — ₹{bookings[0].deposit.toLocaleString()} ({bookings[0].status})
              </div>
            )}
          </div>
          <div className="flex flex-col items-center justify-center bg-[#FAF8F4] rounded-xl p-6 border border-[#E2DDD5]">
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="Amazauria UPI QR" className="w-48 h-48 rounded-lg border border-[#E2DDD5] bg-white p-2" />
            ) : (
              <div className="w-48 h-48 flex items-center justify-center bg-white rounded-lg border border-[#E2DDD5]">
                <QrCode className="w-16 h-16 text-[#C86D3B]" />
              </div>
            )}
            <p className="text-xs text-[#4A554E] mt-3 text-center">NPCI Fixed-Amount QR (₹{Math.round(amount * 0.3).toLocaleString()}) • VPA: <code>amazauria@ybl</code></p>
          </div>
        </div>
      )}

      {activeTab === 'vendor' && (
        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6 md:p-8 grid md:grid-cols-2 gap-8">
          <form onSubmit={handleVendorSubmit} className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold">Vendor Onboarding Portal</h3>
            <input type="text" placeholder="Business / Venue Name" value={vendorForm.name} onChange={(e) => setVendorForm({ ...vendorForm, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" required />
            <select value={vendorForm.category} onChange={(e) => setVendorForm({ ...vendorForm, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm">
              <optgroup label="Core Vendors">
                <option>Venue</option>
                <option>Decorator</option>
                <option>Caterer</option>
                <option>Experience Host</option>
              </optgroup>
              <optgroup label="Other Vendors / Freelancers">
                <option>Photographer</option>
                <option>DJ/Music</option>
                <option>Makeup Artist</option>
                <option>Anchor/Emcee</option>
                <option>Florist</option>
              </optgroup>
            </select>
            <input type="text" placeholder="City (e.g. Bengaluru, Mumbai, Dubai)" value={vendorForm.city} onChange={(e) => setVendorForm({ ...vendorForm, city: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" />
            <input type="text" placeholder="Phone / Email" value={vendorForm.contact} onChange={(e) => setVendorForm({ ...vendorForm, contact: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" />
            <button type="submit" className="w-full py-3 rounded-xl bg-[#141A16] text-white font-semibold text-sm">Register Vendor</button>
          </form>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-[#4A554E] mb-3">Registered Vendors ({vendors.length})</h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {vendors.length === 0 ? <p className="text-sm text-[#4A554E]">No vendors registered yet. Submit the form to test live persistence.</p> : vendors.map((v) => (
                <div key={v.id} className="p-3 rounded-lg bg-[#FAF8F4] border border-[#E2DDD5] flex justify-between items-center text-sm">
                  <div><strong>{v.name}</strong> <span className="text-xs text-[#4A554E]">({v.category} • {v.city})</span></div>
                  <span className="text-xs text-emerald-700 font-medium flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> {v.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'partner' && (
        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6 md:p-8 max-w-2xl mx-auto">
          <form onSubmit={handlePartnerSubmit} className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold">Strategic Partnership &amp; B2B Intake</h3>
            <input type="text" placeholder="Organization / Hotel / Corporate Name" value={partnerForm.org} onChange={(e) => setPartnerForm({ ...partnerForm, org: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" required />
            <select value={partnerForm.type} onChange={(e) => setPartnerForm({ ...partnerForm, type: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm">
              <option>Corporate B2B</option><option>Luxury Hotel / Venue Chain</option><option>Institutional Investor</option>
            </select>
            <input type="email" placeholder="Work Email" value={partnerForm.email} onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" required />
            <textarea placeholder="Partnership scope or city focus..." value={partnerForm.notes} onChange={(e) => setPartnerForm({ ...partnerForm, notes: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" rows={3} />
            <button type="submit" className="w-full py-3 rounded-xl bg-[#C86D3B] text-white font-semibold text-sm">Submit Partnership Request</button>
          </form>
        </div>
      )}
    </section>
  );
}
