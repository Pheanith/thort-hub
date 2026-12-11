# Thort Hub — Photobooth Studio

An interactive web photobooth application built with **React** and **Vite** that lets users choose custom SVG photobooth frames, capture photos via webcam (or upload from device), curate and crop poses, decorate strips with filters, stickers, and doodles, and export high-resolution PNGs or behind-the-scenes videos.

## Features

- **4-Step Photobooth Workflow**
  1. **Choose Frame & Layout**: 11 custom SVG frame designs (Newspaper, Scrapbook, Bookmark, Film Strip, Poster Collage, Warm Collage, Pretty Moments, Receipt Strip, Denim Friends, Music Day, and Pink & Blue) across 3-, 4-, and 6-photo layouts.
  2. **Camera Booth & Upload**: Capture photos from your webcam (with optional behind-the-scenes video recording) or upload existing photos directly from your device.
  3. **Pick & Arrange Poses**: Assign, swap, auto-crop, or manually crop photos for each slot and adjust vertical framing.
  4. **Decorate & Export**: Apply aesthetic filters, place and rotate stickers, draw freehand doodles with undo support, and switch frames anytime before saving.
- **High-Resolution Export & Memory Book**: Exports 2× PNG photostrips via HTML5 Canvas, supports mobile share/save modals, downloads `.webm` BTS videos, and saves strips locally in the browser using IndexedDB.
- **Customization**: Light/dark mode toggle, English/Khmer language switcher, and synthesized Web Audio UI sound effects.

## Tech Stack

- **Frontend**: React 19, Vite 8
- **Icons & Effects**: `lucide-react`, `canvas-confetti`
- **Linting**: `oxlint`

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and `npm`

## How to Run

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed in your terminal (typically `http://localhost:5173`) in your browser. Allow camera permissions if you want to use the live webcam booth.

3. **Lint the codebase**

   ```bash
   npm run lint
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview the production build locally**

   ```bash
   npm run preview
   ```

## Project Structure

```text
public/
└── frames/               # Optimized background & overlay frame SVGs
src/
├── App.jsx               # Top-level state, 4-step wizard flow, and export handlers
├── main.jsx              # React entry point
├── index.css             # Global styles and responsive rules
├── components/
│   ├── layout/           # Navbar and Footer
│   ├── steps/            # StepLayoutSelect, CameraBooth, StepPosePicker
│   ├── editor/           # PhotoStripPreview, EditorControls, DoodleCanvas
│   └── modals/           # GalleryModal, ExportModal, PhotoCropModal
├── data/                 # Frame themes/layouts, filters, stickers, sample photos
└── utils/                # Canvas 2x PNG exporter, IndexedDB storage, audio, i18n, preloader
```
