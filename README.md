# Class Chron

**Live:** [classchron.com](https://www.classchron.com)

A full-screen classroom timer built for smartboards and touch-screen projectors.
I teach middle school, and most timer sites are either covered in ads or have
buttons too small to hit reliably on a wall-mounted board from across the room.
Class Chron is one screen with big targets and nothing else.

## Features

- **One-tap presets** for 1, 2, 3, 5, 10, 15, and 20 minutes
- **Adjust on the fly**: `+` adds a minute; `−` removes a minute, or 10 seconds
  once under a minute, so you can stretch or trim an activity without restarting
- **Optional bell** when time runs out (muted by default so it never surprises a class)
- **Custom gradient background**: pick two colors from the settings panel to
  match your room or slides
- **Remembers your setup**: sound and color preferences persist in
  `localStorage`, so the board looks the same every morning
- Settings, sound, and color controls sit faded in the corners so they don't
  distract from the countdown

## Tech

- [SvelteKit 3](https://svelte.dev/docs/kit) + TypeScript, Svelte 5 (runes)
- Vite, Vitest, ESLint, Prettier
- Deployed on Netlify with `@sveltejs/adapter-netlify`

All state lives in the browser. There's no backend or account to create.

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run check     # svelte-check type checking
npm run test      # vitest
npm run build     # production build to ./build
```
