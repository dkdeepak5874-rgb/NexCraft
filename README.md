# NexCraft — Digital Studio

An interactive portfolio and enquiry website for a web design agency. Built with React, Vite, GSAP, Three.js, React Three Fiber, Drei and OGL.

## Features

- Cinematic 3D device hero with a CSS fallback for devices without WebGL
- Animated project cards and interactive desktop/mobile showcase
- Enquiry form: WhatsApp or email, with contact consent
- D1-backed lead pipeline with New, Contacted and Closed statuses
- Owner-only dashboard, with direct WhatsApp and email links

## Development

Requires Node.js 24 or later.

```sh
npm ci
npm run dev
```

Vite previews the frontend; production API endpoints are served by the Worker. Build and test the full code:

```sh
npm run build
npm run validate
node scripts/test.mjs
```

## Deploy on Cloudflare Workers

This copy intentionally excludes existing customer records, platform-specific identifiers, personal contact details, and private credentials. The existing private website is unchanged.

1. Create a Cloudflare account and D1 database.
2. Copy `wrangler.example.toml` to `wrangler.toml`, replace the database ID with your newly created database's ID, and choose your Worker name.
3. Authenticate with Wrangler and apply migrations using `npx wrangler d1 migrations apply nexcraft-leads --remote`.
4. Configure a long, random admin password using `npx wrangler secret put ADMIN_PASSWORD`. Never commit the password. The dashboard uses HTTPS Basic authentication: username `owner` and this password. Keep production behind stronger access controls where appropriate.
5. Run `npm run build` and `npx wrangler deploy`.

Do not expose API routes without the authorization check. A custom domain or assigned workers.dev subdomain is configured separately. The current ChatGPT-hosted lead notification automation is not automatically transferred; connect a new automation/email service only after deployment and authorization. No customer records are included in this repository.
