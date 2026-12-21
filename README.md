# Maha Guru

Website and admin panel for the Maha Guru School of Music & Cultural Arts.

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

## Content and media

All text, photos and videos are edited in `/admin` and saved in the browser while testing.
Default photos live in `public/images`. A background video can be uploaded in the admin panel
(Admin, Brand & Hero).
