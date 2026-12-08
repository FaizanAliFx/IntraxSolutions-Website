import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import * as XLSX from 'xlsx';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'server', 'data');

const VIDEOS_UPLOAD_DIR = path.resolve(ROOT_DIR, 'public', 'uploads', 'videos');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(VIDEOS_UPLOAD_DIR)) {
  fs.mkdirSync(VIDEOS_UPLOAD_DIR, { recursive: true });
}

app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));
app.use(express.static(path.join(ROOT_DIR, 'public'), { maxAge: '7d' }));

// --- Persistent JSON Storage Helpers ---
function readJson<T>(fileName: string, fallback: T): T {
  const filePath = path.join(DATA_DIR, fileName);
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), 'utf8');
      return fallback;
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(fileName: string, data: T): void {
  const filePath = path.join(DATA_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

const DEFAULT_VIDEO_REVIEWS = [
  {
    id: 1,
    brand: 'Hastamuerte',
    category: 'Meta & Reels Ads',
    title: 'Streetwear Launch Funnel',
    metricBadge: '$1.92M+ Revenue',
    videoUrl: '/uploads/videos/reel-1.mp4',
    posterUrl: '/uploads/portfolios/pf-1-1.jpg',
    duration: '0:05',
    summary:
      'High-retention Meta Reels creative sequence driving 24,035+ apparel orders across cold and retargeting funnels.',
  },
  {
    id: 2,
    brand: 'Sweetapolita',
    category: 'D2C Video Creative',
    title: 'Product Bundle Hooks',
    metricBadge: '+69% Sales Lift',
    videoUrl: '/uploads/videos/reel-2.mp4',
    posterUrl: '/uploads/portfolios/pf-2-1.jpg',
    duration: '0:05',
    summary:
      'Direct-response seasonal assortment video variations built for rapid creative testing on Instagram and Facebook.',
  },
  {
    id: 3,
    brand: 'British Supplements',
    category: 'Performance Creative',
    title: 'UK Wellness Scale Reel',
    metricBadge: 'Up to 7.66x ROAS',
    videoUrl: '/uploads/videos/reel-3.mp4',
    posterUrl: '/uploads/portfolios/pf-3-1.jpg',
    duration: '0:05',
    summary:
      'Educational trust-led supplement video creatives scaling high-margin repeat orders across the UK market.',
  },
  {
    id: 4,
    brand: 'Rippl',
    category: 'TikTok & Paid Social',
    title: 'Gear Action Showcase',
    metricBadge: '47% AOV Increase',
    videoUrl: '/uploads/videos/reel-4.mp4',
    posterUrl: '/uploads/portfolios/pf-4-1.jpg',
    duration: '0:05',
    summary:
      'Fast-paced protective gear product storytelling engineered to boost thumbstop rate and multi-item bundles.',
  },
  {
    id: 5,
    brand: 'The Moss Way',
    category: 'AI UGC & Social Ads',
    title: 'Organic Wellness Story',
    metricBadge: '39.38% Retention',
    videoUrl: '/uploads/videos/reel-5.mp4',
    posterUrl: '/uploads/portfolios/pf-12-1.jpg',
    duration: '0:05',
    summary:
      'Problem-agitate-solve wellness video spots paired with segmented post-click lifecycle conversion flows.',
  },
  {
    id: 6,
    brand: 'Nurse Yard',
    category: 'Paid Social Scaling',
    title: 'Healthcare Apparel Ad Reel',
    metricBadge: '6.1x Blended ROAS',
    videoUrl: '/uploads/videos/reel-6.mp4',
    posterUrl: '/uploads/portfolios/pf-13-1.jpg',
    duration: '0:05',
    summary:
      'Benefit-driven video creative variations targeting healthcare professionals with high-converting social proof.',
  },
];

function sanitizeMediaUrl(rawUrl: unknown, allowImageData = false): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  if (allowImageData && /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

const ALLOWED_VIDEO_MIME: Record<string, string> = {
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/quicktime': '.mov',
};

const MAX_VIDEO_UPLOAD_BYTES = 15 * 1024 * 1024;

function normalizeFrameFit(raw: unknown): 'adapt' | 'cover' | 'contain' {
  if (raw === 'adapt' || raw === 'cover' || raw === 'contain') {
    return raw;
  }
  return 'adapt';
}

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  const secretFile = path.join(DATA_DIR, '.session_secret');
  if (fs.existsSync(secretFile)) {
    return fs.readFileSync(secretFile, 'utf8').trim();
  }
  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(secretFile, generated, 'utf8');
  return generated;
}

const SESSION_SECRET = getSessionSecret();

// --- Password & Token Helpers ---
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const keyBuf = Buffer.from(key, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

interface AdminRecord {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

interface TokenPayload {
  id: number;
  email: string;
  name: string;
  exp: number;
}

function signToken(payload: TokenPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): TokenPayload | null {
  try {
    const [encoded, sig] = token.split('.');
    if (!encoded || !sig) return null;
    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (!decoded || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > -1) {
      const k = part.slice(0, idx).trim();
      const v = decodeURIComponent(part.slice(idx + 1).trim());
      cookies[k] = v;
    }
  });
  return cookies;
}

function extractAdminFromRequest(req: express.Request): TokenPayload | null {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim();
    const verified = verifyToken(token);
    if (verified) return verified;
  }
  const cookies = parseCookies(req.headers.cookie);
  if (cookies.intrax_admin_token) {
    return verifyToken(cookies.intrax_admin_token);
  }
  return null;
}

function isHttpsRequest(req: express.Request): boolean {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return req.secure || proto === 'https';
}

function isSameOriginOrXhr(req: express.Request): boolean {
  if (req.headers['x-requested-with'] === 'XMLHttpRequest') return true;
  const origin = req.headers.origin;
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase();
  if (!origin || !host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const hasBearer = Boolean(req.headers.authorization && req.headers.authorization.startsWith('Bearer '));
  const isMutation = !['GET', 'HEAD', 'OPTIONS'].includes(req.method.toUpperCase());
  if (!hasBearer && isMutation && !isSameOriginOrXhr(req)) {
    res.status(403).json({ error: 'Cross-origin request blocked.' });
    return;
  }
  const admin = extractAdminFromRequest(req);
  if (!admin) {
    res.status(401).json({ error: 'Authentication required. Please sign in again.' });
    return;
  }
  (req as express.Request & { admin?: TokenPayload }).admin = admin;
  next();
}

function setAdminCookie(req: express.Request, res: express.Response, token: string) {
  const isHttps = isHttpsRequest(req);
  const maxAgeSec = 7 * 24 * 60 * 60;
  const parts = [
    `intrax_admin_token=${encodeURIComponent(token)}`,
    'Path=/',
    `Max-Age=${maxAgeSec}`,
    'HttpOnly',
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isHttps) {
    parts.push('Secure', 'Partitioned');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearAdminCookie(req: express.Request, res: express.Response) {
  const isHttps = isHttpsRequest(req);
  const parts = [
    'intrax_admin_token=',
    'Path=/',
    'Max-Age=0',
    'HttpOnly',
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isHttps) {
    parts.push('Secure', 'Partitioned');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

// --- Public API Routes ---
app.get('/api/case-studies', (_req, res) => {
  const items = readJson<any[]>('case_studies.json', []);
  res.json(items);
});

app.get('/api/portfolios', (_req, res) => {
  const items = readJson<any[]>('portfolios.json', []);
  res.json(items);
});

app.get('/api/testimonials', (_req, res) => {
  const items = readJson<any[]>('testimonials.json', []);
  res.json(items);
});

app.get('/api/video-reviews', (_req, res) => {
  const items = readJson<any[]>('video_reviews.json', DEFAULT_VIDEO_REVIEWS);
  res.json(items);
});

app.post('/api/contact', (req, res) => {
  const { fullName, email, phone, subject, message } = req.body || {};
  if (!fullName || String(fullName).trim().length < 2) {
    res.status(400).json({ error: 'Full name is required.' });
    return;
  }
  if (!email || !/\S+@\S+\.\S+/.test(String(email))) {
    res.status(400).json({ error: 'A valid email address is required.' });
    return;
  }
  if (!phone || String(phone).trim().length < 5) {
    res.status(400).json({ error: 'Phone number is required.' });
    return;
  }
  if (!subject || !String(subject).trim()) {
    res.status(400).json({ error: 'Subject is required.' });
    return;
  }
  if (!message || String(message).trim().length < 5) {
    res.status(400).json({ error: 'Message is required.' });
    return;
  }

  const messages = readJson<any[]>('messages.json', []);
  const nextId = messages.reduce((max, m) => Math.max(max, Number(m.id) || 0), 0) + 1;
  const record = {
    id: nextId,
    fullName: String(fullName).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    subject: String(subject).trim(),
    message: String(message).trim(),
    syncedToSheet: false,
    createdAt: new Date().toISOString(),
  };
  messages.unshift(record);
  writeJson('messages.json', messages);
  res.status(201).json({ success: true, id: record.id });
});

app.post('/api/newsletter', (req, res) => {
  const emailRaw = String(req.body?.email || '').trim().toLowerCase();
  if (!emailRaw || !/\S+@\S+\.\S+/.test(emailRaw)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  const subscribers = readJson<Array<{ id: number; email: string; createdAt: string }>>(
    'newsletter.json',
    []
  );
  if (subscribers.some((s) => s.email.toLowerCase() === emailRaw)) {
    res.status(200).json({ success: true, alreadySubscribed: true });
    return;
  }
  const nextId = subscribers.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0) + 1;
  subscribers.unshift({
    id: nextId,
    email: emailRaw,
    createdAt: new Date().toISOString(),
  });
  writeJson('newsletter.json', subscribers);
  res.status(201).json({ success: true, alreadySubscribed: false });
});

// --- Admin Auth Routes ---
app.get('/api/admin/status', (_req, res) => {
  const admins = readJson<AdminRecord[]>('admin.json', []);
  res.json({ needsClaim: admins.length === 0 });
});

app.post('/api/admin/claim', (req, res) => {
  const admins = readJson<AdminRecord[]>('admin.json', []);
  if (admins.length > 0) {
    res.status(403).json({ error: 'Administrator account already initialized. Please sign in.' });
    return;
  }
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || String(password).length < 8) {
    res.status(400).json({ error: 'Name, valid email, and password (8+ chars) are required.' });
    return;
  }
  const newAdmin: AdminRecord = {
    id: 1,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    passwordHash: hashPassword(String(password)),
    createdAt: new Date().toISOString(),
  };
  writeJson('admin.json', [newAdmin]);
  const token = signToken({
    id: newAdmin.id,
    name: newAdmin.name,
    email: newAdmin.email,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  setAdminCookie(req, res, token);
  res.json({
    token,
    admin: { id: newAdmin.id, name: newAdmin.name, email: newAdmin.email },
  });
});

app.post('/api/admin/login', (req, res) => {
  const admins = readJson<AdminRecord[]>('admin.json', []);
  const { email, password } = req.body || {};
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const found = admins.find((a) => a.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!found || !verifyPassword(String(password), found.passwordHash)) {
    res.status(401).json({ error: 'Invalid administrator email or password.' });
    return;
  }
  const token = signToken({
    id: found.id,
    name: found.name,
    email: found.email,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  setAdminCookie(req, res, token);
  res.json({
    token,
    admin: { id: found.id, name: found.name, email: found.email },
  });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  const admin = (req as express.Request & { admin?: TokenPayload }).admin!;
  res.json({ admin: { id: admin.id, name: admin.name, email: admin.email } });
});

app.post('/api/admin/logout', (req, res) => {
  clearAdminCookie(req, res);
  res.json({ success: true });
});

// --- Admin Dashboard & CRUD Routes ---
app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  const caseStudies = readJson<any[]>('case_studies.json', []);
  const portfolios = readJson<any[]>('portfolios.json', []);
  const testimonials = readJson<any[]>('testimonials.json', []);
  const videoReviews = readJson<any[]>('video_reviews.json', DEFAULT_VIDEO_REVIEWS);
  const messages = readJson<any[]>('messages.json', []);
  res.json({
    totalCaseStudies: caseStudies.length,
    totalPortfolios: portfolios.length,
    totalReviews: testimonials.length,
    totalVideoReviews: videoReviews.length,
    totalMessages: messages.length,
    recentMessages: messages.slice(0, 5),
  });
});

app.post('/api/admin/case-studies', requireAdmin, (req, res) => {
  const items = readJson<any[]>('case_studies.json', []);
  const nextId = items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  const now = new Date().toISOString();
  const body = req.body || {};
  const record = {
    id: nextId,
    code: String(nextId).padStart(2, '0'),
    storyLabel: String(body.storyLabel || body.title || `Success Story ${String(nextId).padStart(2, '0')}`),
    title: String(body.title || `Case Study ${String(nextId).padStart(2, '0')}`),
    badge: String(body.badge || ''),
    storeName: body.storeName ? String(body.storeName).trim() : null,
    period: String(body.period || ''),
    summary: String(body.summary || ''),
    image: String(body.image || ''),
    metrics: Array.isArray(body.metrics) ? body.metrics : [],
    createdAt: now,
    updatedAt: now,
  };
  items.push(record);
  writeJson('case_studies.json', items);
  res.status(201).json(record);
});

app.put('/api/admin/case-studies/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('case_studies.json', []);
  const idx = items.findIndex((c) => Number(c.id) === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Case study not found.' });
    return;
  }
  const body = req.body || {};
  items[idx] = {
    ...items[idx],
    storyLabel: String(body.storyLabel ?? items[idx].storyLabel),
    title: String(body.title ?? items[idx].title),
    badge: String(body.badge ?? items[idx].badge),
    storeName: body.storeName !== undefined ? (body.storeName ? String(body.storeName).trim() : null) : items[idx].storeName,
    period: String(body.period ?? items[idx].period),
    summary: String(body.summary ?? items[idx].summary),
    image: String(body.image ?? items[idx].image),
    metrics: Array.isArray(body.metrics) ? body.metrics : items[idx].metrics,
    updatedAt: new Date().toISOString(),
  };
  writeJson('case_studies.json', items);
  res.json(items[idx]);
});

app.delete('/api/admin/case-studies/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('case_studies.json', []);
  const filtered = items.filter((c) => Number(c.id) !== id);
  writeJson('case_studies.json', filtered);
  res.json({ success: true });
});

app.post('/api/admin/portfolios', requireAdmin, (req, res) => {
  const items = readJson<any[]>('portfolios.json', []);
  const nextId = items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  const now = new Date().toISOString();
  const body = req.body || {};
  const name = String(body.name || 'New Brand').trim();
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const record = {
    id: nextId,
    name,
    slug,
    description: String(body.description || ''),
    stats: Array.isArray(body.stats) ? body.stats : [],
    images: Array.isArray(body.images) ? body.images : [],
    createdAt: now,
    updatedAt: now,
  };
  items.push(record);
  writeJson('portfolios.json', items);
  res.status(201).json(record);
});

app.put('/api/admin/portfolios/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('portfolios.json', []);
  const idx = items.findIndex((p) => Number(p.id) === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Portfolio not found.' });
    return;
  }
  const body = req.body || {};
  const name = String(body.name ?? items[idx].name).trim();
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  items[idx] = {
    ...items[idx],
    name,
    slug,
    description: String(body.description ?? items[idx].description),
    stats: Array.isArray(body.stats) ? body.stats : items[idx].stats,
    images: Array.isArray(body.images) ? body.images : items[idx].images,
    updatedAt: new Date().toISOString(),
  };
  writeJson('portfolios.json', items);
  res.json(items[idx]);
});

app.delete('/api/admin/portfolios/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('portfolios.json', []);
  writeJson('portfolios.json', items.filter((p) => Number(p.id) !== id));
  res.json({ success: true });
});

app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
  const items = readJson<any[]>('testimonials.json', []);
  const nextId = items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  const now = new Date().toISOString();
  const body = req.body || {};
  const name = String(body.name || 'Client').trim();
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
  const record = {
    id: nextId,
    name,
    role: String(body.role || ''),
    company: body.company ? String(body.company).trim() : '',
    rating: Number(body.rating) || 5,
    text: String(body.text || ''),
    outcome: body.outcome ? String(body.outcome).trim() : '',
    profileImage: body.profileImage ? String(body.profileImage).trim() : null,
    avatarBg: 'from-[#102B58] to-[#086CE8]',
    initials: initials || 'IN',
    createdAt: now,
    updatedAt: now,
  };
  items.push(record);
  writeJson('testimonials.json', items);
  res.status(201).json(record);
});

app.put('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('testimonials.json', []);
  const idx = items.findIndex((t) => Number(t.id) === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Review not found.' });
    return;
  }
  const body = req.body || {};
  const name = String(body.name ?? items[idx].name).trim();
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
  items[idx] = {
    ...items[idx],
    name,
    role: String(body.role ?? items[idx].role),
    company: body.company !== undefined ? String(body.company).trim() : items[idx].company,
    rating: Number(body.rating ?? items[idx].rating),
    text: String(body.text ?? items[idx].text),
    outcome: body.outcome !== undefined ? String(body.outcome).trim() : items[idx].outcome,
    profileImage: body.profileImage !== undefined ? (body.profileImage ? String(body.profileImage).trim() : null) : items[idx].profileImage,
    initials: initials || items[idx].initials,
    updatedAt: new Date().toISOString(),
  };
  writeJson('testimonials.json', items);
  res.json(items[idx]);
});

app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('testimonials.json', []);
  writeJson('testimonials.json', items.filter((t) => Number(t.id) !== id));
  res.json({ success: true });
});

