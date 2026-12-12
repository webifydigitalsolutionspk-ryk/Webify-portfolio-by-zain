import 'dotenv/config';
import express from 'express';
import type {Request, Response} from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createServer as createViteServer} from 'vite';

interface InquiryPayload {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  service: string;
  description: string;
}

interface StoredInquiry extends InquiryPayload {
  id: string;
  submittedAt: string;
}

const ALLOWED_SERVICES = new Set<string>([
  'Basic Package (Rs. 12,000)',
  'Standard Package (Rs. 30,000)',
  'Premium Package (Rs. 55,000)',
  'Business Website Development',
  'Restaurant & Cafe Websites',
  'E-commerce Website Development',
  'Custom Web Applications',
  'Admin Dashboard Development',
  'Website Redesign & Optimization',
  'Responsive UI Development',
  'Database Integration',
  'General Web Consultation',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,22}$/;

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

// Serialize disk writes so concurrent inquiry requests never race
let writeQueue: Promise<void> = Promise.resolve();

// Sliding-window IP rate limiter (max 10 inquiries per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  // Remove ASCII control characters except newlines/tabs, then trim
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, maxLen);
}

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, {recursive: true});

    let existing: StoredInquiry[] = [];
    try {
      const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as StoredInquiry[];
      }
    } catch {
      existing = [];
    }

    existing.push(entry);

    const tempPath = path.resolve(DATA_DIR, `inquiries.${crypto.randomUUID()}.tmp`);
    await fs.writeFile(tempPath, JSON.stringify(existing, null, 2), 'utf8');
    await fs.rename(tempPath, INQUIRIES_FILE);
  });

  await writeQueue;
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', true);
  app.use(express.json({limit: '16kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries submitted recently. Please wait a few minutes or reach out directly via WhatsApp.',
      });
      return;
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({
        ok: false,
        error: 'Invalid request body.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const fullName = cleanText(body.fullName, 100);
    const businessName = cleanText(body.businessName, 120);
    const email = cleanText(body.email, 160).toLowerCase();
    const whatsapp = cleanText(body.whatsapp, 24);
    const service = cleanText(body.service, 80);
    const description = cleanText(body.description, 2000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (!PHONE_REGEX.test(whatsapp)) {
      fieldErrors.whatsapp = 'Please enter a valid WhatsApp number with country or area code.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select a valid service from the list.';
    }
    if (description.length < 10) {
      fieldErrors.description = 'Please describe your project goals (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: StoredInquiry = {
      id: `WEB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      fullName,
      businessName,
      email,
      whatsapp,
      service,
      description,
      submittedAt: new Date().toISOString(),
    };

    try {
      await persistInquiry(record);
      res.status(201).json({
        ok: true,
        inquiryId: record.id,
        submittedAt: record.submittedAt,
        message: 'Your inquiry has been received and saved. We will review your project details and respond shortly.',
      });
    } catch (error) {
      console.error('Failed to persist inquiry:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to save your inquiry right now. Please try again or contact us directly via email or WhatsApp.',
      });
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`WEBIFY Digital Solutions server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
