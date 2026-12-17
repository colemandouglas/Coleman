# Ops Dashboard

An internal operations dashboard, currently a prototype. Built with
**Next.js** (website and API), **Supabase** (database and login) and
**Vercel** (hosting). The code lives here on GitHub, and every change arrives
as a pull request.

What's here today:

- **`/login`**: sign in or create an account with email and password.
- **`/dashboard`**: a page only signed-in people can see. It shows your email
  and has a Sign out button.
- **`/api/hello`**: an example API route. It replies `401 Not signed in` to
  strangers and a small greeting to signed-in users.

For how the code is organised and the rules every change follows, see
[`CLAUDE.md`](./CLAUDE.md).

## Setup

You only do this once. No coding or installing is needed: everything happens
in your web browser. Keep a notepad open to paste two values into.

### 1. Create a Supabase project (database and login)

1. Go to <https://supabase.com> and sign up (signing in with GitHub is easiest).
2. Click **New project**. Pick a name (for example `ops-dashboard`), make up a
   strong database password and save it in your password manager, and choose
   the region closest to you. Click **Create new project** and wait a minute
   or two.
3. In the project, open **Project Settings** (gear icon), then **API**
   (sometimes shown as **Data API** or **API Keys**).
4. Copy these two values into your notepad:
   - **Project URL**, which looks like `https://abcdefgh.supabase.co`
   - **anon public** key, a long string starting with `eyJ...` (or
     `sb_publishable_...` on newer projects)

   ⚠️ Do **not** copy the `service_role` (or `secret`) key anywhere. It bypasses
   all security.

### 2. Connect this repository to Vercel (hosting)

1. Go to <https://vercel.com> and sign up **with GitHub**.
2. Click **Add New…**, then **Project**, find this repository
   (`Coleman`) in the list and click **Import**. If it isn't listed, click
   **Adjust GitHub App Permissions** and give Vercel access to it.
3. Leave the build settings as they are (Vercel detects Next.js).
4. Before clicking **Deploy**, open **Environment Variables** and go on to
   step 3 below. (You can also add them later under **Settings**, then
   **Environment Variables**.)

### 3. Paste the two values into Vercel

Add two variables. For each, make sure **Production** and **Preview** are
both ticked:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | the Project URL from step 1 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon public key from step 1 |

Click **Deploy**. If you added the variables after a deployment, go to
**Deployments**, open the menu (**⋯**) on the latest one and click
**Redeploy** so the new values are picked up.

### 4. Tell Supabase where the site lives

1. In Vercel, copy your site's address (for example
   `https://coleman.vercel.app`).
2. In Supabase, go to **Authentication**, then **URL Configuration**.
3. Set **Site URL** to that address.
4. Under **Redirect URLs**, add `https://YOUR-SITE.vercel.app/**` and
   `https://*-YOUR-VERCEL-TEAM.vercel.app/**` (the second one lets preview
   deployments of pull requests use login too). Save.

### 5. Try it

Open your site, click **Sign in**, enter your email and a password, and click
**Create account**. Supabase emails you a confirmation link. Click it, and you
land on the dashboard showing your email.

## For developers

```bash
npm install
cp .env.example .env.local   # fill in the two values
npm run dev
```

`npm run build` and `npm run lint` must pass before merging.
