# SafeGuard — Workplace Safety Management App
## Complete Setup Guide (No coding experience needed)

---

## What You're Building
A mobile + desktop safety management app with:
- Real user accounts with email invitations
- Safety issue tracking with photos
- 10 structured safety forms / checklists
- Admin dashboard to monitor all activity
- Works on iPhone, iPad, and desktop

---

## Step 1 — Create a Supabase Account (Free)

1. Go to **https://supabase.com** and click "Start your project"
2. Sign up with your email
3. Click **"New project"**
4. Name it `safeguard`, choose a region close to you, set a strong database password
5. Wait ~2 minutes for your project to be created
6. Go to **Settings → API** and copy:
   - **Project URL** (looks like `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

## Step 2 — Set Up Your Database

1. In your Supabase project, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Open the file `supabase/migrations/001_initial_schema.sql` from this folder
4. Copy ALL the text and paste it into the SQL editor
5. Click **"Run"** (green button)
6. You should see "Success. No rows returned" — your database is ready!

---

## Step 3 — Set Up Email Invitations in Supabase

1. In Supabase, go to **Authentication → Email Templates**
2. The "Invite user" template is already configured — Supabase sends this automatically
3. Go to **Authentication → URL Configuration**
4. Set **Site URL** to your Vercel URL (you'll get this in Step 6 — come back to this)

---

## Step 4 — Create Your Admin Account

1. In Supabase, go to **Authentication → Users**
2. Click **"Add user" → "Create new user"**
3. Enter your email and a strong password
4. Click **"Create user"**
5. Go to **SQL Editor** and run this query (replace with YOUR email):
```sql
UPDATE public.profiles 
SET role = 'admin', full_name = 'Your Name Here'
WHERE email = 'your-email@example.com';
```

---

## Step 5 — Install Node.js (one-time setup)

1. Go to **https://nodejs.org**
2. Download and install the **LTS version**
3. Open Terminal (Mac) or Command Prompt (Windows)
4. Type `node --version` — you should see a version number

---

## Step 6 — Set Up the App Files

1. Download and unzip this folder somewhere on your computer
2. Open Terminal / Command Prompt
3. Navigate to the safeguard folder:
   ```
   cd path/to/safeguard
   ```
4. Copy the environment file:
   ```
   cp .env.example .env
   ```
5. Open `.env` in any text editor (Notepad, TextEdit) and fill in:
   ```
   REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
   ```
6. Install dependencies:
   ```
   npm install
   ```
7. Test it locally:
   ```
   npm start
   ```
   A browser tab should open at http://localhost:3000

---

## Step 7 — Deploy to Vercel (Free Hosting)

1. Go to **https://vercel.com** and sign up (use "Continue with GitHub" if you have GitHub)
2. Install Vercel CLI:
   ```
   npm install -g vercel
   ```
3. In your terminal, from the safeguard folder, run:
   ```
   vercel
   ```
4. Follow the prompts — accept all defaults
5. When asked about environment variables, add:
   - `REACT_APP_SUPABASE_URL` = your Supabase URL
   - `REACT_APP_SUPABASE_ANON_KEY` = your anon key
6. Vercel will give you a URL like `https://safeguard-abc123.vercel.app`
7. **Copy this URL** and go back to Supabase → Authentication → URL Configuration
8. Set the **Site URL** to your Vercel URL

---

## Step 8 — Go Live!

Your app is now live! Share the Vercel URL with your team.

**To invite users:**
1. Sign in to the app with your admin account
2. Go to **User Management** tab
3. Click **+ Invite User**
4. Enter their name, email, and role
5. Supabase automatically sends them an email with a link to set their password
6. Once they click the link and create a password, they can log in!

---

## Daily Usage

**Foremen (on phone/iPad):**
- Open the app URL in their browser
- Sign in and go to Checklists
- Fill out their daily form and tap Submit

**Admin (on desktop):**
- Sign in and see the Dashboard
- Monitor all submitted forms in real-time
- View and manage Safety Issues
- Add or remove users from User Management

---

## Troubleshooting

**"Invalid API key" error:**
- Double-check your `.env` file has the correct Supabase URL and anon key
- Make sure there are no extra spaces

**Users not receiving invite emails:**
- Check Supabase → Authentication → Email Templates → make sure emails are enabled
- Check spam folder
- In Supabase → Authentication → Settings, confirm email is enabled

**App not loading after deploy:**
- In Vercel dashboard, check Environment Variables are set correctly
- Redeploy after adding environment variables

---

## Support
This app was built with React + Supabase + Vercel.
For help, visit: https://supabase.com/docs or https://vercel.com/docs
