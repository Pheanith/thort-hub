// High-resolution Canvas renderer for exporting cute photobooth strips and collages
import { formatBottomStationText, DEFAULT_STATION_CAPTION, getStationDateStr } from './date';

export const REAL_FRAME_DIMENSIONS = {
  '4-cut-vertical': { width: 440, height: 1380 },
  '4-cut-vertical-twin': { width: 900, height: 1380 },
  '2x2-grid': { width: 840, height: 880 },
  '6-cut-collage': { width: 840, height: 1260 },
  'polaroid-single': { width: 520, height: 680 },
  'vintage-newspaper': { width: 567, height: 850.5 },
  'scrapbook-story': { width: 810, height: 1440 },
  'bookmark-modern': { width: 576, height: 1728 },
  'maroon-polaroid': { width: 540, height: 1620 },
  'grunge-chaos': { width: 567, height: 850.5 },
  'playful-brown': { width: 567, height: 850.5 },
  'pretty-moments': { width: 567, height: 850.5 },
  'receipt-strip': { width: 576, height: 1728 },
  'denim-friends': { width: 576, height: 1728 },
  'music-day': { width: 576, height: 1728 },
  'pink-blue-friendship': { width: 576, height: 1728 },
  'beige-red-modern': { width: 576, height: 1728 },
  'newspaper-bookmark': { width: 576, height: 1728 },
  'red-playful-friendship': { width: 576, height: 1728 },
  'blue-pixel-bookmark': { width: 576, height: 1728 }
};

// Newspaper Breaking News frame: viewBox 567x850.5 (3 slots: 2 top columns + 1 wide hero photo)
export const NEWSPAPER_SLOTS = [
  { id: 0, x: 33.86, y: 231.80, w: 246.78, h: 157.83 },
  { id: 1, x: 286.36, y: 231.80, w: 246.78, h: 157.83 },
  { id: 2, x: 33.86, y: 394.13, w: 499.29, h: 288.96 }
];

export const SCRAPBOOK_SLOTS = [
  { id: 0, x: 233.46, y: 259.28, w: 343.07, h: 249 },
  { id: 1, x: 233.46, y: 587.35, w: 343.07, h: 249 },
  { id: 2, x: 233.46, y: 914.59, w: 343.07, h: 249 }
];

// Bookmark frame: viewBox 144x432 scaled ×4 = 576x1728 (4 tilted slots from SVG clipPaths)
export const BOOKMARK_SLOTS = [
  { id: 0, x: 68.75, y: 84.31,   w: 420.26, h: 322.64, rotate: 1.76 },
  { id: 1, x: 98.73, y: 505.70,  w: 420.21, h: 322.64, rotate: -1.94 },
  { id: 2, x: 61.33, y: 895.48,  w: 420.12, h: 322.64, rotate: 2.25 },
  { id: 3, x: 87.16, y: 1324.20, w: 420.25, h: 322.64, rotate: -1.78 }
];

// Maroon Polaroid frame: viewBox 144x432 scaled x3.75 = 540x1620
export const MAROON_POLAROID_SLOTS = [
  { id: 0, x: 54, y: 291.66, w: 432, h: 308.71 },
  { id: 1, x: 54, y: 638.94, w: 432, h: 308.71 },
  { id: 2, x: 54, y: 972.30, w: 432, h: 308.71 }
];

// Receipt Strip frame: viewBox 144x432 scaled ×4 = 576x1728 (3 vertical slots)
export const RECEIPT_SLOTS = [
  { id: 0, x: 57.6, y: 343.52,  w: 461.44, h: 348.45 },
  { id: 1, x: 57.6, y: 727.14,  w: 461.44, h: 348.45 },
  { id: 2, x: 57.6, y: 1110.77, w: 461.44, h: 348.45 }
];

// Blue Denim Retro Friends frame: viewBox 144x432 scaled ×4 = 576x1728 (4 vertical slots)
export const DENIM_FRIENDS_SLOTS = [
  { id: 0, x: 84.64, y: 191.53,  w: 406.72, h: 253.92 },
  { id: 1, x: 84.64, y: 554.75,  w: 406.72, h: 253.92 },
  { id: 2, x: 84.64, y: 917.95,  w: 406.72, h: 253.92 },
  { id: 3, x: 84.64, y: 1282.55, w: 406.72, h: 253.92 }
];

// Playful Music Day frame: viewBox 144x432 scaled ×4 = 576x1728 (4 vertical slots)
export const MUSIC_DAY_SLOTS = [
  { id: 0, x: 43.19, y: 228.42,  w: 496.81, h: 295.22 },
  { id: 1, x: 43.19, y: 542.91,  w: 496.81, h: 295.22 },
  { id: 2, x: 43.19, y: 856.13,  w: 496.81, h: 295.22 },
  { id: 3, x: 43.19, y: 1169.34, w: 496.81, h: 295.22 }
];

// Pink & Blue Friendship frame: viewBox 144x432 scaled ×4 = 576x1728 (3 vertical slots)
export const PINK_BLUE_FRIENDSHIP_SLOTS = [
  { id: 0, x: 90.25, y: 508.52,  w: 395.5, h: 293.75 },
  { id: 1, x: 90.25, y: 864.00,  w: 395.5, h: 293.77 },
  { id: 2, x: 90.25, y: 1219.48, w: 395.5, h: 293.77 }
];

// Beige & Red Modern frame: viewBox 144x432 scaled ×4 = 576x1728 (3 tilted slots aligned to overlay mask holes + 6px bleed, top-left origin)
export const BEIGE_RED_MODERN_SLOTS = [
  { id: 0, x: 121.41, y: 123.88,  w: 356.65, h: 358.41, rotate: 4.25 },
  { id: 1, x: 119.37, y: 658.07,  w: 346.08, h: 462.12, rotate: -4.60 },
  { id: 2, x: 115.91, y: 1254.29, w: 323.40, h: 323.97, rotate: 2.22 }
];

