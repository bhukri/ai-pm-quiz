# What Kind of AI PM Are You?

A personality quiz that tells product managers their AI product management style, with a beautiful shareable result card.

## Personality Types

| Type | Emoji | Description |
|------|-------|-------------|
| The Validator | 🔬 | User research first, ships with evidence |
| The Shipper | 🚀 | Builds fast, iterates on real feedback |
| The Strategist | 🧠 | Connects market signals into product vision |
| The Guardian | 🛡️ | Stress tests every AI output before it ships |
| The Accelerator | ⚡ | Uses AI to move 10x faster than everyone else |

## Features

- 10 questions with 5 answer options each
- Score breakdown showing points across all 5 types
- Confetti animation on result reveal
- One-tap share button that copies a custom message to clipboard
- Mobile-first responsive design
- Zero backend — all logic runs in the browser

## Tech Stack

- React (Vite)
- canvas-confetti for the result celebration
- Google Fonts (Inter)
- Deployed as a static site

## Development

```bash
npm install
npm run dev
```

## Deploy

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# drag the dist/ folder into netlify.com/drop
```

Or connect your GitHub repo to either platform for automatic deployments on push.

## Scoring

Each question has 5 options mapping to one personality type:
- A → Validator
- B → Shipper
- C → Strategist
- D → Guardian
- E → Accelerator

The type with the highest score wins.
