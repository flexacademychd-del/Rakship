# Vercel Deployment Guide for Rakship

This project is built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**. It is fully pre-configured and tested for zero-downtime deployment on [Vercel](https://vercel.com).

---

## 📁 Files Created for Deployment

1. **`vercel.json`**: Specifies the framework preset (`nextjs`), build command, and install command.
2. **`.gitignore`**: Prevents build artifacts (`.next`, `out`), caches, dependencies (`node_modules`), and secrets (`.env*.local`) from being committed.

---

## 🚀 Option 1: Deploy via GitHub (Recommended for CI/CD)

Deploying via Git provides automatic deployments on every `git push` and preview deployments for branches/pull requests.

### Step 1: Initialize Git and Commit
In your terminal, run:
```bash
git init
git add .
git commit -m "Initial commit for Vercel deployment"
```

### Step 2: Push to GitHub / GitLab / Bitbucket
1. Create a new repository on [GitHub](https://github.com/new).
2. Link your local project and push:
```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git branch -M main
git push -u origin main
```

### Step 3: Import into Vercel
1. Log in to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** > **"Project"**.
3. Under **Import Git Repository**, select your GitHub repository.
4. Vercel will automatically detect:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
5. Click **"Deploy"**.

Your website will be live in ~1-2 minutes at `https://<your-project-name>.vercel.app`.

---

## ⚡ Option 2: Direct CLI Deployment (Fastest)

You can deploy directly from your local terminal using the Vercel CLI without pushing to Git:

### Step 1: Log in to Vercel
```bash
npx vercel login
```

### Step 2: Deploy Preview
```bash
npx vercel
```
Follow the interactive prompts:
- *Set up and deploy?* `Y`
- *Which scope?* (Select your Vercel account/team)
- *Link to existing project?* `N`
- *Project name?* `rakship` (or press Enter)
- *In which directory is your code located?* `./`
- *Want to modify settings?* `N`

### Step 3: Deploy to Production
```bash
npx vercel --prod
```

---

## 🌐 Custom Domain Setup

Once deployed:
1. In your project on the Vercel Dashboard, go to **Settings** > **Domains**.
2. Enter your domain (e.g., `rakship.com` or `www.rakship.com`).
3. Add the DNS records shown by Vercel in your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare):
   - **A Record**: `@` -> `76.76.21.21`
   - **CNAME Record**: `www` -> `cname.vercel-dns.com`
4. Vercel automatically issues and renews free SSL certificates (HTTPS).

---

## 🛠️ Verification & Build Commands

- **Local Development**: `npm run dev`
- **Local Production Build Test**: `npm run build`
- **Start Production Server Locally**: `npm run start`
