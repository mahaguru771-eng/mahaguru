# Connecting the website to Supabase (step by step)

After this, everything the owner edits in the admin panel (text, photos, videos, colours, layout) is saved
online and every visitor sees it. Form messages arrive in the admin panel too.

You do **not** need to install PostgreSQL. Supabase hosts the database for you.
Allow about 30 minutes. Menu names in Supabase change from time to time, so a label may look slightly
different from what is written here; the idea stays the same.

---

## Part 1: Create the Supabase project

1. Go to **https://supabase.com** and click **Start your project**. Sign up (GitHub or email).
2. Click **New project**.
   - **Name:** Maha Guru
   - **Database password:** click **Generate a password** and save it somewhere safe (you will rarely need it).
   - **Region:** the one closest to Irving, Texas (for example _East US_).
   - **Plan:** Free.
3. Click **Create new project** and wait about two minutes until it finishes setting up.

## Part 2: Create the database (paste the SQL)

1. Open the file `supabase/schema.sql` from this project in any text editor (Notepad is fine).
2. Go to the very **last lines** and find `OWNER_EMAIL_HERE`.
   Replace it with the **owner's email address**, keeping the quotes. Example:
   `values ('owner@mahaguru.com')`
   This email is the only one allowed to edit the website. Remember it: you use it again in Part 3.
3. Select **all** of the file (Ctrl+A), copy it (Ctrl+C).
4. In Supabase click **SQL Editor** (left menu) > **New query**, paste (Ctrl+V), and click **Run**.
5. You should see **Success. No rows returned.** It is safe to run again if you are unsure.

## Part 3: Create the admin login (the credentials)

This is the email and password the owner types at `/admin`.

1. In Supabase click **Authentication** (left menu) > **Users**.
2. Click **Add user** > **Create new user**.
3. Fill in:
   - **Email:** exactly the same email you put in the SQL file in Part 2.
   - **Password:** choose a strong one (12+ characters). Write it down for the owner.
4. Tick **Auto Confirm User**, then click **Create user**.

**Lock the door so strangers cannot create accounts:**
Authentication > **Sign In / Providers** (or **Settings**) > turn **off** _Allow new users to sign up_. Save.
Even if this stays on, only the email from Part 2 can edit anything, but turning it off is safer.

To change the password later: Authentication > Users > the user's **...** menu > **Send password recovery**,
or delete the user and create a new one.

**Adding a second person later:** create their login the same way, then in the SQL Editor run
`insert into public.admins (email) values ('their@email.com');`

## Part 4: Connect the website

1. In Supabase click the **gear icon (Project Settings)** > **API** (may be called _API Keys_).
2. Copy two values:
   - **Project URL** (looks like `https://abcdefgh.supabase.co`)
   - The **anon public** key (a long text starting with `eyJ...`).
     On newer projects this may be called the **publishable key** (starts with `sb_publishable_`). Use that.
   - **Never use the `service_role` / secret key.** It must not go in the website.
3. In this project folder open the file **`.env.local`** and paste them in:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your long key...
   ```

4. Stop the site if it is running (Ctrl+C) and start it again:

   ```
   npm install
   npm run dev
   ```

   (On Windows, if port 3000 is blocked, use `npm run dev -- -p 4000`.)

## Part 5: Check that it works

1. Open **http://localhost:3000/admin** (or your port). You now see **Email** and **Password** fields.
2. Sign in with the owner's email and password from Part 3.
   The first time, the website's starting content is saved to Supabase automatically.
3. Change something (for example the school name under _Brand & Hero_). The line under "Site editor"
   says **Saving…** and then **All changes saved to your website**.
4. Open the site in a private/incognito window. You should see the change.
5. Upload a photo. In Supabase open **Storage** > **site-media** > **images**: the file is there.

If something fails, see _Troubleshooting_ at the bottom.

## Part 6: Put the website online with Cloudflare

Cloudflare builds and hosts the site for you. You upload the project to GitHub once, connect it to Cloudflare,
and from then on every update you upload goes live by itself. (Edits made in the admin panel do **not** need any
of this: they are saved in Supabase and appear straight away.)

**6a. Put the project on GitHub (one time)**

1. Create a free account at **github.com**, click **New repository**, name it `mahaguru`, choose **Private**,
   and create it **empty** (do not add a README).
2. In PowerShell, inside the project folder, run these one at a time (replace `YOURNAME` with your GitHub name):

   ```
   git init
   git add .
   git commit -m "Maha Guru website"
   git branch -M main
   git remote add origin https://github.com/YOURNAME/mahaguru.git
   git push -u origin main
   ```

   The project already contains a `.gitignore`, so your `.env.local` file is not uploaded.

**6b. Connect it to Cloudflare**

1. Log in at **dash.cloudflare.com** and open **Workers & Pages** > **Create application**.
2. Choose **Import a repository** (Connect to Git). Allow Cloudflare to read your GitHub, and pick `mahaguru`.
3. Set the project name to exactly **`mahaguru`** (it must match the `name` in `wrangler.jsonc`).
4. Fill in the build settings:
   - **Build command:** `npx opennextjs-cloudflare build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** leave empty
