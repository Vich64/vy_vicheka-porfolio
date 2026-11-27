# Vy Vicheka — Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript — no build step.

## Run locally

```powershell
python -m http.server 5510
```

Then open http://localhost:5510.

## Deploy to Vercel (free Hobby plan)

**Option A — from GitHub (auto-deploys on every push)**
1. Push this folder to a GitHub repository.
2. On vercel.com, sign in with GitHub → **Add New… → Project** → import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty. Click **Deploy**.

**Option B — Vercel CLI**
```powershell
npx vercel login
npx vercel --prod
```

`vercel.json` turns on clean URLs and long caching for images.
