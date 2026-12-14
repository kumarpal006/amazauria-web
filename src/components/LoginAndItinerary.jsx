import React, { useState } from 'react';
import { User, Clock, Plus, CheckCircle2, LogOut } from 'lucide-react';

export default function LoginAndItinerary() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amazauria_user') || 'null'); } catch { return null; }
  });
  const [loginForm, setLoginForm] = useState({ name: '', email: '', phone: '' });
  const [itinerary, setItinerary] = useState([
    { id: 1, time: '06:00 PM', title: 'Venue Decor & Lighting Setup', owner: 'Vendor Lead' },
    { id: 2, time: '07:00 PM', title: 'Guest Arrival & Welcome Drinks', owner: 'Host Concierge' },
    { id: 3, time: '08:00 PM', title: 'Main Celebration & Cake Ceremony', owner: 'Event Captain' },
    { id: 4, time: '08:45 PM', title: 'Curated Dinner & Live Music', owner: 'Catering Partner' },
  ]);
  const [newItem, setNewItem] = useState({ time: '', title: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginForm.email && !loginForm.phone) return;
    localStorage.setItem('amazauria_user', JSON.stringify(loginForm));
    setUser(loginForm);
  };

  const handleLogout = () => {
    localStorage.removeItem('amazauria_user');
    setUser(null);
  };

  const addItineraryStep = (e) => {
    e.preventDefault();
    if (!newItem.time || !newItem.title) return;
    setItinerary([...itinerary, { id: Date.now(), time: newItem.time, title: newItem.title, owner: 'Custom' }]);
    setNewItem({ time: '', title: '' });
  };

  return (
    <section id="login-itinerary" className="py-16 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6 md:p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-2xl font-semibold flex items-center gap-2">
              <User className="w-5 h-5 text-[#C86D3B]" /> Customer &amp; Partner Login
            </h3>
            {user && (
              <button onClick={handleLogout} className="text-xs text-[#4A554E] hover:text-[#141A16] flex items-center gap-1">
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            )}
          </div>
          {user ? (
            <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm">
              <div className="flex items-center gap-2 text-emerald-800 font-semibold mb-1">
                <CheckCircle2 className="w-4 h-4" /> Signed in as {user.name || 'Guest'}
              </div>
              <p className="text-emerald-700 text-xs">{user.email} • {user.phone}</p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-3">
              <input type="text" placeholder="Full Name" value={loginForm.name} onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" required />
              <input type="email" placeholder="Email Address" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" required />
              <input type="tel" placeholder="Mobile Number (+91...)" value={loginForm.phone} onChange={(e) => setLoginForm({ ...loginForm, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-[#E2DDD5] text-sm" />
              <button type="submit" className="w-full py-3 rounded-xl bg-[#141A16] text-white font-semibold text-sm">Continue to Dashboard</button>
            </form>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-[#E2DDD5] p-6 md:p-8">
          <h3 className="font-serif text-2xl font-semibold flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-[#C86D3B]" /> Live Event Itinerary
          </h3>
          <div className="space-y-2.5 mb-4 max-h-56 overflow-y-auto">
            {itinerary.map((step) => (
              <div key={step.id} className="flex items-center justify-between p-3 rounded-lg bg-[#FAF8F4] border border-[#E2DDD5] text-sm">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#C86D3B] mr-2">{step.time}</span>
                  <span className="font-medium text-[#141A16]">{step.title}</span>
                </div>
                <span className="text-[11px] text-[#4A554E]">{step.owner}</span>
              </div>
            ))}
          </div>
          <form onSubmit={addItineraryStep} className="flex gap-2">
            <input type="text" placeholder="09:30 PM" value={newItem.time} onChange={(e) => setNewItem({ ...newItem, time: e.target.value })} className="w-28 px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs" />
            <input type="text" placeholder="Add custom milestone..." value={newItem.title} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} className="flex-1 px-3 py-2 rounded-lg border border-[#E2DDD5] text-xs" />
            <button type="submit" className="px-3 py-2 rounded-lg bg-[#C86D3B] text-white text-xs font-semibold flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