5. Open **Variables** (Build variables / environment variables) and add:

   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   - `NEXT_PUBLIC_SITE_URL` = the final address, for example `https://themahaguru.com`
   - `NODE_VERSION` = `22`
   - (optional) `NEXT_PUBLIC_FORMSPREE_ID`

   These must be **build** variables, because the website reads them while it is being built.

6. Click **Save and Deploy**. The first build takes a few minutes. When it succeeds you get an address like
   `mahaguru.YOURNAME.workers.dev`. Open it, and open `/admin` on it to check the login.

**6c. Use your own domain**

1. Open the new Worker in Cloudflare > **Settings** > **Domains & Routes** > **Add** > **Custom domain**.
2. Type your domain (for example `themahaguru.com`), then repeat for `www.themahaguru.com`.
   Because the domain is already on Cloudflare, it sets up the DNS records and the HTTPS certificate for you.
   If it complains that a record already exists, delete the old record for that name in the domain's **DNS** page
   and add the custom domain again.

**Updating the site later**

- Changes you make in the admin panel are live at once. Nothing to do.
- Code changes: run `git add .`, `git commit -m "update"`, `git push`. Cloudflare rebuilds and publishes.
- Changed a variable in Cloudflare? Open the project's **Deployments** (Builds) and **Retry build**, because
  the variables are baked in during the build.

---

## How it behaves

- Edits save about a second after you stop typing. The status line shows what is happening.
- Visitors always get the latest saved content, with no waiting.
- **Backup** (top of the editor) downloads everything as a file. **Restore** loads one back. Keep a backup
  before big changes.
- **Photos** are uploaded to Supabase Storage. **Videos** too, but the free plan allows **50 MB per file**.
  For a bigger video, compress it, or paste a link to a video file hosted elsewhere.
- **Free plan note:** Supabase pauses free projects that get no activity for about a week. If that happens
  the site falls back to its default content until you press **Restore** on the project page in Supabase.
  Regular visits keep it awake. A paid plan removes this.
- Form messages (enrollment, contact, new course, notify me) appear in the admin **Messages** tab. If you
  also set `NEXT_PUBLIC_FORMSPREE_ID`, they are emailed to the owner too.

## Troubleshooting

| What you see                                                           | What to do                                                                                                                                              |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Admin still asks for only a password                                   | The two Supabase lines in `.env.local` are empty or the site was not restarted.                                                                         |
| "Wrong email or password"                                              | Check the user in Authentication > Users. Make sure **Auto Confirm User** was ticked, or delete and recreate the user.                                  |
| "Not an admin account"                                                 | The email you signed in with is not in the SQL file's last section. In the SQL Editor run `insert into public.admins (email) values ('the@email.com');` |
| "Could not save: ..."                                                  | Read the message. Usually wrong keys in `.env.local`, or the SQL from Part 2 was not run.                                                               |
| Photo or video will not upload                                         | The video is over 50 MB, or the account is not an admin.                                                                                                |
| Live site shows default content, or the admin asks only for a password | The Supabase variables are missing or were added after the build. Add them as **build** variables in Cloudflare, then retry the build.                  |
| Cloudflare build fails                                                 | Open the failed build and read the last red lines. Check that the build command is exactly `npx opennextjs-cloudflare build` and `NODE_VERSION` is 22.  |
| Everything vanished after a week                                       | The free project was paused. Restore it in Supabase (see the free plan note).                                                                           |
