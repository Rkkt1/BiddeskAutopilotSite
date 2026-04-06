# Biddesk Autopilot Site Deployment

## Stack
- Static Vite site
- Suitable for Vercel free tier

## Local dev
```bash
cd /Users/rkkt/.openclaw/workspace/site
npm install
npm run dev
```

## Build
```bash
cd /Users/rkkt/.openclaw/workspace/site
npm install
npm run build
```

## Vercel deploy
1. Create/import a Vercel project from this `site/` directory.
2. Framework preset: `Other` / static Vite app.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Root directory: `site`

## Domain setup for Namecheap
Recommended Phase 1 routing:
- `www` -> CNAME to Vercel target provided in Vercel
- `@` -> redirect to `https://www.biddeskautopilot.com` OR use Vercel apex records if available on your plan/setup

Remove old parking records first.

## Launch checklist
- Replace placeholder contact email in `main.js`
- Add privacy policy / terms if you plan to run lead capture
- Connect custom domain in Vercel
- Confirm DNS propagation
- Test mobile layout