app.post('/api/admin/upload-video', requireAdmin, (req, res) => {
  const { mimeType, data } = req.body || {};
  const normalizedMime = typeof mimeType === 'string' ? mimeType.split(';')[0].trim().toLowerCase() : '';
  const ext = ALLOWED_VIDEO_MIME[normalizedMime];
  if (!ext) {
    res.status(400).json({ error: 'Only MP4, WebM, and MOV video files are supported.' });
    return;
  }
  if (typeof data !== 'string' || !data.trim()) {
    res.status(400).json({ error: 'Video file payload is required.' });
    return;
  }
  const base64Body = data.includes(',') ? data.split(',').pop() || '' : data;
  const buffer = Buffer.from(base64Body.trim(), 'base64');
  if (buffer.length === 0 || buffer.length > MAX_VIDEO_UPLOAD_BYTES) {
    res.status(400).json({ error: 'Video file must be non-empty and under 15 MB.' });
    return;
  }

  const safeFilename = `${crypto.randomUUID()}${ext}`;
  const resolvedPath = path.resolve(VIDEOS_UPLOAD_DIR, safeFilename);
  if (!resolvedPath.startsWith(VIDEOS_UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }

  fs.writeFileSync(resolvedPath, buffer);
  res.status(201).json({ url: `/uploads/videos/${safeFilename}` });
});

app.post('/api/admin/video-reviews', requireAdmin, (req, res) => {
  const items = readJson<any[]>('video_reviews.json', DEFAULT_VIDEO_REVIEWS);
  const body = req.body || {};
  const brand = String(body.brand || '').trim();
  const title = String(body.title || '').trim();
  const category = String(body.category || 'Client Video Review').trim();
  const metricBadge = String(body.metricBadge || '').trim();
  const duration = String(body.duration || '0:30').trim();
  const summary = String(body.summary || '').trim();
  const frameFit = normalizeFrameFit(body.frameFit);
  const videoUrl = sanitizeMediaUrl(body.videoUrl, false);
  const posterUrl = sanitizeMediaUrl(body.posterUrl ?? '', true);

  if (!brand || !title) {
    res.status(400).json({ error: 'Brand name and video title are required.' });
    return;
  }
  if (!videoUrl) {
    res.status(400).json({ error: 'A valid video URL or uploaded video file is required.' });
    return;
  }
  if (posterUrl === null) {
    res.status(400).json({ error: 'Poster thumbnail URL is invalid.' });
    return;
  }

  const nextId = items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  const now = new Date().toISOString();
  const record = {
    id: nextId,
    brand,
    category,
    title,
    metricBadge: metricBadge || 'Verified Review',
    videoUrl,
    posterUrl,
    duration: duration || '0:30',
    summary,
    frameFit,
    createdAt: now,
    updatedAt: now,
  };
  items.push(record);
  writeJson('video_reviews.json', items);
  res.status(201).json(record);
});

app.put('/api/admin/video-reviews/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('video_reviews.json', DEFAULT_VIDEO_REVIEWS);
  const idx = items.findIndex((v) => Number(v.id) === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Video review not found.' });
    return;
  }

  const body = req.body || {};
  const videoUrl =
    body.videoUrl !== undefined ? sanitizeMediaUrl(body.videoUrl, false) : items[idx].videoUrl;
  const posterUrl =
    body.posterUrl !== undefined ? sanitizeMediaUrl(body.posterUrl, true) : items[idx].posterUrl;

  if (!videoUrl) {
    res.status(400).json({ error: 'A valid video URL or uploaded video file is required.' });
    return;
  }
  if (posterUrl === null) {
    res.status(400).json({ error: 'Poster thumbnail URL is invalid.' });
    return;
  }

  items[idx] = {
    ...items[idx],
    brand: String(body.brand ?? items[idx].brand).trim(),
    category: String(body.category ?? items[idx].category).trim(),
    title: String(body.title ?? items[idx].title).trim(),
    metricBadge: String(body.metricBadge ?? items[idx].metricBadge).trim(),
    videoUrl,
    posterUrl,
    duration: String(body.duration ?? items[idx].duration).trim(),
    summary: String(body.summary ?? items[idx].summary).trim(),
    frameFit:
      body.frameFit !== undefined
        ? normalizeFrameFit(body.frameFit)
        : normalizeFrameFit(items[idx].frameFit),
    updatedAt: new Date().toISOString(),
  };
  writeJson('video_reviews.json', items);
  res.json(items[idx]);
});

