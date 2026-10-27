# Glass Effect Playground

A local playground to tune **glassmorphism** on UI elements and **copy production-ready HTML/CSS** into any website.

Live preview uses a **WebGL liquid-glass engine** (edge refraction, cursor-driven rim bend, chromatic fringe) inspired by [Whitespace — Liquid Glass Recorder](https://experiments.thisiswhitespace.com/liquid-glass-recorder). **Export** still outputs production **CSS** (`backdrop-filter`) for any website.

Also inspired by [jeantimex/glass-effect-webgpu](https://jeantimex.github.io/glass-effect-webgpu/).

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## How to use

1. Open the **[DialKit](https://dialkit.dev)** panel (top-left) — all glass parameters live there.
2. Pick **background → image** (City, Nature, Workspace) and tune shape, optics, specular, shadow, etc.
3. Watch the **WebGL preview** update in real time.
4. Use DialKit **Copy** to grab tuned values, or use the export panel: **All** / **CSS** / **HTML** → **Copy**.

Controls are powered by [DialKit](https://github.com/joshpuckett/dialkit) (`persist: true` saves your tweaks in the browser).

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
