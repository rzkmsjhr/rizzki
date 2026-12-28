# Deploying rizzki.id to Cloudflare Workers + Keystatic CMS

This guide walks through deploying `rizzki.id` to **Cloudflare Workers (with Static Assets)** and turning on live **Keystatic GitHub CMS** access hidden behind a secret `CMS_PATH` gate.

The site is already configured with:
- `@astrojs/cloudflare` (`prerenderEnvironment: 'node'` so Keystatic reads `src/content/**` at build time)
- `wrangler.jsonc` with `"name": "rizzki"`, `"keep_vars": true` (preserves Dashboard runtime variables across Git deploys), `nodejs_compat`, `ASSETS` pointing to `./dist/client`, and `TRUST_PROXY: "true"` (no `not_found_handling: "404-page"` so browser navigations to `/keystatic`, `/<CMS_PATH>`, and dynamic routes reach the Worker)
- Build-time `vite.define` forwarding for Keystatic's 4 non-secret storage variables so the browser bundle inside `/keystatic` switches to GitHub mode automatically
- Cloudflare native `_headers` written to `dist/client/_headers` (immutable `/_astro/*` caching + hashed strict CSP)
- `CF-Connecting-IP` rate-limit client IP lookup in `src/lib/security/http.ts`

---

## 1. Push the repository to GitHub

Commit your changes and push to your GitHub repo (for example `rzkmsjhr/rizzki`). Keystatic GitHub Mode edits the repository's **default branch** (`main`), and Cloudflare Workers auto-rebuilds whenever Keystatic commits a change.

---

## 2. Create the GitHub App for Keystatic

Keystatic requires a **GitHub App** (not a plain OAuth App) so it can request write access to repository contents and use expiring refresh tokens.

1. Open **GitHub -> Settings -> Developer settings -> GitHub Apps -> New GitHub App**.
2. Fill in:
   - **GitHub App name:** `rizzki-id-cms` (unique on GitHub)
   - **Homepage URL:** `https://rizzki.id`
   - **Redirect URI / Callback URL:** `https://rizzki.id/api/keystatic/github/oauth/callback`
   - **Expire user authorization tokens:** checked
   - **Request user authorization (OAuth) during installation:** checked
   - **Webhook -> Active:** unchecked
   - **Repository permissions:** `Contents: Read and write`, `Metadata: Read-only`, `Pull requests: Read and write`
   - **Where can this GitHub App be installed?:** `Only on this account`
3. Click **Create GitHub App**.
4. Copy the **Client ID** and open **Credentials -> Client secrets -> Generate a new client secret** to copy the **Client Secret** for Step 5.
5. Open **Install App** in the left sidebar and install it on `rzkmsjhr/rizzki`.

> Only GitHub accounts with **write access** to the repository can save edits inside Keystatic.

---

## 3. Generate required secrets

Run these locally in Node (do not commit the outputs):

