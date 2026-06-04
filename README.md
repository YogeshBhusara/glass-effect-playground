# Glass Effect Playground

A local playground to tune **glassmorphism** on UI elements and **copy production-ready HTML/CSS** into any website.

Inspired by [jeantimex/glass-effect-webgpu](https://jeantimex.github.io/glass-effect-webgpu/) — this version uses `backdrop-filter` and CSS variables so exported code works in real projects without WebGPU.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## How to use

1. Pick a **background photo** (City, Nature, or Workspace) in the preview toolbar.
2. Adjust controls in the left panel (shape, blur, specular, shadow, theme, etc.).
3. Watch the live preview update in the center.
4. Choose export format: **All**, **CSS**, or **HTML** and click **Copy**.

## Browser support

Glass blur requires `backdrop-filter` (Safari, Chrome, Firefox, Edge — modern versions). Elements behind the glass must be visible (not fully opaque parents).

## WebGPU reference

For shader-based liquid glass with DOM capture, see the original demo:

- Live: https://jeantimex.github.io/glass-effect-webgpu/
- Repo: https://github.com/jeantimex/glass-effect-webgpu

## Scripts

| Command        | Description        |
|----------------|--------------------|
| `npm run dev`  | Development server |
| `npm run build`| Production build   |
| `npm run preview` | Preview build   |

## Preview backgrounds

Demo backgrounds load from [Unsplash](https://unsplash.com) (no API keys required). Replace URLs in `src/constants/background-images.ts` for your own assets.

## License

MIT — see [LICENSE](LICENSE).
