# TechOctopus NG

Classic developer-studio website for TechOctopus NG (Port Harcourt), built as a small Express app.

## Run locally

```bash
npm install
npm start        # http://localhost:3000
npm run dev      # auto-restart on changes (Node 18+)
```

## Structure

```
server.js          Express server: security headers, static files, /healthz, POST /api/brief
public/index.html  The full site (single page: Services, Process, Stack, About, FAQ, Contact)
package.json       Start scripts; only dependency is Express
```

## How the contact form works

The brief form posts to `POST /api/brief`. The server validates it and returns a
WhatsApp deep link with the brief pre-filled, so enquiries land on WhatsApp.
Set `WHATSAPP_NUMBER` in the environment to change the destination number
(defaults to the studio number). Swap that handler for email/CRM when ready.

## Deploy

Any Node host works (Render, Railway, Fly.io, a VPS with PM2, cPanel Node app):

- Build command: `npm install`
- Start command: `npm start`
- The host sets `PORT`; the app reads it.

Note: Netlify's static hosting does not run a long-lived Express server.
To keep the techoctopus.netlify.app address, either deploy this app to a Node
host and point the domain/subdomain at it, or keep Netlify serving the static
`public/` folder (the page works standalone; only `/api/brief` needs the server,
and the form falls back to opening WhatsApp directly).

## Optional upgrades (nothing on the page is a placeholder)

- A real photo of KG to replace the founder monogram card (About section)
- A booking link (Calendly or similar) alongside the WhatsApp booking route
- LinkedIn / X / Instagram links (footer; GitHub is already linked)
- Privacy / Terms pages
- Company-domain email to replace the Gmail address
- Verified proof numbers, if you want stats back in the proof strip

`netlify.toml` keeps the existing Netlify address working as a static
fallback (publishes `public/`); `render.yaml` is a ready Blueprint if the
Express app is deployed to Render instead.
