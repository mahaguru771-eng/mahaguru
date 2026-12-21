# Maha Guru

Website and admin panel for the Maha Guru School of Music & Cultural Arts.

## Two modes

- **Test mode** (default): no setup. Everything is saved in your own browser only.
- **Live mode** (Supabase): content, photos, videos and messages are saved online and the admin has a real
  email and password login. Follow `docs/SETUP.md` step by step. The database SQL is in `supabase/schema.sql`.

## Hosting

The site runs on Cloudflare (Workers) using the OpenNext adapter. Setup is in `docs/SETUP.md`, Part 6.
`wrangler.jsonc` and `open-next.config.ts` hold the Cloudflare settings. Cloudflare builds the site on its own
servers when you push to GitHub, so nothing has to be built on your PC. (`npm run preview` and `npm run deploy`
build locally and work on Mac, Linux or WSL; the OpenNext adapter does not officially support plain Windows.)

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Admin panel: http://localhost:3000/admin (test mode password is in `.env.local`; live mode uses the Supabase login).
Run `npm run format` to tidy the code with Prettier.

## Customising the site (admin panel)

- **Design tab** changes the whole site at once: colours (with one-click styles), fonts for headings, body text and labels, text and heading size, button shape, the reveal animation style and speed, and switches for the cursor ring, paper grain, smooth scrolling, intro curtain, hero zoom, section guide and WhatsApp button. Settings are applied as CSS variables, so every page updates live.
- **Layout tab** is a drag and drop builder for the home page. Drag sections to reorder them (or use the arrows), hide or remove them, and add new components: text, image and text, quote banner, photo gallery, video, call to action and empty space. Select any section to override its background, text and heading colours, alignment, fonts, sizes, spacing and animation.
- Inner pages (vision, instruments, books) follow the Design tab. Their wording is edited in the other tabs.
- Fonts come from Google Fonts and need an internet connection to load.

## Extras

- Admin **Backup / Restore** (top of the editor) saves all text and photos to a file. Uploaded videos stay in the browser and are not included.
- Admin **FAQ & Voices** tab edits the questions and student quotes; the quotes section is hidden until one is added.
- A WhatsApp button appears on every page and uses the link set under Shop & Contact.
- `sitemap.xml` and `robots.txt` are generated. Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the real domain before launch.

## Where things live

```
app/
  page.tsx                 Home page (hero, vision, academy, books, contact)
  vision/page.tsx          Vision and philosophy page
  academy/[id]/page.tsx    One page per instrument: demo class video, how classes run, enrollment
  books/page.tsx           All books
  books/[id]/page.tsx      One book: sample PDF reader, formats, Amazon / eBay / Barnes & Noble links
  admin/page.tsx           Admin shell: login, tabs, live preview

components/                Public website pieces (Header, Hero, Academy, Books, Footer ...)
components/admin/          Admin panel: one file per tab, plus shared form fields (fields.tsx)
components/ImageEditor.tsx Drag / crop / rotate editor for photos
components/VideoEditor.tsx Framing, trim, rotate and loop editor for videos

lib/
  types.ts                 Every data shape (Instrument, Book, SiteData ...)
  content.ts               Single import point for types and default content
  data/                    Starting content, one file per topic (instruments, books, philosophy ...)
  site.ts                  useSite(): the hook every component reads content through
  theme.ts                 Font list and the code that applies the Design settings
  anim.tsx                 Reveal animation style (site-wide and per section)
  store.ts                 Browser storage (working copy) and form sending
  supabase/                Supabase connection settings and on-demand client
  remote.ts                Server-side read of the published content
  adminAuth.ts, adminSync.ts, inbox.ts   Admin login, auto-save to the server, messages
  media.ts                 Uploaded videos, stored in the browser's IndexedDB
```

## Content and media

All text, photos and videos are edited in `/admin` and saved in the browser while testing.
Default photos live in `public/images`. A background video can be uploaded in the admin panel
(Admin, Brand & Hero).

To receive form submissions by email, put a Formspree form ID in `.env.local`
(`NEXT_PUBLIC_FORMSPREE_ID`). Without it, submissions appear in the admin "Messages" tab.
