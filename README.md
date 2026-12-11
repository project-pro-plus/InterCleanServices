# Inter-Clean Services - website and blog admin
(Redeploy_edit)

Website for **Inter-Clean Services (Pvt) Ltd.** (interclean.lk): *Excellence in Every Clean*

Built with Next.js 16 (App Router, TypeScript, React Server Components), Tailwind CSS 4,
MongoDB Atlas (Mongoose), Zod, Nodemailer, bcrypt (bcryptjs) and jose.

**Contents**

1. [What is included](#1-what-is-included)
2. [Folder structure](#2-folder-structure)
3. [Run it on your computer](#3-run-it-on-your-computer)
4. [Set up MongoDB Atlas](#4-set-up-mongodb-atlas)
5. [Create the Google app password (for e-mail)](#5-create-the-google-app-password-for-e-mail)
6. [Environment variables](#6-environment-variables)
7. [The blog admin](#7-the-blog-admin)
8. [Deploy to Netlify](#8-deploy-to-netlify)
9. [Connect the interclean.lk domain](#9-connect-the-intercleanlk-domain)
10. [Replace images and text](#10-replace-images-and-text)
11. [Security overview](#11-security-overview)
12. [SAMPLE - VERIFY list (invented facts)](#12-sample---verify-list-invented-facts)
13. [Placeholders still to fill](#13-placeholders-still-to-fill)
14. [Useful commands](#14-useful-commands)

---

## 1. What is included

**Public pages**: Home, Services overview, 3 service category pages (carpet, sofa, curtain and blind), About Us, Before/After Gallery,
Blog (list with pages, single post), Contact Us, Privacy Policy, Terms of Service and a 404 page.

- Sticky header with a Services dropdown, mobile menu and tap-to-call button
- Floating WhatsApp button on every public page (adds the service name on service pages)
- Quote form that sends two e-mails (to sales@interclean.lk and an auto-reply to the customer)
- Before/after slider that works with mouse, touch and keyboard
- SEO: unique titles and descriptions, Open Graph tags, LocalBusiness, Service, FAQ and BlogPosting
  structured data, `sitemap.xml` and `robots.txt`

**Private blog admin** (one user, at a secret URL): sign in, lock-out after failed attempts,
"forgot password" by e-mail, change password, and create/edit/delete/preview blog posts.

---

## 2. Folder structure

```
app/                         Pages and routes (Next.js App Router)
  (site)/                    All public pages (share the header, footer, WhatsApp button)
    page.tsx                 Home
    services/                Services overview + [category] pages
    about/  gallery/  contact/  privacy-policy/  terms-of-service/
    blog/                    Blog list, blog/page/[page], blog/[slug]
    contact/actions.ts       Contact form Server Action (validation, rate limit, e-mails)
  icsadm/                    Blog admin (internal folder - only reachable through ADMIN_PATH)
    actions.ts               Login, logout, forgot/change password, save/delete post
  layout.tsx  globals.css    Root layout, fonts, design tokens
  not-found.tsx  sitemap.ts  robots.ts  icon.png  apple-icon.png
components/                  UI components (layout, services, gallery, blog, contact, admin)
content/                     Editable site data (company details, services, gallery, about, blog)
lib/                         Server-only code (database, auth, e-mail, rate limits, sanitising)
models/                      Mongoose models: Post, AdminAccount, LoginAttempt, RateLimit
shared/                      Code used by both browser and server (validation, dates, helpers)
public/                      Images (WebP), logo files, certificate placeholders
scripts/                     Seed, password reset, index sync, image helpers
proxy.ts                     HTTPS redirect, admin URL mapping, session refresh
next.config.ts               Security headers, image settings
.env.example                 List of environment variables (placeholders only)
IMAGE-LICENCES.md            Licence list for every image
```

### Database models and indexes

| Model | Purpose | Indexes |
| --- | --- | --- |
| `Post` | Blog posts | `slug` (unique), `status + publishedAt`, `category + status + publishedAt`, `updatedAt` |
| `AdminAccount` | Changed password hash, session version, temporary password hash | `key` (unique) |
| `LoginAttempt` | Failed logins and lock-outs | `key` (unique), `expiresAt` (TTL - auto delete) |
| `RateLimit` | Contact form and forgot-password limits | `key` (unique), `expiresAt` (TTL - auto delete) |

---

## 3. Run it on your computer

You need **Node.js 20.9 or newer** (Node 22 LTS recommended).

```bash
npm install
cp .env.example .env.local        # Windows PowerShell: Copy-Item .env.example .env.local
```

Open `.env.local` and fill in every value (see [section 6](#6-environment-variables)). Then:

```bash
npm run db:indexes                # create database indexes (once)
npm run seed                      # add 3 sample blog posts (optional)
npm run dev                       # open http://localhost:3000
```

To test the real production build locally:

```bash
npm run build
npm start
```

---

## 4. Set up MongoDB Atlas

1. Go to <https://www.mongodb.com/cloud/atlas> and create a free account.
2. Create a **cluster** (the free M0 tier is enough to start). Choose a region close to Sri Lanka,
   for example Mumbai or Singapore.
3. **Database Access** > *Add New Database User*: choose "Password", create a user name and a
   strong password. Role: *Read and write to any database*.
4. **Network Access** > *Add IP Address*:
   - For Netlify, choose *Allow access from anywhere* (`0.0.0.0/0`), because Netlify does not
     use fixed IP addresses. The database password still protects it.
   - For your own server, add only that server's IP address.
   - To run the site on your own computer, also click *Add Current IP Address*. If your home
     internet IP changes, you must add the new one, otherwise the blog cannot load locally.
5. **Database** > *Connect* > *Drivers*. Copy the connection string. It looks like
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`.
6. Add a database name after `.net/`, for example `.../ics?retryWrites=true&w=majority`.
7. Put the full string in `MONGODB_URI`. If your password has special characters
   (`@ : / ? #`), URL-encode them (e.g. `@` becomes `%40`).
8. Run `npm run db:indexes` once.

---

## 5. Create the Google app password (for e-mail)

The site sends e-mail through Gmail / Google Workspace using an **app password**
(not your normal password).

1. Sign in to the Google account that will **send** the e-mails (this is `SMTP_USER`).
2. Turn on **2-Step Verification**: <https://myaccount.google.com/security>.
3. Open <https://myaccount.google.com/apppasswords>.
   (Google Workspace: an administrator may need to allow app passwords first.)
4. Type a name such as "interclean.lk website" and click **Create**.
5. Copy the 16-character password (remove the spaces) into `SMTP_APP_PASSWORD`.
6. Keep `SMTP_HOST=smtp.gmail.com` and `SMTP_PORT=587` (STARTTLS).

Notes:
- `MAIL_TO` (sales@interclean.lk) receives every enquiry. The customer's address is set as *Reply-To*,
  so you can simply press **Reply**.
- Gmail sends from `SMTP_USER`. If you want e-mails to appear *from* sales@interclean.lk, use that
  mailbox as `SMTP_USER` (Google Workspace), or add it as a verified "Send mail as" alias.
- Free Gmail accounts can send about 500 e-mails a day; each enquiry sends 2.
- Improve delivery by adding SPF/DKIM/DMARC records for interclean.lk in your DNS
  (Google Workspace admin > Apps > Gmail > Authenticate email).

---

## 6. Environment variables

All secrets live in `.env.local` (local, never committed - it is in `.gitignore`) and in your
host's environment settings. A file named `.env` also works and is also git-ignored; if both
exist, values in `.env.local` win. `.env.example` contains placeholders only.

| Variable | Example / rule | Used for |
| --- | --- | --- |
| `MONGODB_URI` | `mongodb+srv://...` | Database |
| `SESSION_SECRET` | 32+ random characters | Signs the admin session cookie |
| `ADMIN_USERNAME` | your choice | Admin login name |
| `ADMIN_PASSWORD` | 12+ characters | First admin password (replaced after you change it) |
| `ADMIN_RECOVERY_EMAIL` | an address you control | "Forgot password" e-mails go here only |
| `ADMIN_PATH` | 12+ chars, `a-z 0-9 -` | Secret admin URL: `https://interclean.lk/<ADMIN_PATH>` |
| `SMTP_HOST` | `smtp.gmail.com` | E-mail server |
| `SMTP_PORT` | `587` | STARTTLS |
| `SMTP_USER` | sending Google address | E-mail login and "From" address |
| `SMTP_APP_PASSWORD` | 16 characters | Google app password |
| `MAIL_TO` | `sales@interclean.lk` | Where enquiries are delivered |
| `SITE_URL` | `https://interclean.lk` | Canonical links, sitemap, Open Graph |
| `R2_ACCOUNT_ID` | 32-character Cloudflare account ID | Blog image upload |
| `R2_ACCESS_KEY_ID` | from the R2 API token | Blog image upload |
| `R2_SECRET_ACCESS_KEY` | from the R2 API token | Blog image upload |
| `R2_BUCKET` | `interclean-blog` | Bucket name (keep it private) |

Generate a strong `SESSION_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Rules followed in the code:
- No secret uses the `NEXT_PUBLIC_` prefix, so none can reach the browser.
- Every module that reads a secret imports `server-only` (`lib/env.ts` and everything in `lib/`).
- Error messages name a missing variable but never print its value.

> `ADMIN_PATH` was added to keep the admin address out of the source code. The brief listed it
> as `[PRIVATE-ADMIN-PATH]`.

---

## 7. The blog admin

### Signing in
Open `https://interclean.lk/<ADMIN_PATH>` (your secret value). There is no link to it anywhere on the
public site, it is not in `robots.txt` or the sitemap, and every admin page sends `noindex`.

- Username and first password come from `ADMIN_USERNAME` / `ADMIN_PASSWORD`.
- Wrong details always show the same message: **"Invalid login"**.
- **Lock-out:** 5 failed attempts from one IP address lock sign-in for 15 minutes. As a safety net
  against attacks from many addresses, 25 failed attempts in total also lock the account for
  15 minutes. Use `npm run admin:reset-password` to clear lock-outs early.
- Sessions use a signed, HttpOnly, Secure, SameSite=Strict cookie and end after **30 minutes
  without activity** (12 hours at most). **Log out** is in the top menu.

### Forgot password
Click **Forgot password?** on the sign-in page. There is no e-mail box: the server sends the
username and a random **temporary password** to `ADMIN_RECOVERY_EMAIL`.
- It expires after **15 minutes** and works **once**.
- After using it you must choose a new password before anything else.
- Your current password keeps working until you change it.
- At most **3 requests per hour**; the page always shows the same neutral message.

### Change password
Top menu > **Change password**. The new password (12+ characters, letters and numbers) is stored
as a bcrypt hash in MongoDB and **replaces** `ADMIN_PASSWORD`. All signed-in sessions end.

### Reset to the environment password
If you are locked out or forget everything:

```bash
npm run admin:reset-password
```

This removes the stored hash (so `ADMIN_PASSWORD` works again), cancels any temporary password,
signs out all sessions and clears lock-outs. To change the username or the initial password,
edit `ADMIN_USERNAME` / `ADMIN_PASSWORD` in your environment (and run the reset if a password was
already changed in the admin).

### Writing posts
- **Posts** lists all posts with a title search. **New post** opens the editor.
- Fields: title, slug (web address, filled from the title), excerpt, rich-text content, category,
  status (*Draft* = hidden, *Published* = visible), publish date (Sri Lanka time; a future date
  schedules the post), SEO title, SEO description and featured image.
- **Preview** shows the saved version exactly as visitors will see it, even for drafts.
- **Delete** asks for confirmation and cannot be undone.
- Saving or deleting immediately refreshes the blog list, the post page, the home page and the
  sitemap.
- Content is cleaned on the server (only safe tags such as headings, lists, links and quotes are kept).

### Featured images
**Upload** in the post editor accepts JPG, PNG, WebP or AVIF up to 4 MB. The server converts it to a
1200 x 675 WebP and stores it in Cloudflare R2. Replacing an image or deleting a post does not delete
the file from R2.

The picker also shows every image in `public/images/blog` (listed at build time by
`scripts/generate-blog-image-list.mjs`).

**Set up R2 (once):**
1. Cloudflare dashboard > **R2** > *Create bucket* (e.g. `interclean-blog`).
2. Leave public access **off**. The site reads images from the bucket itself and serves them at
   `/media/blog/...`, so no public URL, custom domain or CORS rule is needed.
3. R2 > **Manage API tokens** > *Create API token* with **Object Read & Write** for that bucket only.
   Copy the access key ID and secret.
4. Add the four `R2_` variables (section 6) to `.env` and to Netlify, then restart or redeploy.

---

## 8. Deploy to Netlify

1. Push this repository to GitHub (private repository recommended).
2. In Netlify: **Add new site > Import an existing project**, pick the repository. The build
   settings come from `netlify.toml` (`npm run build`, publish `.next`, Node 22) and Netlify
   adds its Next.js runtime automatically - no adapter or extra config is needed.
3. **Site configuration > Environment variables**: add every variable from section 6 with the
   *Production* context (and *Deploy Previews* if you use them - use a different `ADMIN_PATH`
   and ideally a separate database there). Scope them to *Builds* and *Functions*.
4. Deploy. After the first deployment run, once, from your computer with the production
   `MONGODB_URI` in `.env.local`: `npm run db:indexes` (and `npm run seed` if you want the
   sample posts).

The site runs on the Node.js runtime everywhere (database, bcrypt and e-mail need it) and never
writes files to disk at runtime, so it also works on any Node.js host:

```bash
npm ci
npm run build
npm start            # PORT=3000 by default; put it behind Nginx/Caddy with HTTPS
```

On your own server make sure the reverse proxy sets `X-Forwarded-For` and
`X-Forwarded-Proto` (used for rate limiting and the HTTPS redirect).

---

## 9. Connect the interclean.lk domain

1. Netlify > Site > **Domain management > Add a domain** > add `interclean.lk` (Netlify adds
   `www.interclean.lk` too). Set `interclean.lk` as the primary domain (www redirects to it).
2. At your `.lk` domain registrar / DNS provider, add the records Netlify shows, usually:
   - `A` record for `interclean.lk` (`@`) pointing to Netlify's load balancer IP
   - `CNAME` record for `www` pointing to `<your-site-name>.netlify.app`
3. Wait for DNS to update (minutes to a few hours). Netlify issues the HTTPS certificate
   (Let's Encrypt) automatically.
4. Make sure `SITE_URL=https://interclean.lk` and redeploy.
5. **Do not remove your existing MX records** - they deliver e-mail for sales@interclean.lk.
6. Submit `https://interclean.lk/sitemap.xml` in Google Search Console and create a Google Business
   Profile with the same name, phone and address.

---

## 10. Replace images and text

| What | Where |
| --- | --- |
| Phone, e-mail, address, social links, opening hours | `content/site.ts` |
| Services (names, descriptions, included items, process, FAQ) | `content/services.ts` |
| Home hero text, "why choose us", industries | `content/home.ts` |
| About page (story, mission, values, numbers, equipment, certificates) | `content/about.ts` |
| Gallery image pairs | `content/gallery.ts` + `public/images/gallery/` |
| Blog categories | `content/blog.ts` |
| Privacy Policy / Terms text | `app/(site)/privacy-policy/page.tsx`, `app/(site)/terms-of-service/page.tsx` |
| Colours and fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |
| Logo | `public/brand/*.png`, `app/icon.png` (favicon), `app/apple-icon.png`, `components/layout/Logo.tsx` |

**Images.** The current images are original placeholder illustrations (see `IMAGE-LICENCES.md`).
Replace them with real photos using the **same file names** - no code changes needed. Use WebP
(convert with <https://squoosh.app>), about 1200-1920 px wide and under 300 KB. Record the
source and licence of every new image in `IMAGE-LICENCES.md`.
For the gallery, both images in a pair should have the same size and framing (e.g. 1200 x 900).

**Cloudflare R2.** Only blog images uploaded from the admin are stored in R2 (see
[section 7](#7-the-blog-admin)). All other images stay in `public/`.

To regenerate the placeholder art: `npm run images:placeholders`. It never overwrites an image that
already exists (so your real photos are safe); add `-- --force` to rebuild every placeholder.

---

## 11. Security overview

- **Secrets** only on the server (`lib/env.ts`, `server-only`); never in HTML, JavaScript
  bundles, API responses, URLs or logs. Production browser source maps are disabled.
- **Admin**: private URL from `ADMIN_PATH`; internal `/icsadm` route returns 404; session checked
  in `proxy.ts` **and** again inside every admin page and Server Action (`requireAdmin()`);
  constant-time comparisons; bcrypt hashes; login attempts, temporary passwords and rate limits
  stored in MongoDB.
- **Forms**: one Zod schema validates in the browser and on the server; same-origin check;
  honeypot field; MongoDB-based rate limit (5 per 15 minutes and 20 per day per IP, 200 per day in
  total); user input is HTML-escaped in e-mails; line breaks are rejected in single-line fields to
  block e-mail header injection. If the rate-limit database is briefly unreachable the form still
  works (the failure is logged) so customers are never blocked by an outage.
- **Database**: Mongoose `sanitizeFilter` + `strictQuery` block operator injection; only operators
  written in our own code are marked as trusted (`op()` in `lib/db.ts`).
- **Rich text** is sanitised on the server with an allow-list (`lib/sanitize.ts`).
- **Headers** (`next.config.ts`): Content-Security-Policy, HSTS, X-Frame-Options DENY,
  X-Content-Type-Options, Referrer-Policy, Permissions-Policy, COOP. `proxy.ts` forces HTTPS.
- **Errors**: visitors see friendly pages only; technical details go to the server log.

---

## 12. SAMPLE - VERIFY list (invented facts)

These were written as realistic sample content for a mid-sized company. Each is marked with a
`SAMPLE - VERIFY` comment in the code. **Confirm or correct every item before launch.**

| # | Claim | File |
| --- | --- | --- |
| 1 | ~~Company history~~ confirmed by client: over 4 decades in operation, sole proprietorship registered 2006, becoming a limited liability company under new ownership | `content/about.ts` (`story`) |
| 2 | Investment claims: modern equipment, structured training, written checklists | `content/about.ts` (`story`) |
| 3 | ~~"40+ years in operation"~~ confirmed by client | `content/about.ts` (`stats`) |
| 4 | "60+ trained cleaning staff" | `content/about.ts` (`stats`) |
| 5 | "500+ corporate sites served" | `content/about.ts` (`stats`) |
| 6 | "25 districts covered island-wide" | `content/about.ts` (`stats`) |
| 7 | Types of work the team has done (experience list) | `content/about.ts` (`experience`) |
| 8 | Equipment owned (extraction machines, low-moisture carpet machines, HEPA vacuums, steam cleaners, air movers, spotting kits) | `content/about.ts` (`equipment`) |
| 9 | Certificates (3 labelled placeholders) | `content/about.ts` (`certifications`) |
| 10 | Opening hours: Mon-Fri 8:00 AM - 5:00 PM, Sat 8:00 AM - 12:00 PM, Sunday by appointment | `content/site.ts` |
| 11 | Drying times and cleaning frequencies in FAQs (e.g. "4 to 8 hours drying", "deep clean every 6 to 12 months") and the home page carpet section | `content/services.ts`, `content/home.ts` (`carpetFocus`) |
| 11a | ~~Service scope~~ confirmed by client: corporate clients only, non-janitorial; carpet floors (main focus), sofas, curtains and blinds; no homes, hard-floor/tile, mattress or car-seat cleaning | `content/services.ts` |
| 12 | Home page claims "Trained, vetted teams" and "Supervisors inspect our work" | `content/home.ts` |

No testimonials or client names were invented.

The Privacy Policy and Terms of Service have been reviewed and approved by Inter-Clean Services.
If the policies change, edit `app/(site)/privacy-policy/page.tsx` or
`app/(site)/terms-of-service/page.tsx` and update the "Last updated" date at the top of the page.

---

## 13. Placeholders still to fill

| Placeholder | Where | What happens until it is filled |
| --- | --- | --- |
| `[FACEBOOK URL]`, `[INSTAGRAM URL]`, `[TIKTOK URL]` | `content/site.ts` | No social profiles yet - icons and the "Follow us" heading are hidden until a real URL is added |
| Team photo | `public/images/about/team-placeholder.webp` | Labelled "placeholder" illustration |
| Certificate logos | `public/images/certificates/` + `content/about.ts` | Labelled placeholder logos |
| All other photos | `public/images/**` | Original placeholder illustrations |
| Real before/after photos | `public/images/gallery/` | Illustrated pairs |
| Real secrets | `.env.local` / Netlify | Site runs; contact form and admin need them |

---

## 14. Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server (http://localhost:3000) |
| `npm run build` / `npm start` | Production build / start |
| `npm run lint` / `npm run typecheck` | Code checks |
| `npm run seed` | Adds/updates the 3 sample blog posts |
| `npm run db:indexes` | Creates or updates MongoDB indexes |
| `npm run admin:reset-password` | Resets admin login to `ADMIN_PASSWORD`, signs everyone out |
| `npm run images:list` | Rebuilds the featured-image list (runs automatically on dev/build) |
| `npm run images:placeholders` | Creates missing placeholder illustrations (keeps existing images) |

The `seed`, `db:indexes` and `admin:reset-password` scripts read `.env.local` and `.env`
(`.env.local` wins). On a server without those files, set the variables in the environment and run, for example,
`npx tsx scripts/reset-admin-password.ts`.
