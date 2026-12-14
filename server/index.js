import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateUPIQR, buildIntentLinks } from 'upipay';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'db.json');

function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    return { bookings: [], vendors: [], partners: [] };
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    service: 'Amazauria Celebration OS API',
    status: 'live',
    frontend: 'https://amazuraria.netlify.app',
    endpoints: ['/api/health', '/api/bookings', '/api/vendors', '/api/partners', '/api/pay/qr'],
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'amazauria-backend', timestamp: new Date().toISOString() });
});

app.get('/api/bookings', (_req, res) => res.json(readDB().bookings));
app.post('/api/bookings', (req, res) => {
  const db = readDB();
  const entry = { id: `AMZ-${Date.now().toString().slice(-6)}`, ...req.body, createdAt: new Date().toISOString() };
  db.bookings.unshift(entry);
  writeDB(db);
  res.status(201).json(entry);
});

app.patch('/api/bookings/:id', (req, res) => {
  const db = readDB();
  const idx = db.bookings.findIndex((b) => String(b.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Booking not found' });
  db.bookings[idx] = { ...db.bookings[idx], ...req.body, updatedAt: new Date().toISOString() };
  writeDB(db);
  res.json(db.bookings[idx]);
});

app.get('/api/vendors', (_req, res) => res.json(readDB().vendors));
app.post('/api/vendors', (req, res) => {
  const db = readDB();
  const entry = { id: Date.now(), status: 'Verified Onboarding', ...req.body, createdAt: new Date().toISOString() };
  db.vendors.unshift(entry);
  writeDB(db);
  res.status(201).json(entry);
});

app.patch('/api/vendors/:id', (req, res) => {
  const db = readDB();
  const idx = db.vendors.findIndex((v) => String(v.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Vendor not found' });
  db.vendors[idx] = { ...db.vendors[idx], ...req.body, updatedAt: new Date().toISOString() };
  writeDB(db);
  res.json(db.vendors[idx]);
});

app.get('/api/partners', (_req, res) => res.json(readDB().partners));
app.post('/api/partners', (req, res) => {
  const db = readDB();
  const entry = { id: Date.now(), status: 'Submitted', ...req.body, createdAt: new Date().toISOString() };
  db.partners.unshift(entry);
  writeDB(db);
  res.status(201).json(entry);
});

app.patch('/api/partners/:id', (req, res) => {
  const db = readDB();
  const idx = db.partners.findIndex((p) => String(p.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Partner not found' });
  db.partners[idx] = { ...db.partners[idx], ...req.body, updatedAt: new Date().toISOString() };
  writeDB(db);
  res.json(db.partners[idx]);
});

app.post('/api/pay/qr', async (req, res) => {
  try {
    const { amount, orderId } = req.body;
    const qr = await generateUPIQR({
      vpa: process.env.AMAZAURIA_VPA || 'amazauria@ybl',
      name: 'Amazauria Celebrations',
      amount: Number(amount),
      orderId: orderId || `AMZ_${Date.now()}`,
      note: 'Amazauria Milestone Deposit',
      mode: 'fixed',
    });
    const links = buildIntentLinks(qr.upiUri);
    res.json({ ...qr, links });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Amazauria Backend running on http://localhost:${PORT}`));