// B&W Vintage Newspaper Couple Bookmark frame: viewBox 144x432 scaled ×4 = 576x1728 (3 straight slots)
export const NEWSPAPER_BOOKMARK_SLOTS = [
  { id: 0, x: 40.53, y: 476.00,  w: 494.94, h: 354.98 },
  { id: 1, x: 40.53, y: 849.78,  w: 494.94, h: 354.22 },
  { id: 2, x: 40.53, y: 1224.00, w: 494.94, h: 355.30 }
];

// Red Playful Friendship frame: viewBox 144x432 scaled ×4 = 576x1728 (3 custom-shaped cutout slots + 4px bleed)
export const RED_PLAYFUL_FRIENDSHIP_SLOTS = [
  { id: 0, x: 53.59, y: 38.69,  w: 470.27, h: 406.45 },
  { id: 1, x: 53.59, y: 476.89, w: 469.39, h: 351.36 },
  { id: 2, x: 53.59, y: 860.00, w: 469.72, h: 468.80 }
];

// Blue White Playful Cute Pixel Bookmark frame: viewBox 141.75x425.25 scaled to 576x1728 (4 rounded slots)
export const BLUE_PIXEL_BOOKMARK_SLOTS = [
  { id: 0, x: 48.68, y: 263.27,  w: 477.95, h: 285.70, radius: 39.56 },
  { id: 1, x: 48.68, y: 594.84,  w: 477.95, h: 285.71, radius: 39.56 },
  { id: 2, x: 48.68, y: 923.83,  w: 477.95, h: 285.70, radius: 39.56 },
  { id: 3, x: 48.68, y: 1267.33, w: 477.95, h: 285.71, radius: 39.56 }
];

// Grunge Chaos frame: viewBox 567x850.5 (6 slots: 2 columns x 3 rows with authentic tilt angles)
export const GRUNGE_CHAOS_SLOTS = [
  { id: 0, x: 34.12, y: 137.21, w: 242.7, h: 182.5, rotate: 0.67 },
  { id: 1, x: 33.04, y: 334.62, w: 242.7, h: 182.5, rotate: 0 },
  { id: 2, x: 35.35, y: 528.17, w: 242.7, h: 182.5, rotate: 1.43 },
  { id: 3, x: 291.26, y: 138.63, w: 242.7, h: 182.5, rotate: 0 },
  { id: 4, x: 288.95, y: 337.77, w: 242.7, h: 182.5, rotate: -1.47 },
  { id: 5, x: 291.26, y: 531.17, w: 242.7, h: 182.5, rotate: 0 }
];

// Playful Brown & Pretty Moments collages: viewBox 567x850.5 (6 slots: 2 columns x 3 rows)
export const PLAYFUL_COLLAGE_SLOTS = [
  { id: 0, x: 24.73, y: 91.61, w: 249.28, h: 185.91 },
  { id: 1, x: 292.99, y: 91.61, w: 249.28, h: 185.91 },
  { id: 2, x: 24.73, y: 294.50, w: 249.28, h: 185.91 },
  { id: 3, x: 292.99, y: 294.50, w: 249.28, h: 185.91 },
  { id: 4, x: 24.73, y: 497.59, w: 249.28, h: 185.91 },
  { id: 5, x: 292.99, y: 497.59, w: 249.28, h: 185.91 }
];

export const getRealFrameDimensions = (layoutId, isTwin = false) => {
  if (isTwin && layoutId === '4-cut-vertical') {
    return REAL_FRAME_DIMENSIONS['4-cut-vertical-twin'];
  }
  return REAL_FRAME_DIMENSIONS[layoutId] || REAL_FRAME_DIMENSIONS['4-cut-vertical'];
};

// Calculate exact symmetrical scaled dimensions for any preview container
export const getScaledPreviewDimensions = (layoutId, isTwin = false, maxHeight = 490, maxWidth = 520) => {
  const real = getRealFrameDimensions(layoutId, isTwin);
  const scale = Math.min(maxHeight / real.height, maxWidth / real.width, 1);
  return {
    baseWidth: real.width,
    baseHeight: real.height,
    scale,
    previewWidth: Math.round(real.width * scale),
    previewHeight: Math.round(real.height * scale),
    aspectRatio: real.width / real.height
  };
};

export const getAssemblyDimensions = (layoutId, isTwin = false) => {
  const real = getRealFrameDimensions(layoutId, isTwin);
  return { width: real.width, minHeight: real.height };
};

// Return exact aspect ratio (w / h) for a specific photo slot in any frame
export const getSlotAspectRatio = (layoutId, slotIndex = 0) => {
  const slotMaps = {
    'vintage-newspaper': NEWSPAPER_SLOTS,
    'scrapbook-story': SCRAPBOOK_SLOTS,
    'bookmark-modern': BOOKMARK_SLOTS,
    'maroon-polaroid': MAROON_POLAROID_SLOTS,
    'receipt-strip': RECEIPT_SLOTS,
    'denim-friends': DENIM_FRIENDS_SLOTS,
    'music-day': MUSIC_DAY_SLOTS,
    'pink-blue-friendship': PINK_BLUE_FRIENDSHIP_SLOTS,
    'beige-red-modern': BEIGE_RED_MODERN_SLOTS,
    'newspaper-bookmark': NEWSPAPER_BOOKMARK_SLOTS,
    'red-playful-friendship': RED_PLAYFUL_FRIENDSHIP_SLOTS,
    'blue-pixel-bookmark': BLUE_PIXEL_BOOKMARK_SLOTS,
    'grunge-chaos': GRUNGE_CHAOS_SLOTS,
    'playful-brown': PLAYFUL_COLLAGE_SLOTS,
    'pretty-moments': PLAYFUL_COLLAGE_SLOTS
  };
  const slots = slotMaps[layoutId];
  if (slots && slots.length > 0) {
    const slot = slots[Math.min(slotIndex, slots.length - 1)] || slots[0];
    if (slot && slot.w && slot.h) {
      return slot.w / slot.h;
    }
  }
  return 4 / 3;
};

