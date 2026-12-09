# Love Flower — Cloudflare Pages

A redesigned public romantic page with a private password-protected editor at `/admin/`. Public visitors can only read the content. The editor writes to Cloudflare KV through server-side Pages Functions.

## Cloudflare setup (required before editor works)

1. In Cloudflare, open **Workers & Pages → KV** and create a namespace named `LOVE_FLOWER_CONTENT`.
2. Open your Pages project → **Settings → Functions → KV namespace bindings**. Add binding name `CONTENT` and select that namespace.
3. Under **Settings → Variables and Secrets**, add encrypted secrets:
   - `ADMIN_PASSWORD`: choose a long, unique password (not your GitHub or Cloudflare password).
   - `SESSION_SECRET`: generate a random secret with `openssl rand -hex 32`; store it only in Cloudflare.
4. Set the Pages build output directory to the repository root (there is no build command), then deploy.
5. Open `https://YOUR-PAGES-DOMAIN/admin/`, log in, edit content and save.

## GitHub / deployment

This repository contains the site source. Connect this GitHub repository to your Cloudflare Pages project, or select it in the existing project's Git integration. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (root).

## Security

- Never commit passwords, session secrets, or API tokens.
- Login creates a 12-hour signed HttpOnly, Secure, SameSite=Strict cookie.
- The save endpoint checks the signed cookie on the server.
- Add Cloudflare rate limiting to `/api/login` for stronger brute-force protection.
- Photo editor accepts public HTTPS image URLs; direct file uploads can be added later using Cloudflare Images or R2.
