# Contributing to StageSync Pro

Thank you for your interest in contributing to **StageSync Pro**!

## Running Locally

StageSync Pro is a zero-build static PWA (`index.html`, `sw.js`, `manifest.json`) that can be served by any static HTTP server.

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/kap1001z15-lab/stagesync-pro-v2.git
   cd stagesync-pro-v2
   ```
2. Start a local static server from the repository root (required for Service Worker & Web Audio API):
   ```bash
   npx serve .
   # or: python -m http.server 8080
   ```
3. Open `http://localhost:8080` in Chrome, Edge, or Safari.
4. *(Optional)* To test cloud persistence or AI endpoints, configure `supabase/schema.sql` in a free Supabase project and deploy `worker/worker.js` to Cloudflare Workers. Zero-config MQTT/P2P room sync works out of the box without backend setup.

## Reporting Bugs

When opening an issue, please include:
- Steps to reproduce the behavior.
- Browser, OS, and device type (Windows, macOS, Android, iOS Safari, etc.).
- Audio input profile used (`HALL_MIC` vs `MIXER_LINE`), if audio/speech tracking is involved.
- Any relevant console errors or exported event log snippets from **Analytics & Log**.

## Submitting Pull Requests

1. Fork the repository and create a focused branch from `main` (e.g., `fix/vad-threshold` or `feat/cue-export`).
2. Keep changes small and self-contained; avoid modifying unrelated files.
3. Verify the UI on both desktop (`>=1024px`) and mobile (`<=640px`) viewports, and ensure Service Worker caching (`sw.js`) remains intact.
4. Open a Pull Request describing what changed, why, and how it was tested.