```bash
# 1. Secret CMS entry path (save this bookmark for yourself)
node -e "console.log('studio-' + require('node:crypto').randomBytes(6).toString('base64url'))"

# 2. Keystatic session signing secret (also reused by the contact math human check)
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Keep both values in your password manager. Do not link `/<CMS_PATH>` anywhere on the site.

---

## 4. Connect Cloudflare Workers to GitHub

1. In the **Cloudflare Dashboard**, go to **Workers & Pages -> Create -> Import a repository** and select `rzkmsjhr/rizzki`.
2. Configure the build settings:
   - **Project / Worker name:** `rizzki` (matches `wrangler.jsonc`)
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Node version:** `22` (matches `.nvmrc` / `package.json`)
3. After the first deploy (or in **Settings -> Domains & Routes**), add custom domain **`rizzki.id`** (and optionally redirect `www.rizzki.id` to `rizzki.id`).

---

## 5. Set Build vs. Runtime environment variables

In Cloudflare Workers settings, variables must be set in **two separate places**:
- **Build variables** (Settings -> Build -> Variables and secrets): read during `npm run build`
- **Runtime variables / secrets** (Settings -> Variables and secrets): read per request by API routes, `/keystatic`, and the `CMS_PATH` gate

| Variable | Build | Runtime | Secret? | Example / Value |
|---|---|---|---|---|
| `SITE_URL` | Yes | Yes | No | `https://rizzki.id` |
| `SITE_ENV` | Yes | Yes | No | `production` |
| `KEYSTATIC_STORAGE_KIND` | Yes | Yes | No | `github` |
| `KEYSTATIC_REPO_OWNER` | Yes | Yes | No | `rzkmsjhr` |
| `KEYSTATIC_REPO_NAME` | Yes | Yes | No | `rizzki` |
| `CMS_PATH` | Yes | Yes | Yes | `studio-<generated>` (must match in both Build and Runtime; no leading `/` needed) |
| `KEYSTATIC_GITHUB_CLIENT_ID` | No | Yes | Yes | From GitHub App |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | No | Yes | Yes | From GitHub App |
| `KEYSTATIC_SECRET` | No | Yes | Yes | 32-byte random string from Step 3 |
| `RESEND_API_KEY` | No | Yes | Yes | From `resend.com/api-keys` |
| `CONTACT_FROM_EMAIL` | No | Yes | No | `rizzki.id <hello@rizzki.id>` (verified in Resend) |
| `CONTACT_TO_EMAIL` | No | Yes | No | `workwith.rizzki@gmail.com` |
| `PUBLIC_TURNSTILE_SITE_KEY` | Yes | No | No | Optional: Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | No | Yes | Yes | Optional: Cloudflare Turnstile secret key |
| `PUBLIC_GA_ID` | Yes | No | No | Optional: `G-XXXXXXXXXX` |
| `PUBLIC_COOKIEYES_ID` | Yes | No | No | Optional: CookieYes site ID |
| `PUBLIC_GSC_VERIFICATION` | Yes | No | No | Optional: Google Search Console token |

Notes:
- `TRUST_PROXY` is already set to `"true"` in `wrangler.jsonc`.
- Never put secrets (`KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) in `wrangler.jsonc` or `vite.define`.
- When `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are omitted, the contact form automatically uses the built-in HMAC math human check (signed with `KEYSTATIC_SECRET`).
- If you add or change `CMS_PATH`, `KEYSTATIC_STORAGE_KIND`, `KEYSTATIC_REPO_*`, `SITE_URL`, `SITE_ENV`, or any `PUBLIC_*` value, trigger a fresh **build + deploy**.

---

## 6. Post-deploy verification checklist

1. **Public site & headers:**
   - Open `https://rizzki.id/` and `https://rizzki.id/id/` (confirm HTTPS, no console/CSP errors).
   - Run `https://rizzki.id` through [securityheaders.com](https://securityheaders.com) (target grade A).
   - Confirm `https://rizzki.id/robots.txt` allows crawling and `https://rizzki.id/sitemap-index.xml` lists EN + ID URLs.
2. **CMS gate & login:**
   - Visit `https://rizzki.id/keystatic` directly in a private window: must return **404**.
   - Visit `https://rizzki.id/<CMS_PATH>`: must redirect `302` to `/keystatic` with an `HttpOnly`, `Secure`, `SameSite=Lax` cookie (`cms_gate`).
   - Sign in with your GitHub account (`rzkmsjhr`), make a small edit (for example in **Feed** or **Site Settings**), and click **Save**. Confirm a commit appears on GitHub and triggers a Cloudflare Worker rebuild.
3. **Contact form:**
   - Visit `https://rizzki.id/contact/`, click **Send a message**, confirm `/api/contact-challenge` (or Turnstile widget) loads, and send a test message to `workwith.rizzki@gmail.com`.

---

## Troubleshooting

- **`/keystatic` shows 404 after visiting `/<CMS_PATH>`:** Confirm `CMS_PATH` is identical in **both** Build and Runtime env, `KEYSTATIC_STORAGE_KIND` is `github` (not `local`), and `wrangler.jsonc` does not set `not_found_handling: "404-page"`.
- **GitHub login redirects to an error:** Double-check that the GitHub App callback URL matches `https://rizzki.id/api/keystatic/github/oauth/callback` exactly, with no trailing slash, and that the app is installed on `rzkmsjhr/rizzki`.
- **Contact form returns 503:** `RESEND_API_KEY` is missing in Cloudflare Runtime secrets.
- **Rotating the CMS URL:** Update `CMS_PATH` in both Build and Runtime env and redeploy; old `cms_gate` cookies are invalidated immediately because the cookie is an HMAC of `CMS_PATH`.
