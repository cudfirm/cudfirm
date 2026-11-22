# CUDFIRM — Cloudflare Pages migration report

Project: cudfirm → https://cudfirm.pages.dev (existing Pages project, GitHub-connected)

## Pages settings (existing project)
- Framework preset: None
- Build command: (leave empty)
- Build output directory: `/` (repo root; matches `pages_build_output_dir: "."` in wrangler.jsonc)
- Environment variables / secrets: none required by this site

## Changed
- `netlify/edge-functions/blog-meta.js` → `functions/blog.html.js` (+ `functions/blog.js` alias for `/blog`). Same logic: rewrites title/description/OG/Twitter tags for `blog.html?post=<slug>` using the public Supabase anon key; any failure returns the normal page.
- `wrangler.jsonc`: Workers `assets` format → Pages format (`pages_build_output_dir`). Removed `nodejs_compat` / `observability` (not used by the code).
- `cudfirm.netlify.app` → `cudfirm.pages.dev` in canonical/OG tags, sitemap.xml, robots.txt, js/blog.js, js/script.js, css/script.js, dashboard SEO placeholder.
- `sw.js`: bypass list `netlify/`, `.netlify/` → `functions/`.
- `_headers`: comment only (rules unchanged).
- `tests/v2-public-pages-verification.js`: now checks `functions/blog.html.js`.

## Preserved
All pages, design, CMS, dashboard, client portal, PWA, Supabase config and the 15 Supabase Edge Functions (they run on Supabase, not Netlify).

## Removed
`netlify/` folder only.

## Not changed (deliberately)
- `js/terms.js` still says "cudfirm.netlify.app" in the legal text (you have uncommitted edits there; update the wording when you're ready).
- `https://lobahvisuals.vercel.app` link in the portfolio (a client's live site).
- `docs/client-delivery/05_NETLIFY_DEPLOYMENT_GUIDE.md` (historical client-delivery doc).
- `.github/workflows/deploy-functions.yml` remains deleted in your working copy, as received.

## Supabase dashboard (Authentication → URL Configuration)
- Site URL / Redirect URLs: add `https://cudfirm.pages.dev` and `https://cudfirm.pages.dev/account/` (password-reset links use the current origin).
- Edge Function secrets `MEMBER_SITE_URL` and `MEMBER_ALLOWED_ORIGINS` must include `https://cudfirm.pages.dev`, otherwise member functions can reject browser requests (CORS).
