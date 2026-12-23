# Room 14 — Vintage 3D Typewriter

A browser-based, atmospheric typewriter room built with **Three.js** and **GSAP**. It is designed to be hosted as a static site on GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

The production site is written to `dist/`.

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the contents of this folder.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Add the workflow below as `.github/workflows/deploy.yml`.
5. Push to the `main` branch. GitHub Actions will build and publish the site.

```yaml
name: Deploy Room 14
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Controls

- Drag the room to orbit; scroll/pinch to zoom.
- Click **Start new document** to open the paper editor.
- Type normally. Backspace, arrows, selection, copy and paste are native browser editing features.
- Press **Enter** for a carriage-return/bell sound.
- Press **Esc** or click × to save and file the document.
- Use the sound control to mute/unmute.
- Documents are saved in this browser's `localStorage`.

## Sound and assets

No third-party sound recordings are bundled. Key strikes, release, space, bell/return and paper sounds are synthesized with the **Web Audio API**. This avoids unverified recording licenses and works offline after the app has loaded once. The typeface is loaded from Google Fonts (`Special Elite` and `IBM Plex Mono`); system fallbacks are provided.

## Current implementation notes

This is a polished starter implementation, not a physically simulated paper-engineering demo. The room, typewriter, desk, cabinets, map, lamp, clock, piles and paper are real Three.js meshes with shadowed lighting. The editor is an accessible HTML text surface layered over the 3D scene for reliable typing, selection and mobile keyboards. Camera transitions and typebar motion use GSAP. Saved files remain in the browser that created them; they do not automatically sync between devices.
