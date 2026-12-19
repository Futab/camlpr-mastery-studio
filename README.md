# CAMLPR Mastery Studio — Core Lab & Clinical Microbiology (2026)

A Warm-Light PWA learning & testing portal built specifically for the **Canadian Alliance of Medical Laboratory Professionals Regulators (CAMLPR)** **MLT Core Lab & Clinical Microbiology** exam bundle (**Clinical Chemistry, Hematology, Clinical Microbiology, Transfusion Medicine** — Histotechnology excluded).

## Key Features
- **Warm Light Theme Default** (`#FAF7F2` parchment canvas, zero harsh blue glare, optional Soft Dark toggle).
- **Synced Full-US Two-Host Podcasts** (*Dr. Maya* & *Sam*, 20–25+ min per module) with live chapter visual sync, interactive clickable transcript, speed control (`0.85x–1.5x`), phone lock-screen controls (`MediaSession API`), and 1-click MP3 download for commutes.
- **Click-to-Read-Aloud** on every analogy card, decision-tree step, cheat-sheet card, and exam question/rationale.
- **Interactive Step-by-Step Decision Trees** (Guided Analogy Hints Mode + "Test Me" Mode).
- **Authentic 2026 CAMLPR Exam Simulator**: Tutor Mode, Timed Practice Mode, and **Prometric No-Backtrack Mode** (one question at a time, lock-in confirmation, Canadian SI Reference Popup, 8-Domain CAMLPR DACUM Scorecard).
- **Supporter / Coach Monitor View (`/coach`)**: Live 4-discipline readiness, 8-domain DACUM struggle heatmap, missed-question radar, encouragement & "Focus Tonight" pinboard, and progress JSON export.

## Access PINs (Environment Variable Overridable)
- `LEARNER_PIN` — default `2019`
- `COACH_PIN` — default `2026`

## Local Run
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Deploying to Your GitHub + Vercel Account (with Live Cross-Device Sync)
1. Push this `camlpr-portal` folder to a new private repository on your **GitHub** account.
2. Go to [vercel.com](https://vercel.com) → **Continue with GitHub** (recovers/links your Vercel account automatically via GitHub!).
3. Click **Add New → Project** → import your GitHub repo → click **Deploy**.
4. **Enable Live Laptop ↔ Tablet ↔ Coach Sync (Free Tier, 60 seconds):**
   - In your Vercel project dashboard, open **Storage → Create Database → Upstash Redis (Serverless KV)** (free tier).
   - Connect it to your project — Vercel automatically injects `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`).
   - Redeploy once: the status indicator in the Coach Dashboard automatically switches to **Vercel Cloud Sync (Live Across All Devices)**!
5. *(Optional)* Under **Settings → Environment Variables**, customize `LEARNER_PIN` and `COACH_PIN` anytime.
