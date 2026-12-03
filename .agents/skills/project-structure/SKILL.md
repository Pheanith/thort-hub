---
name: project-structure
description: >-
  Project structure, file organization conventions, and asset management guide
  for Thort Hub (photo-booth). Use whenever creating new components, utilities,
  assets, or adding new photobooth frames so everything stays organized,
  lightweight, and consistent.
---

# Thort Hub — Project Structure & Conventions

Follow this folder layout and workflow whenever adding features, components, or photobooth frames to this repository.

## Directory Layout

```text
public/
├── aba-qr.png                      # Support KHQR image (displayed in Footer modal)
├── logo.svg
└── frames/                         # Active, production-optimized frame SVGs ONLY
    └── <frame-key>_{bg,overlay}.svg

src/
├── App.jsx                         # Top-level state, wizard navigation, and preloader trigger
├── main.jsx                        # React entry point
├── index.css                       # Global design system, component styles, and responsive rules
├── components/
│   ├── layout/                     # Persistent app chrome
│   │   ├── Navbar.jsx              # Desktop stepper + mobile/tablet dropdown menu
│   │   └── Footer.jsx              # Fixed footer + Buy me a coffee KHQR modal
│   ├── steps/                      # Wizard flow screens (Steps 1–3)
│   │   ├── StepLayoutSelect.jsx    # Step 1: Frame selection & live preview
│   │   ├── CameraBooth.jsx         # Step 2: Webcam / upload / auto & manual capture
│   │   └── StepPosePicker.jsx      # Step 3: Pose curation & slot assignment
│   ├── editor/                     # Step 4 studio & reusable strip preview
│   │   ├── PhotoStripPreview.jsx   # Scaled interactive strip preview (used in Steps 1, 3, 4)
│   │   ├── EditorControls.jsx      # Filters, stickers, doodles, framing, export dock
│   │   └── DoodleCanvas.jsx        # Freehand drawing overlay with undo
│   └── modals/                     # Standalone overlay dialogs
│       └── GalleryModal.jsx        # Saved Memory Book (photo strips & BTS videos)
├── data/
│   ├── filters.js                  # CSS & canvas filter presets
│   ├── samplePhotos.js             # Fallback demo photos
│   ├── stickers.js                 # Sticker catalog & categories
│   └── themes.js                   # THEME_CATEGORIES, THEMES, and LAYOUTS definitions
└── utils/
    ├── audio.js                    # Web Audio API sound effects synthesizer
    ├── canvasExport.js             # REAL_FRAME_DIMENSIONS, *_SLOTS, and 2x HD PNG renderer
    ├── date.js                     # Station caption & date formatting
    ├── framePreloader.js           # Background image decoder for instant frame switching
    └── storage.js                  # Local IndexedDB persistence for Memory Book

.archive/                           # Ignored by git (.gitignore) — raw source SVGs & unused backups
```

## Placement Rules

- **Layout chrome** (headers, footers, nav bars) → `src/components/layout/`
- **Wizard step views** → `src/components/steps/`
- **Strip preview & decoration tools** → `src/components/editor/`
- **Modals / dialogs** → `src/components/modals/`
- **Static catalogs & config** → `src/data/`
- **Pure helpers & side-effect utilities** → `src/utils/`
- **Raw-imported SVGs** → `src/assets/stickers/`
- **Public runtime frame assets** → `public/frames/` (never put raw unoptimized source SVGs here)
- **Raw Canva downloads / deprecated assets** → `.archive/` (gitignored, excluded from `dist/`)

## Adding a New Photobooth Frame

1. **Archive the original**: Save the raw downloaded SVG to `.archive/frames_backup/<name>_original.svg`.
2. **Split into `bg` + `overlay`**:
   - `public/frames/<name>_bg.svg`: Lightweight background fill or compressed texture.
   - `public/frames/<name>_overlay.svg`: Transparent cutouts over every photo slot (strip placeholder `<image>` groups and solid background rects).
   - Compress any embedded opaque RGB bitmaps to JPEG (max 1600px, quality ~82) so frame files stay fast in production.
3. **Register matching IDs** in `src/data/themes.js`:
   - `LAYOUTS`: `id: '<frame-id>'`, `slots`, `aspectRatio`
   - `THEMES`: `id: '<frame-id>-theme'` (must match `${layout.id}-theme`), `bgSvg`, `overlaySvg`, and a boolean flag `is<FrameName>Frame: true`
   - `THEME_CATEGORIES`: add category entry.
   - `framePreloader.js` automatically preloads any theme with `bgSvg` / `overlaySvg`.
4. **Add exact slot geometry & export** in `src/utils/canvasExport.js`:
   - Add `'<frame-id>'` to `REAL_FRAME_DIMENSIONS`.
   - Export `<FRAME>_SLOTS` (including `rotate` in degrees if slots are tilted).
   - Add a rendering branch in `renderStripToCanvas` using `ctx.filter = filter.canvasFilter`.
5. **Render in preview** in `src/components/editor/PhotoStripPreview.jsx` and add full-page scale metadata in `src/components/steps/StepLayoutSelect.jsx`.
   - Keep frame-unique keys on `renderSingleStripColumn` so switching frames never overlaps stale `<img>` nodes.

## Quality Checklist Before Finishing

- Run `npm run lint` (`oxlint`) — must report **0 warnings and 0 errors**.
- Run `npm run build` (`vite build`) — verify clean build and keep `dist/` lean.
- Do not leave unused files in `src/assets/` or `public/` — move backups to `.archive/`.