export async function renderStripToCanvas({
  photos,
  theme,
  layout,
  caption,
  dateText,
  filter,
  stickers = [],
  doodleCanvas = null,
  isTwin = false,
  photoOffsets = []
}) {
  // High resolution 2x export for crisp printing clarity, capped safely under iOS Safari's 16.7MP canvas limit
  const realDims = getRealFrameDimensions(layout.id, isTwin);
  const baseWidth = layout.id === '4-cut-vertical' ? 440 : realDims.width;
  const baseHeight = realDims.height;

  const isTwinVertical = isTwin && layout.id === '4-cut-vertical';
  const totalWidth = isTwinVertical ? baseWidth * 2 + 20 : baseWidth;
  const totalHeight = baseHeight;

  const maxPixels = 16_000_000;
  let scale = 2;
  if (totalWidth * scale * totalHeight * scale > maxPixels) {
    scale = Math.max(1, Math.floor(Math.sqrt(maxPixels / (totalWidth * totalHeight)) * 10) / 10);
  }

  // Exact 1:1 base coordinate mapping between preview and export
  const scaleFactorX = 1;
  const scaleFactorY = 1;

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(totalWidth * scale);
  canvas.height = Math.round(totalHeight * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  const loadImage = (src) => {
    return new Promise((resolve) => {
      const img = new Image();
      if (src && !src.startsWith('data:') && !src.startsWith('blob:')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(() => resolve(img)).catch(() => resolve(img));
        } else {
          resolve(img);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  };

  const renderSingleStrip = async (xOffset) => {
    ctx.save();
    ctx.translate(xOffset, 0);

    const specializedLayoutIds = new Set([
      'vintage-newspaper',
      'scrapbook-story',
      'bookmark-modern',
      'maroon-polaroid',
      'receipt-strip',
      'denim-friends',
      'music-day',
      'pink-blue-friendship',
      'beige-red-modern',
      'newspaper-bookmark',
      'red-playful-friendship',
      'blue-pixel-bookmark',
      'grunge-chaos',
      'playful-brown',
      'pretty-moments'
    ]);
    const hasSpecializedLayout = specializedLayoutIds.has(layout?.id);
    const isNewspaper = layout?.id === 'vintage-newspaper' || (!hasSpecializedLayout && !!theme?.isNewspaperFrame);
    const isScrapbook = layout?.id === 'scrapbook-story' || (!hasSpecializedLayout && !!theme?.isScrapbookFrame);
    const isBookmark = layout?.id === 'bookmark-modern' || (!hasSpecializedLayout && !!theme?.isBookmarkFrame);
    const isMusicDay = layout?.id === 'music-day' || (!hasSpecializedLayout && !!theme?.isMusicDayFrame);
    const isPinkBlueFriendship = layout?.id === 'pink-blue-friendship' || (!hasSpecializedLayout && !!theme?.isPinkBlueFriendshipFrame);
    const isBeigeRedModern = layout?.id === 'beige-red-modern' || (!hasSpecializedLayout && !!theme?.isBeigeRedModernFrame);
    const isNewspaperBookmark = layout?.id === 'newspaper-bookmark' || (!hasSpecializedLayout && !!theme?.isNewspaperBookmarkFrame);
    const isRedPlayfulFriendship = layout?.id === 'red-playful-friendship' || (!hasSpecializedLayout && !!theme?.isRedPlayfulFriendshipFrame);
    const isBluePixelBookmark = layout?.id === 'blue-pixel-bookmark' || (!hasSpecializedLayout && !!theme?.isBluePixelBookmarkFrame);
    const isDenimFriends = layout?.id === 'denim-friends' || (!hasSpecializedLayout && !!theme?.isDenimFriendsFrame);
    const isReceipt = layout?.id === 'receipt-strip' || (!hasSpecializedLayout && !!theme?.isReceiptFrame);
    const isMaroonPolaroid = layout?.id === 'maroon-polaroid' || (!hasSpecializedLayout && !!theme?.isMaroonPolaroidFrame);
    const isGrungeChaos = layout?.id === 'grunge-chaos' || (!hasSpecializedLayout && !!theme?.isGrungeChaosFrame);
    const isPlayfulBrown = layout?.id === 'playful-brown' || (!hasSpecializedLayout && !!theme?.isPlayfulBrownFrame);
    const isPrettyMoments = layout?.id === 'pretty-moments' || (!hasSpecializedLayout && !!theme?.isPrettyMomentsFrame);

    // 0. Specialized Vintage Newspaper Frame
    if (isNewspaper) {
      const bgImg = await loadImage('/frames/newspaper_breaking_news_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#f5efe6';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Draw 3 photo slots
      for (let i = 0; i < NEWSPAPER_SLOTS.length; i++) {
        const slot = NEWSPAPER_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }
            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, slot.w < 150 ? 20 : 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = slot.w < 150 ? '16px system-ui, sans-serif' : '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + (slot.w < 150 ? 16 : 22));
        }
        ctx.restore();

        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 1;
        ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
      }

      // 3. Draw overlay vector artwork & typography
      const overlayImg = await loadImage('/frames/newspaper_breaking_news_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text and date at the bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 13px "Gaegu", cursive';
      ctx.fillStyle = '#262626';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 12);

      ctx.restore();
      return;
    }

    if (isScrapbook) {
      ctx.save();

      // 1. Draw SVG Background (Dark textured background + red photostrip card + CAMERA text)
      const bgImg = await loadImage('/frames/scrapbook_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#120f12';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
        ctx.fillStyle = '#6e160b';
        ctx.fillRect(162, 190, 485, 1141);
      }

      // 2. Render each of the 3 slots with clipping
      for (let i = 0; i < SCRAPBOOK_SLOTS.length; i++) {
        const slot = SCRAPBOOK_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '22px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 13px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 24);
        }
        ctx.restore();
      }

      // 3. Draw overlay artwork (scalloped postage stamp borders, barcode, tape stickers)
      const overlayImg = await loadImage('/frames/scrapbook_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text and date at the bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 16px "Gaegu", cursive';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 30);

      ctx.restore();
      return;
    }

    if (isBookmark) {
      ctx.save();

      // 1. Draw the clean bookmark blue background
      const bookmarkBg = await loadImage('/frames/bookmark_bg.svg');
      if (bookmarkBg) {
        ctx.drawImage(bookmarkBg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#004aad';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 4 photo slots with clipping and tilt angle
      for (let i = 0; i < BOOKMARK_SLOTS.length; i++) {
        const slot = BOOKMARK_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.translate(slot.x, slot.y);
        if (slot.rotate) {
          ctx.rotate((slot.rotate * Math.PI) / 180);
        }
        ctx.beginPath();
        ctx.rect(0, 0, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = 0;
            let drawY = 0;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = -(drawW - slot.w) / 2;
              drawY = 0;
            } else {
              drawH = slot.w / imgRatio;
              drawX = 0;
              drawY = -(drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, slot.w, slot.h);

          const centerX = slot.w / 2;
          const centerY = slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '22px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 13px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 24);
        }
        ctx.restore();
      }

      // 3. Draw the clean transparent overlay so frame borders cover photo edges
      const bookmarkOverlayImg = await loadImage('/frames/bookmark_overlay.svg');
      if (bookmarkOverlayImg) {
        ctx.globalAlpha = 1;
        ctx.drawImage(bookmarkOverlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 14px "Fredoka", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 4;
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);
      ctx.shadowBlur = 0;

      ctx.restore();
      return;
    }

    if (isMusicDay) {
      ctx.save();

      // 1. Draw Playful Yellow & Orange Background
      const bgImg = await loadImage('/frames/music_day_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 4 photo slots with clipping
      for (let i = 0; i < MUSIC_DAY_SLOTS.length; i++) {
        const slot = MUSIC_DAY_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw Music Day stickers, borders, and typography overlay
      const overlayImg = await loadImage('/frames/music_day_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 14px "Fredoka", sans-serif';
      ctx.fillStyle = '#141414';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);

      ctx.restore();
      return;
    }

    if (isPinkBlueFriendship) {
      ctx.save();

      // 1. Draw Pink & Blue Friendship Background
      const bgImg = await loadImage('/frames/pink_blue_friendship_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#ffc5de';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 3 photo slots with clipping
      for (let i = 0; i < PINK_BLUE_FRIENDSHIP_SLOTS.length; i++) {
        const slot = PINK_BLUE_FRIENDSHIP_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw Pink & Blue Friendship stickers, doodles, and typography overlay
      const overlayImg = await loadImage('/frames/pink_blue_friendship_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 14px "Fredoka", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(17, 41, 80, 0.65)';
      ctx.shadowBlur = 4;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);

      ctx.restore();
      return;
    }

    if (isBeigeRedModern) {
      ctx.save();

      // 1. Draw Beige & Red Modern Background
      const bgImg = await loadImage('/frames/beige_red_modern_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#f0e6d6';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 3 tilted photo slots with top-left pivot clipping
      for (let i = 0; i < BEIGE_RED_MODERN_SLOTS.length; i++) {
        const slot = BEIGE_RED_MODERN_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.translate(slot.x, slot.y);
        if (slot.rotate) {
          ctx.rotate((slot.rotate * Math.PI) / 180);
        }
        ctx.beginPath();
        ctx.rect(0, 0, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = 0;
            let drawY = 0;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = -(drawW - slot.w) / 2;
              drawY = 0;
            } else {
              drawH = slot.w / imgRatio;
              drawX = 0;
              drawY = -(drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, slot.w, slot.h);

          const centerX = slot.w / 2;
          const centerY = slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw Beige & Red Modern torn-paper borders & decorative stickers overlay
      const overlayImg = await loadImage('/frames/beige_red_modern_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 14px "Fredoka", sans-serif';
      ctx.fillStyle = '#7c1910';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);

      ctx.restore();
      return;
    }

    if (isNewspaperBookmark) {
      ctx.save();

      // 1. Draw B&W Vintage Newspaper Bookmark Background
      const bgImg = await loadImage('/frames/newspaper_bookmark_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#f2efe9';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 3 photo slots with clipping
      for (let i = 0; i < NEWSPAPER_BOOKMARK_SLOTS.length; i++) {
        const slot = NEWSPAPER_BOOKMARK_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw crisp vector newspaper typography & rules overlay
      const overlayImg = await loadImage('/frames/newspaper_bookmark_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 13px "Fredoka", sans-serif';
      ctx.fillStyle = '#1a1a1a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 22);

      ctx.restore();
      return;
    }

    if (isRedPlayfulFriendship) {
      ctx.save();

      // 1. Draw solid red background
      const bgImg = await loadImage('/frames/red_playful_friendship_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#ff3131';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 3 photo slots (masked by the overlay's evenodd cloud/pill/flower cutouts)
      for (let i = 0; i < RED_PLAYFUL_FRIENDSHIP_SLOTS.length; i++) {
        const slot = RED_PLAYFUL_FRIENDSHIP_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw evenodd cutout mask + playful stickers & typography overlay
      const overlayImg = await loadImage('/frames/red_playful_friendship_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 13px "Fredoka", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);

      ctx.restore();
      return;
    }

    if (isBluePixelBookmark) {
      ctx.save();

      // 1. Draw light blue pixel background
      const bgImg = await loadImage('/frames/blue_pixel_bookmark_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#8dcded';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 4 rounded photo slots
      for (let i = 0; i < BLUE_PIXEL_BOOKMARK_SLOTS.length; i++) {
        const slot = BLUE_PIXEL_BOOKMARK_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(slot.x, slot.y, slot.w, slot.h, slot.radius || 0);
        } else {
          ctx.rect(slot.x, slot.y, slot.w, slot.h);
        }
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw pixel frames, stickers & cute doodles overlay
      const overlayImg = await loadImage('/frames/blue_pixel_bookmark_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 13px "Fredoka", sans-serif';
      ctx.fillStyle = '#1e3a5f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);

      ctx.restore();
      return;
    }

    if (isDenimFriends) {
      ctx.save();

      // 1. Draw Denim + Polka-Dot Mats Background
      const bgImg = await loadImage('/frames/denim_friends_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#1e3a5f';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 4 photo slots with clipping
      for (let i = 0; i < DENIM_FRIENDS_SLOTS.length; i++) {
        const slot = DENIM_FRIENDS_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw top/bottom retro overlay graphics
      const overlayImg = await loadImage('/frames/denim_friends_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 14px "Fredoka", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 4;
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 20);
      ctx.shadowBlur = 0;

      ctx.restore();
      return;
    }

    if (isReceipt) {
      ctx.save();

      // 1. Draw Background (Cream #fff9f1)
      const bgImg = await loadImage('/frames/receipt_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#fff9f1';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 3 receipt photo slots with clipping
      for (let i = 0; i < RECEIPT_SLOTS.length; i++) {
        const slot = RECEIPT_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '22px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 13px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 24);
        }
        ctx.restore();
      }

      // 3. Draw crisp vector receipt overlay (header, slot borders, barcode)
      const overlayImg = await loadImage('/frames/receipt_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 15px "Fredoka", sans-serif';
      ctx.fillStyle = '#141414';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 24);

      ctx.restore();
      return;
    }

    if (isMaroonPolaroid) {
      ctx.save();

      // 1. Draw Background (Cream #fff9f1)
      const bgImg = await loadImage('/frames/maroon_polaroid_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#fff9f1';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 3 photo slots with clipping
      for (let i = 0; i < MAROON_POLAROID_SLOTS.length; i++) {
        const slot = MAROON_POLAROID_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.beginPath();
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = slot.x;
            let drawY = slot.y;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = slot.x - (drawW - slot.w) / 2;
              drawY = slot.y;
            } else {
              drawH = slot.w / imgRatio;
              drawX = slot.x;
              drawY = slot.y - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

          const centerX = slot.x + slot.w / 2;
          const centerY = slot.y + slot.h / 2;

          ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '22px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 13px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 24);
        }
        ctx.restore();
      }

      // 3. Draw vector overlay with maroon borders, header and barcode
      const overlayImg = await loadImage('/frames/maroon_polaroid_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 15px "Fredoka", sans-serif';
      ctx.fillStyle = '#6d020a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 24);

      ctx.restore();
      return;
    }

    if (isGrungeChaos) {
      ctx.save();

      // 1. Draw Background (Authentic White Paper)
      const bgImg = await loadImage('/frames/grunge_chaos_bg.svg');
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 6 photo slots with clipping and authentic tilt angle
      for (let i = 0; i < GRUNGE_CHAOS_SLOTS.length; i++) {
        const slot = GRUNGE_CHAOS_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.translate(slot.x, slot.y);
        if (slot.rotate) {
          ctx.rotate((slot.rotate * Math.PI) / 180);
        }
        ctx.beginPath();
        ctx.rect(0, 0, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = 0;
            let drawY = 0;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = - (drawW - slot.w) / 2;
              drawY = 0;
            } else {
              drawH = slot.w / imgRatio;
              drawX = 0;
              drawY = - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = '#f5f5f5';
          ctx.fillRect(0, 0, slot.w, slot.h);

          const centerX = slot.w / 2;
          const centerY = slot.h / 2;

          ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY - 8, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = 'rgba(193, 40, 45, 0.85)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw vector overlay with black borders, ripped grunge textures, red banner and graffiti
      const overlayImg = await loadImage('/frames/grunge_chaos_overlay.svg');
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 13px "Fredoka", sans-serif';
      ctx.fillStyle = '#141414';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 12);

      ctx.restore();
      return;
    }

    if (isPlayfulBrown || isPrettyMoments) {
      ctx.save();
      const isPlayful = isPlayfulBrown;
      const bgPath = isPlayful ? '/frames/playful_brown_bg.svg' : '/frames/pretty_moments_bg.svg';
      const overlayPath = isPlayful ? '/frames/playful_brown_overlay.svg' : '/frames/pretty_moments_overlay.svg';

      // 1. Draw Background
      const bgImg = await loadImage(bgPath);
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, baseWidth, baseHeight);
      } else {
        ctx.fillStyle = isPlayful ? '#2a1c18' : '#ffffff';
        ctx.fillRect(0, 0, baseWidth, baseHeight);
      }

      // 2. Render each of the 6 photo slots
      for (let i = 0; i < PLAYFUL_COLLAGE_SLOTS.length; i++) {
        const slot = PLAYFUL_COLLAGE_SLOTS[i];
        const photoSrc = photos && photos[i];

        ctx.save();
        ctx.translate(slot.x, slot.y);
        ctx.beginPath();
        ctx.rect(0, 0, slot.w, slot.h);
        ctx.clip();

        if (photoSrc) {
          const img = await loadImage(photoSrc);
          if (img) {
            if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
              ctx.filter = filter.canvasFilter;
            }

            const imgRatio = img.width / img.height;
            const slotRatio = slot.w / slot.h;
            let drawW = slot.w;
            let drawH = slot.h;
            let drawX = 0;
            let drawY = 0;

            const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

            if (imgRatio > slotRatio) {
              drawW = slot.h * imgRatio;
              drawX = - (drawW - slot.w) / 2;
              drawY = 0;
            } else {
              drawH = slot.w / imgRatio;
              drawX = 0;
              drawY = - (drawH - slot.h) * yPct;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
          }
        } else {
          ctx.fillStyle = isPlayful ? '#3d2b26' : '#f5f5f5';
          ctx.fillRect(0, 0, slot.w, slot.h);

          const centerX = slot.w / 2;
          const centerY = slot.h / 2;

          ctx.font = '20px system-ui, sans-serif';
          ctx.fillStyle = isPlayful ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📷', centerX, centerY - 8);

          ctx.font = 'bold 12px "Fredoka", sans-serif';
          ctx.fillStyle = isPlayful ? 'rgba(233, 181, 10, 0.85)' : 'rgba(244, 114, 182, 0.85)';
          ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 22);
        }
        ctx.restore();
      }

      // 3. Draw vector overlay with stickers, borders, texts
      const overlayImg = await loadImage(overlayPath);
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, baseWidth, baseHeight);
      }

      // 4. Station branding text at bottom
      const bottomText = formatBottomStationText(caption, dateText);
      ctx.font = '700 12px "Fredoka", sans-serif';
      ctx.fillStyle = isPlayful ? '#e2d9cf' : '#6b4c6e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bottomText, baseWidth / 2, baseHeight - 12);

      ctx.restore();
      return;
    }

    // 1. Draw Outer Frame Background
    ctx.fillStyle = theme.bg || '#bae6fd';
    ctx.fillRect(0, 0, baseWidth, baseHeight);

    // Decorative Authentic Patterns
    if (theme.checkerboardPattern) {
      // Tanjiro Green & Black checkerboard
      const size = 18;
      for (let y = 0; y < baseHeight; y += size) {
        for (let x = 0; x < baseWidth; x += size) {
          const isCheck = (Math.floor(x / size) + Math.floor(y / size)) % 2 === 0;
          ctx.fillStyle = isCheck ? '#2ec4b6' : '#132a13';
          ctx.fillRect(x, y, size, size);
        }
      }
      ctx.fillStyle = '#1b381b';
      if (ctx.roundRect) {
        ctx.roundRect(14, 14, baseWidth - 28, baseHeight - 28, 16);
      } else {
        ctx.rect(14, 14, baseWidth - 28, baseHeight - 28);
      }
      ctx.fill();
    } else if (theme.asanohaPattern) {
      // Nezuko Pink Asanoha geometric star pattern
      ctx.fillStyle = '#ffcad4';
      ctx.fillRect(0, 0, baseWidth, baseHeight);
      const size = 24;
      ctx.fillStyle = 'rgba(255, 77, 109, 0.22)';
      for (let y = 0; y < baseHeight; y += size) {
        for (let x = 0; x < baseWidth; x += size) {
          ctx.beginPath();
          ctx.arc(x + size / 2, y + size / 2, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (theme.gingham) {
      if (theme.gingham === 'trio') {
        const grad = ctx.createLinearGradient(0, 0, 0, baseHeight);
        grad.addColorStop(0, '#f2fbf5');
        grad.addColorStop(0.48, '#f0f7ff');
        grad.addColorStop(1, '#fff1f2');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, baseWidth, baseHeight);

        ctx.strokeStyle = 'rgba(100, 116, 139, 0.07)';
        ctx.lineWidth = 1.5;
        const gSize = 28;
        ctx.beginPath();
        for (let y = 0; y < baseHeight; y += gSize) {
          ctx.moveTo(0, y);
          ctx.lineTo(baseWidth, y);
        }
        for (let x = 0; x < baseWidth; x += gSize) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, baseHeight);
        }
        ctx.stroke();
      } else {
        // Draw delicate modern Korean pastel micro-grid
        let bgColor = '#ffffff';
        let lineColor = 'rgba(244, 63, 94, 0.09)';
        if (theme.gingham === 'bubbles') {
          bgColor = '#f0f7ff';
          lineColor = 'rgba(14, 165, 233, 0.09)';
        } else if (theme.gingham === 'blossom') {
          bgColor = '#fff1f2';
          lineColor = 'rgba(244, 63, 94, 0.09)';
        } else if (theme.gingham === 'buttercup') {
          bgColor = '#f2fbf5';
          lineColor = 'rgba(16, 185, 129, 0.09)';
        }
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, baseWidth, baseHeight);
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1.5;
        const gSize = 28;
        ctx.beginPath();
        for (let y = 0; y < baseHeight; y += gSize) {
          ctx.moveTo(0, y);
          ctx.lineTo(baseWidth, y);
        }
        for (let x = 0; x < baseWidth; x += gSize) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, baseHeight);
        }
        ctx.stroke();
      }
    }

    // 2. Draw Top Header
    const isPolaroid = layout.id === 'polaroid-single';
    const headerHeight = theme.isCanvaFrame ? 120 : (isPolaroid ? 60 : 80);
    const footerHeight = theme.isCanvaFrame ? 110 : (isPolaroid ? 80 : 60);
    const availableHeight = baseHeight - headerHeight - footerHeight;

    // Draw Canva Vintage Cinema Ticket Header
    if (theme.isCanvaFrame) {
      const ticketHeaderImg = await loadImage('/frames/vintage_ticket_header.png');
      if (ticketHeaderImg) {
        const maxHH = headerHeight - 16;
        const maxHW = baseWidth - 44;
        const ratio = ticketHeaderImg.width / ticketHeaderImg.height;
        let hH = maxHH;
        let hW = hH * ratio;
        if (hW > maxHW) {
          hW = maxHW;
          hH = hW / ratio;
        }
        const hY = (headerHeight - hH) / 2;
        ctx.drawImage(ticketHeaderImg, (baseWidth - hW) / 2, hY, hW, hH);
      }
    } else {
      const characterArtSvg = null;
      const headerText = theme.headerText;
      const headerSub = theme.headerSub;

      if (characterArtSvg && headerText) {
        const artUrl = `data:image/svg+xml;utf8,${encodeURIComponent(characterArtSvg)}`;
        const artImg = await loadImage(artUrl);
        const artSize = 44;
        const gap = 12;
        ctx.font = '800 20px "Outfit", sans-serif';
        const textMetrics = ctx.measureText(headerText);
        const totalW = artSize + gap + textMetrics.width;
        const startX = (baseWidth - totalW) / 2;
        const centerY = headerHeight / 2;

        if (artImg) {
          ctx.drawImage(artImg, startX, centerY - artSize / 2, artSize, artSize);
        }
        ctx.fillStyle = theme.textColor || '#1e3a8a';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(headerText, startX + artSize + gap, centerY);
      } else if (headerText) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const centerY = headerHeight / 2;

        if (headerSub) {
          ctx.font = '800 19px "Outfit", sans-serif';
          ctx.fillStyle = theme.textColor || '#1e3a8a';
          ctx.fillText(headerText, baseWidth / 2, centerY - 8);

          ctx.font = '700 8.5px "Outfit", sans-serif';
          ctx.fillStyle = theme.textColor || '#1e3a8a';
          ctx.globalAlpha = 0.7;
          ctx.fillText(headerSub, baseWidth / 2, centerY + 11);
          ctx.globalAlpha = 1.0;
        } else {
          ctx.font = '800 20px "Outfit", sans-serif';
          ctx.fillStyle = theme.textColor || '#1e3a8a';
          ctx.fillText(headerText, baseWidth / 2, centerY);
        }
      }
    }

    // 3. Determine photo slots
    const slots = [];
    if (layout.id === '4-cut-vertical') {
      const slotWidth = baseWidth - 44;
      const slotHeight = (availableHeight - 3 * 14) / 4;
      for (let i = 0; i < 4; i++) {
        slots.push({
          x: 22,
          y: headerHeight + i * (slotHeight + 14),
          w: slotWidth,
          h: slotHeight,
          radius: 6
        });
      }
    } else if (layout.id === '2x2-grid') {
      const gap = 16;
      const slotWidth = (baseWidth - 48 - gap) / 2;
      const slotHeight = (availableHeight - gap) / 2;
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          slots.push({
            x: 24 + c * (slotWidth + gap),
            y: headerHeight + r * (slotHeight + gap),
            w: slotWidth,
            h: slotHeight,
            radius: 6
          });
        }
      }
    } else if (layout.id === '6-cut-collage') {
      const gap = 14;
      const slotWidth = (baseWidth - 44 - gap) / 2;
      const slotHeight = (availableHeight - 2 * gap) / 3;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
          slots.push({
            x: 22 + c * (slotWidth + gap),
            y: headerHeight + r * (slotHeight + gap),
            w: slotWidth,
            h: slotHeight,
            radius: 6
          });
        }
      }
    } else if (layout.id === 'polaroid-single') {
      const slotWidth = baseWidth - 44;
      const slotHeight = availableHeight;
      slots.push({
        x: 22,
        y: headerHeight,
        w: slotWidth,
        h: slotHeight,
        radius: 6
      });
    }

    // 4. Render Photo Cards
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const photoSrc = photos && photos[i];

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = theme.borderColor || '#e2e8f0';
      ctx.lineWidth = 3;

      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(slot.x, slot.y, slot.w, slot.h, slot.radius);
      } else {
        ctx.rect(slot.x, slot.y, slot.w, slot.h);
      }
      ctx.fill();
      ctx.stroke();

      // Inner photo padding for authentic Polaroid white border & bottom chin (only on polaroid-single layout)
      const isPolaroidStyle = theme.polaroidStyle && layout.id === 'polaroid-single';
      const padX = isPolaroidStyle ? 6 : 0;
      const padTop = isPolaroidStyle ? 6 : 0;
      const padBottom = isPolaroidStyle ? 20 : 0;
      const innerX = slot.x + padX;
      const innerY = slot.y + padTop;
      const innerW = slot.w - 2 * padX;
      const innerH = slot.h - padTop - padBottom;

      if (photoSrc) {
        const img = await loadImage(photoSrc);
        if (img) {
          ctx.save();
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(innerX, innerY, innerW, innerH, isPolaroidStyle ? 3 : slot.radius);
          } else {
            ctx.rect(innerX, innerY, innerW, innerH);
          }
          ctx.clip();

          // Apply Canvas filter if any (and not none)
          if (filter && filter.id !== 'none' && filter.canvasFilter && filter.canvasFilter !== 'none') {
            ctx.filter = filter.canvasFilter;
          }

          const imgRatio = img.width / img.height;
          const slotRatio = innerW / innerH;
          let drawW = innerW;
          let drawH = innerH;
          let drawX = innerX;
          let drawY = innerY;

          const yPct = (photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50) / 100;

          if (imgRatio > slotRatio) {
            drawW = innerH * imgRatio;
            drawX = innerX - (drawW - innerW) / 2;
            drawY = innerY;
          } else {
            drawH = innerW / imgRatio;
            drawX = innerX;
            drawY = innerY - (drawH - innerH) * yPct;
          }

          ctx.drawImage(img, drawX, drawY, drawW, drawH);
          ctx.restore();
        }
      } else {
        // Draw empty slot placeholder
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(innerX, innerY, innerW, innerH, isPolaroidStyle ? 3 : slot.radius);
        } else {
          ctx.rect(innerX, innerY, innerW, innerH);
        }
        ctx.fill();

        const centerX = innerX + innerW / 2;
        const centerY = innerY + innerH / 2;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(centerX, centerY - 14, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = '22px system-ui, sans-serif';
        ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('📷', centerX, centerY - 14);

        ctx.font = 'bold 14px "Fredoka", sans-serif';
        ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
        ctx.fillText(`POSE ${i + 1}`, centerX, centerY + 30);
      }

      if (isPolaroidStyle) {
        // Draw delicate hand-drawn heart ♡ on Polaroid bottom chin
        ctx.font = '13px "Fredoka", sans-serif';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.textAlign = 'right';
        ctx.fillText('♡', slot.x + slot.w - 8, slot.y + slot.h - 5);
      }
    }

    // 5. Draw Footer
    if (theme.isCanvaFrame) {
      const ticketFooterImg = await loadImage('/frames/vintage_ticket_footer.png');
      const hasCaption = caption && caption.trim();
      const footerTop = baseHeight - footerHeight;
      if (ticketFooterImg) {
        const maxFH = hasCaption ? 62 : 82;
        const maxFW = baseWidth - 44;
        const ratio = ticketFooterImg.width / ticketFooterImg.height;
        let fH = maxFH;
        let fW = fH * ratio;
        if (fW > maxFW) {
          fW = maxFW;
          fH = fW / ratio;
        }
        if (hasCaption) {
          ctx.font = 'bold 18px "Fredoka", sans-serif';
          ctx.fillStyle = theme.textColor || '#2c1203';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(caption.trim(), baseWidth / 2, footerTop + 24);
          ctx.drawImage(ticketFooterImg, (baseWidth - fW) / 2, footerTop + 36, fW, fH);
        } else {
          const fY = footerTop + (footerHeight - fH) / 2;
          ctx.drawImage(ticketFooterImg, (baseWidth - fW) / 2, fY, fW, fH);
        }
      }
    } else {
      const footerCenterY = baseHeight - footerHeight / 2;
      const stationTitle = (caption || DEFAULT_STATION_CAPTION).trim();
      const dateStr = dateText || getStationDateStr();

      ctx.font = '700 17px "Gaegu", cursive';
      ctx.fillStyle = theme.textColor || '#333';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stationTitle, baseWidth / 2, footerCenterY - 18);

      // Draw authentic photobooth barcode
      const barTop = footerCenterY - 3;
      const barH = 14;
      const barW = 120;
      const barX = (baseWidth - barW) / 2;
      ctx.fillStyle = theme.textColor || '#333';
      ctx.globalAlpha = 0.75;
      const barPattern = [3, 2, 1.5, 2, 4, 2, 2, 2, 1, 2, 3, 3, 2, 3, 4, 3, 1, 3, 3, 2, 2, 3, 1.5, 2.5, 4, 3, 2, 2, 3, 2.5, 1, 3, 3.5, 2.5, 2, 3, 4, 3, 1.5, 2.5, 3, 3, 2, 3, 3.5, 2.5, 1, 3, 4, 3, 2, 3, 3, 2];
      let curX = barX;
      for (let b = 0; b < barPattern.length && curX < barX + barW; b += 2) {
        const bw = barPattern[b];
        const gap = barPattern[b + 1] || 2;
        ctx.fillRect(curX, barTop, bw, barH);
        curX += bw + gap;
      }
      ctx.globalAlpha = 1.0;

      // Serial & Date row
      ctx.font = '700 8.5px "Outfit", monospace';
      ctx.fillStyle = theme.textColor || '#666';
      ctx.globalAlpha = 0.65;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`NO. ${dateStr.replace(/\./g, '-')} • ${dateStr}`, baseWidth / 2, barTop + barH + 9);
      ctx.globalAlpha = 1.0;
    }

    ctx.restore();
  };

  await renderSingleStrip(0);

  if (isTwinVertical) {
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(baseWidth + 10, 20);
    ctx.lineTo(baseWidth + 10, baseHeight - 20);
    ctx.stroke();
    ctx.setLineDash([]);

    // Scissors label in center of cut line
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✂️', baseWidth + 10, baseHeight / 2);

    await renderSingleStrip(baseWidth + 20);
  }

  // 6. Draw User Stickers with mathematically mapped coordinates
  if (stickers && stickers.length > 0) {
    for (const stk of stickers) {
      const svgUrl = `data:image/svg+xml;utf8,${encodeURIComponent(stk.svg)}`;
      const stkImg = await loadImage(svgUrl);
      if (stkImg) {
        ctx.save();
        const exportX = stk.x * scaleFactorX;
        const exportY = stk.y * scaleFactorY;
        const exportSize = (stk.size || 70) * scaleFactorX;
        ctx.translate(exportX, exportY);
        ctx.rotate((stk.rotation || 0) * (Math.PI / 180));
        ctx.drawImage(stkImg, -exportSize / 2, -exportSize / 2, exportSize, exportSize);
        ctx.restore();
      }
    }
  }

  // 7. Draw User Doodles perfectly mapped
  if (doodleCanvas) {
    ctx.drawImage(doodleCanvas, 0, 0, totalWidth, totalHeight);
  }

  return canvas.toDataURL('image/png', 0.95);
}

export function dataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(',');
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(parts[1]);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function isMobileOrTabletDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isTouchMac = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return /Android|iPhone|iPad|iPod|Mobile|Tablet|WebView|FBAN|FBAV|Instagram|Line|MicroMessenger/i.test(ua) || isTouchMac;
}

export function canShareImageFiles() {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function' || typeof File === 'undefined') {
    return false;
  }
  if (typeof navigator.canShare !== 'function') {
    return true;
  }
  try {
    const testFile = new File([new Uint8Array(1)], 'test.png', { type: 'image/png' });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export async function shareDataUrlAsFile(dataUrl, filename = 'thorthub-photobooth.png') {
  const blob = dataUrlToBlob(dataUrl);
  const file = new File([blob], filename, { type: blob.type || 'image/png' });
  await navigator.share({
    files: [file],
    title: 'Thort Hub Photo Strip'
  });
}

export function downloadDataUrl(dataUrl, filename = 'thorthub-photobooth.png') {
  try {
    // Convert large base64 data URLs into a Blob URL so mobile browsers never drop the download
    const blob = dataUrlToBlob(dataUrl);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Keep URL alive long enough for mobile download managers to finish reading
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return true;
  } catch (err) {
    console.warn('Blob download fallback:', err);
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return false;
  }
}

export function downloadVideoBlob(blob, filename = 'thorthub-bts-moment.webm') {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
