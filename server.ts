import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { DEFAULT_PORTFOLIO_DATA } from './src/data/defaultPortfolio.ts';
import type { ContactMessage, PortfolioData } from './src/types/portfolio.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.resolve(__dirname, 'uploads');
const PORTFOLIO_FILE = path.resolve(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'messages.json');
const AUTH_FILE = path.resolve(DATA_DIR, 'auth.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Signing key kept exclusively in memory or env, never written to .env.example
const TOKEN_SECRET = process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
  ? process.env.SESSION_SECRET
  : crypto.randomBytes(32).toString('hex');

interface AuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

function safeReadJson<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function atomicWriteJson(filePath: string, data: unknown): void {
  const tmpPath = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

function getPortfolio(): PortfolioData {
  const existing = safeReadJson<PortfolioData | null>(PORTFOLIO_FILE, null);
  if (existing) return existing;
  atomicWriteJson(PORTFOLIO_FILE, DEFAULT_PORTFOLIO_DATA);
  return DEFAULT_PORTFOLIO_DATA;
}

function savePortfolio(data: PortfolioData): PortfolioData {
  atomicWriteJson(PORTFOLIO_FILE, data);
  return data;
}

function getMessages(): ContactMessage[] {
  return safeReadJson<ContactMessage[]>(MESSAGES_FILE, []);
}

function saveMessages(messages: ContactMessage[]): void {
  atomicWriteJson(MESSAGES_FILE, messages);
}

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return { salt: usedSalt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function getEnvPassword(): string {
  return (process.env.OWNER_ADMIN_PASSWORD || '').trim();
}

function getAuthRecord(): AuthRecord | null {
  return safeReadJson<AuthRecord | null>(AUTH_FILE, null);
}

function isOwnerClaimed(): boolean {
  if (getEnvPassword().length > 0) return true;
  return getAuthRecord() !== null;
}

function issueBearerToken(): string {
  const payload = {
    role: 'owner',
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
    jti: crypto.randomUUID(),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyBearerToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, providedSig] = parts;
  const expectedSig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return payload.role === 'owner' && typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function requireOwner(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match || !verifyBearerToken(match[1])) {
    res.status(401).json({ error: 'Unauthorized. Owner sign-in required.' });
    return;
  }
  next();
}

function sanitizeSafeUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/uploads/') || trimmed.startsWith('/src/assets/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function sanitizePortfolioUrls(data: PortfolioData): PortfolioData {
  return {
    ...data,
    profile: {
      ...data.profile,
      linkedinUrl: sanitizeSafeUrl(data.profile.linkedinUrl) || 'https://www.linkedin.com/in/abdo-ashour-81483b44a',
      githubUrl: sanitizeSafeUrl(data.profile.githubUrl),
      portraitUrl: sanitizeSafeUrl(data.profile.portraitUrl),
      cvPdfUrl: sanitizeSafeUrl(data.profile.cvPdfUrl),
    },
    projects: data.projects.map((p) => ({
      ...p,
      coverImage: sanitizeSafeUrl(p.coverImage) || p.coverImage,
      githubUrl: sanitizeSafeUrl(p.githubUrl),
      liveDemoUrl: sanitizeSafeUrl(p.liveDemoUrl),
      screenshots: (p.screenshots || []).map((s) => ({
        ...s,
        url: sanitizeSafeUrl(s.url),
      })).filter((s) => Boolean(s.url)),
    })),
    certificates: data.certificates.map((c) => ({
      ...c,
      imageUrl: sanitizeSafeUrl(c.imageUrl),
    })),
  };
}

// Multer storage with strict extension & MIME validation
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeExt = ['.png', '.jpg', '.jpeg', '.webp', '.pdf'].includes(ext) ? ext : '';
    const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${safeExt}`;
    cb(null, uniqueName);
  },
});

const uploadImage = multer({
  storage,
  limits: { fileSize: 6 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PNG, JPEG, and WebP images are permitted.'));
    }
  },
});

const uploadPdf = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are permitted for the CV.'));
    }
  },
});

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '2mb' }));

  // Serve confined uploaded files safely
  app.get('/uploads/:filename', (req: Request, res: Response) => {
    const rawName = path.basename(String(req.params.filename || ''));
    const resolved = path.resolve(UPLOADS_DIR, rawName);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File not found' });
      return;
    }
    res.sendFile(resolved);
  });

  // Public portfolio data
  app.get('/api/portfolio', (_req: Request, res: Response) => {
    res.json(getPortfolio());
  });

  // Direct CV download endpoint
  app.get('/api/cv/download', (_req: Request, res: Response) => {
    const portfolio = getPortfolio();
    const cvUrl = portfolio.profile.cvPdfUrl;
    if (!cvUrl || !cvUrl.startsWith('/uploads/')) {
      res.status(404).json({ error: 'CV PDF has not been uploaded yet.' });
      return;
    }
    const fileName = path.basename(cvUrl);
    const resolved = path.resolve(UPLOADS_DIR, fileName);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'CV file not found on server.' });
      return;
    }
    const downloadName = portfolio.profile.cvFileName && portfolio.profile.cvFileName.endsWith('.pdf')
      ? portfolio.profile.cvFileName
      : 'Abdo_Ashour_CV.pdf';
    res.download(resolved, downloadName);
  });

  // Public validated contact form submission
  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please provide a valid name (2-120 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 2 || subject.length > 180) {
      res.status(400).json({ error: 'Please provide a subject (2-180 characters).' });
      return;
    }
    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({ error: 'Please write a message between 10 and 4000 characters.' });
      return;
    }

    const newMsg: ContactMessage = {
      id: `msg-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };

    const messages = getMessages();
    messages.unshift(newMsg);
    saveMessages(messages);

    res.status(201).json({ ok: true, id: newMsg.id });
  });

  // Owner auth status (never exposes secrets)
  app.get('/api/auth/status', (req: Request, res: Response) => {
    const header = req.headers.authorization || '';
    const match = /^Bearer\s+(.+)$/i.exec(header);
    const authenticated = Boolean(match && verifyBearerToken(match[1]));
    res.json({
      claimed: isOwnerClaimed(),
      authenticated,
      envConfigured: getEnvPassword().length > 0,
    });
  });

  // One-time owner claim when no password exists in env or store
  app.post('/api/auth/claim', (req: Request, res: Response) => {
    if (isOwnerClaimed()) {
      res.status(409).json({ error: 'Owner password is already configured. Please sign in.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }
    const { salt, hash } = hashPassword(password);
    atomicWriteJson(AUTH_FILE, {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    } satisfies AuthRecord);

    const token = issueBearerToken();
    res.status(201).json({ token });
  });

  // Owner login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPassword = getEnvPassword();
    if (envPassword.length > 0) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPassword);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        res.status(401).json({ error: 'Invalid owner password.' });
        return;
      }
      res.json({ token: issueBearerToken() });
      return;
    }

    const auth = getAuthRecord();
    if (!auth) {
      res.status(400).json({ error: 'Owner password has not been claimed yet.' });
      return;
    }
    if (!verifyPassword(password, auth.salt, auth.hash)) {
      res.status(401).json({ error: 'Invalid owner password.' });
      return;
    }
    res.json({ token: issueBearerToken() });
  });

  // Protected Owner Mutation Routes
  app.put('/api/owner/portfolio', requireOwner, (req: Request, res: Response) => {
    const body = req.body as PortfolioData;
    if (!body || typeof body !== 'object' || !body.profile || !Array.isArray(body.projects)) {
      res.status(400).json({ error: 'Invalid portfolio payload.' });
      return;
    }
    const sanitized = sanitizePortfolioUrls(body);
    const saved = savePortfolio(sanitized);
    res.json(saved);
  });

  app.post('/api/owner/upload/image', requireOwner, (req: Request, res: Response) => {
    uploadImage.single('file')(req, res, (err: unknown) => {
      if (err) {
        const msg = err instanceof Error ? err.message : 'Image upload failed.';
        res.status(400).json({ error: msg });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No image file provided.' });
        return;
      }
      res.status(201).json({ url: `/uploads/${req.file.filename}` });
    });
  });

  app.post('/api/owner/upload/cv', requireOwner, (req: Request, res: Response) => {
    uploadPdf.single('file')(req, res, (err: unknown) => {
      if (err) {
        const msg = err instanceof Error ? err.message : 'PDF upload failed.';
        res.status(400).json({ error: msg });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No PDF file provided.' });
        return;
      }
      const portfolio = getPortfolio();
      portfolio.profile.cvPdfUrl = `/uploads/${req.file.filename}`;
      portfolio.profile.cvFileName = path.basename(req.file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_') || 'Abdo_Ashour_CV.pdf';
      savePortfolio(portfolio);
      res.status(201).json({
        cvPdfUrl: portfolio.profile.cvPdfUrl,
        cvFileName: portfolio.profile.cvFileName,
      });
    });
  });

  app.get('/api/owner/messages', requireOwner, (_req: Request, res: Response) => {
    res.json(getMessages());
  });

  app.patch('/api/owner/messages/:id/read', requireOwner, (req: Request, res: Response) => {
    const messages = getMessages();
    const target = messages.find((m) => m.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    target.read = Boolean((req.body as { read?: boolean })?.read ?? true);
    saveMessages(messages);
    res.json(target);
  });

  app.delete('/api/owner/messages/:id', requireOwner, (req: Request, res: Response) => {
    const messages = getMessages();
    const next = messages.filter((m) => m.id !== req.params.id);
    saveMessages(next);
    res.json({ ok: true });
  });

  // Vite dev middleware or production static assets
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
