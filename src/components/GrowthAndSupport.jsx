import React, { useState } from 'react';
import { Tag, Share2, FileText, Headphones, Printer } from 'lucide-react';

export default function GrowthAndSupport() {
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [refCode] = useState('AMZ-PARTNER-10');
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  const applyCoupon = (e) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (code === 'MOMENTS10') setDiscount(10);
    else if (code === 'FOUNDER20') setDiscount(20);
    else setDiscount(0);
  };

  const handleSupport = (e) => {
    e.preventDefault();
    if (!supportMsg.trim()) return;
    setSupportSent(true);
    setSupportMsg('');
  };

  return (
    <section id="growth-support" className="py-16 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6">
          <h3 className="font-serif text-xl font-semibold flex items-center gap-2 mb-3">
            <Tag className="w-5 h-5 text-[#C86D3B]" /> Coupons &amp; Referrals
          </h3>
          <form onSubmit={applyCoupon} className="flex gap-2 mb-3">
            <input type="text" placeholder="MOMENTS10 or FOUNDER20" value={coupon} onChange={(e) => setCoupon(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs" />
            <button type="submit" className="px-3 py-2 rounded-lg bg-[#141A16] text-white text-xs font-semibold">Apply</button>
          </form>
          {discount > 0 && <p className="text-xs text-emerald-700 font-medium mb-3">{discount}% discount unlocked!</p>}
          <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E2DDD5] text-xs">
            <div className="font-semibold flex items-center gap-1 mb-1"><Share2 className="w-3.5 h-3.5 text-[#C86D3B]" /> Referral Commission (10%)</div>
            <code>{refCode}</code> — Earn 10% commission on every referred booking.
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6">
          <h3 className="font-serif text-xl font-semibold flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-[#C86D3B]" /> GST Invoice &amp; Bill
          </h3>
          <div className="text-xs space-y-1.5 bg-[#FAF8F4] p-3.5 rounded-xl border border-[#E2DDD5] mb-3">
            <div className="flex justify-between"><span>Package Base</span><span>₹15,000</span></div>
            <div className="flex justify-between"><span>Discount ({discount}%)</span><span>-₹{Math.round(15000 * discount / 100).toLocaleString()}</span></div>
            <div className="flex justify-between"><span>GST (18%)</span><span>₹{Math.round(15000 * (1 - discount / 100) * 0.18).toLocaleString()}</span></div>
            <div className="flex justify-between font-bold border-t border-[#E2DDD5] pt-1.5"><span>Total Payable</span><span>₹{Math.round(15000 * (1 - discount / 100) * 1.18).toLocaleString()}</span></div>
          </div>
          <button onClick={() => window.print()} className="w-full py-2.5 rounded-xl bg-[#C86D3B] text-white text-xs font-semibold flex items-center justify-center gap-1.5">
            <Printer className="w-3.5 h-3.5" /> Print / Save GST Invoice PDF
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6">
          <h3 className="font-serif text-xl font-semibold flex items-center gap-2 mb-3">
            <Headphones className="w-5 h-5 text-[#C86D3B]" /> 24/7 Specialist Concierge
          </h3>
          <form onSubmit={handleSupport} className="space-y-2.5">
            <textarea placeholder="Need a dedicated celebration specialist or custom venue?" value={supportMsg} onChange={(e) => setSupportMsg(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs" rows={3} />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-[#141A16] text-white text-xs font-semibold">Request Specialist Callback</button>
            {supportSent && <p className="text-xs text-emerald-700">Specialist assigned! Calling +91 73533 19757 shortly.</p>}
          </form>
          <div className="mt-3 pt-3 border-t border-[#E2DDD5] flex gap-3 text-xs text-[#4A554E]">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#141A16]">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#141A16]">LinkedIn</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#141A16]">YouTube</a>
          </div>
        </div>
      </div>
    </section>
  );
}