app.delete('/api/admin/video-reviews/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const items = readJson<any[]>('video_reviews.json', DEFAULT_VIDEO_REVIEWS);
  const target = items.find((v) => Number(v.id) === id);
  writeJson(
    'video_reviews.json',
    items.filter((v) => Number(v.id) !== id)
  );
  if (target && typeof target.videoUrl === 'string') {
    const match = target.videoUrl.match(/^\/uploads\/videos\/([0-9a-f-]{36}\.(?:mp4|webm|mov))$/i);
    if (match) {
      const candidate = path.resolve(VIDEOS_UPLOAD_DIR, match[1]);
      if (candidate.startsWith(VIDEOS_UPLOAD_DIR + path.sep) && fs.existsSync(candidate)) {
        fs.unlinkSync(candidate);
      }
    }
  }
  res.json({ success: true });
});

app.get('/api/admin/messages', requireAdmin, (_req, res) => {
  const messages = readJson<any[]>('messages.json', []);
  res.json(messages);
});

app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const messages = readJson<any[]>('messages.json', []);
  writeJson('messages.json', messages.filter((m) => Number(m.id) !== id));
  res.json({ success: true });
});

app.get('/api/admin/messages/export', requireAdmin, (_req, res) => {
  const messages = readJson<any[]>('messages.json', []);
  const rows = messages.map((m) => ({
    ID: m.id,
    'Full Name': m.fullName,
    Email: m.email,
    Phone: m.phone,
    Subject: m.subject,
    Message: m.message,
    'Submitted At': m.createdAt,
  }));
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, 'Messages');
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="intrax-solutions-messages.xlsx"');
  res.send(buf);
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(ROOT_DIR, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(ROOT_DIR, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Intrax Solutions server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
