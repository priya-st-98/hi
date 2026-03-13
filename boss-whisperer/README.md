# 🎙️ Boss Whisperer — NAIG Survival Training

A sentiment analysis game for junior officers to read their boss's mood using the Inside Out emotional framework, with AI-powered live analysis.

## Two modes

- **🎮 Quiz Mode** — 10 scenarios with mood classification + recommended next moves. Works fully offline, no API needed.
- **🔴 Live Analysis** — Record (mic) or type what the boss said. Claude AI classifies the emotion and gives real-time advice. Requires an Anthropic API key.

---

## Deploy to Vercel (recommended — 2 minutes)

Vercel gives you the quiz AND live AI analysis. Free tier is plenty.

### Steps

1. **Push this folder to a GitHub repo:**
   ```bash
   cd boss-whisperer
   git init
   git add .
   git commit -m "Boss Whisperer v1"
   gh repo create boss-whisperer --public --push
   ```

2. **Go to [vercel.com](https://vercel.com)** → Import your repo

3. **Add your API key as an environment variable:**
   - Settings → Environment Variables
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from [console.anthropic.com](https://console.anthropic.com)

4. **Deploy.** Done. Share the URL with the team.

---

## Deploy to GitHub Pages (quiz only, no AI analysis)

If you only need the quiz mode and don't want to set up an API key:

1. Push the repo to GitHub
2. Go to Settings → Pages → Source: main branch, root folder
3. Your quiz is live at `https://yourusername.github.io/boss-whisperer/`

> Note: Live Analysis mode won't work on GitHub Pages since there's no backend to proxy API calls.

---

## Run locally

```bash
# Just open the HTML file — quiz mode works immediately
open index.html

# For live analysis, you need a local server + API proxy
# Option A: Use Vercel CLI
npm i -g vercel
vercel dev

# Option B: Any server for quiz-only
npx serve .
```

---

## Project structure

```
boss-whisperer/
├── index.html          # Full standalone app (React via CDN + Babel)
├── api/
│   └── analyze.js      # Vercel serverless function (Claude API proxy)
└── README.md
```

## Customisation

- **Add scenarios**: Edit the `SCENARIOS` array in `index.html`
- **Change emotions**: Edit the `EMOTIONS` object (follows Inside Out framework)
- **Adjust ranks**: Edit the `RANKS` array for different score thresholds
- **Survival guide**: Edit `SURVIVAL_GUIDE` for the behavioural recommendations
- **Language**: Change `recognition.lang` from `"en-SG"` to your preferred locale

## Privacy

- Mic audio stays on-device (browser Speech Recognition API)
- Only the text transcript is sent to the Claude API for analysis
- No data is stored or logged
