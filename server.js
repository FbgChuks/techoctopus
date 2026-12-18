'use strict';

const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Behind Netlify/Vercel/Render/Railway proxies, trust the first proxy hop
// so req.ip and protocol detection behave correctly.
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Basic security headers (no extra dependency needed for a brochure site).
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  next();
});

// Parse JSON/form bodies for the brief endpoint, with a tight size limit.
app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false, limit: '32kb' }));

// Health check for hosting platforms and uptime monitors.
app.get('/healthz', (req, res) => {
  res.json({ ok: true, service: 'techoctopus-ng', uptime: process.uptime() });
});

// Project brief endpoint. Validates the submission and returns a WhatsApp
// deep link with the brief pre-filled, so enquiries land where KG already
// works. Swap the return for an email/CRM call when one is set up.
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '2348125932792';

app.post('/api/brief', (req, res) => {
  const { name, business, contact, budget, message } = req.body || {};

  const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const brief = {
    name: clean(name, 120),
    business: clean(business, 160),
    contact: clean(contact, 160),
    budget: clean(budget, 80),
    message: clean(message, 2000),
  };

  if (!brief.name || !brief.contact || !brief.message) {
    return res.status(400).json({
      ok: false,
      error: 'Please add your name, a contact route, and a short project summary.',
    });
  }

  const lines = [
    `Hello TechOctopus NG, I'm ${brief.name}.`,
    brief.business ? `Business: ${brief.business}` : null,
    `Contact: ${brief.contact}`,
    brief.budget ? `Budget: ${brief.budget}` : null,
    `Project: ${brief.message}`,
  ].filter(Boolean);

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

  return res.json({ ok: true, whatsappUrl });
});

// Static site. HTML revalidates; assets get a day of cache.
app.use(
  express.static(path.join(__dirname, 'public'), {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.set('Cache-Control', 'no-cache');
      } else {
        res.set('Cache-Control', 'public, max-age=86400');
      }
    },
  })
);

// Single-page site: unknown routes return the homepage for direct links,
// except API paths, which stay honest 404s.
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ ok: false, error: 'Not found' });
  }
  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ ok: false, error: 'Something went wrong. Please try WhatsApp instead.' });
});

app.listen(PORT, () => {
  console.log(`TechOctopus NG running on http://localhost:${PORT}`);
});
