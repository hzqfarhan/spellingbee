# Spelling Bee

Crayon-themed spelling bee game: 60 words (Intermediate, Hard, Extreme), low-poly crayon illustrations,
simple meanings, real-life example sentences and read-aloud audio.

## Stack
- Next.js 15 (App Router) + TypeScript, deployable on Vercel
- The game itself is `public/spelling-bee.html` (plain HTML/CSS/JS, SVG illustrations, Web Speech API audio)
- `next.config.ts` rewrites `/` to `/spelling-bee.html`
ww
## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
Push to GitHub, then in Vercel: Add New → Project → import this repo → Deploy (defaults work).

## Edit words
In `public/spelling-bee.html`, search for `const L=[`. Each entry is
`["word", "simple meaning", "example sentence with ~ where the word goes"]`.
Drawings are in `const A={`, one function per word.
