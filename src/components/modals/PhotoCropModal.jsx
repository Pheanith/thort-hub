import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Crop, X, ZoomIn, ZoomOut, RotateCcw, Check, SkipForward } from 'lucide-react';
import { playPop } from '../../utils/audio';
import { useLanguage } from '../../utils/languageContext';

export default function PhotoCropModal({
  isOpen,
  photoSrc,
  aspectRatio = 4 / 3,
  title,
  batchProgress = null, // { current: 1, total: 4 }
  onApplyCrop,
  onUseAutoCrop,
  onSkipAll = null,
  onClose
}) {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const [imgMeta, setImgMeta] = useState(null); // { width, height }
  const [boxSize, setBoxSize] = useState({ width: 320, height: 240 });
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef(null);

  // Compute comfortable crop viewport size matching the exact frame slot aspect ratio
  useEffect(() => {
    if (!isOpen) return;
    const updateBox = () => {
      const maxW = Math.min(360, window.innerWidth - 64);
      const maxH = Math.min(340, window.innerHeight * 0.44);
      let w = maxW;
      let h = w / aspectRatio;
      if (h > maxH) {
        h = maxH;
        w = h * aspectRatio;
      }
      setBoxSize({ width: Math.round(w), height: Math.round(h) });
    };
    updateBox();
    window.addEventListener('resize', updateBox);
    return () => window.removeEventListener('resize', updateBox);
  }, [isOpen, aspectRatio]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Compute rendered image size so it always covers the crop box at zoom = 1
  const getCoverSize = useCallback(
    (currentZoom) => {
      if (!imgMeta) return { w: boxSize.width, h: boxSize.height };
      const imgRatio = imgMeta.width / imgMeta.height;
      const boxRatio = boxSize.width / boxSize.height;
      let baseW;
      let baseH;
      if (imgRatio > boxRatio) {
        baseH = boxSize.height;
        baseW = baseH * imgRatio;
      } else {
        baseW = boxSize.width;
        baseH = baseW / imgRatio;
      }
      return { w: baseW * currentZoom, h: baseH * currentZoom };
    },
    [imgMeta, boxSize]
  );

  const clampOffset = useCallback(
    (x, y, currentZoom) => {
      const { w, h } = getCoverSize(currentZoom);
      const maxX = Math.max(0, (w - boxSize.width) / 2);
      const maxY = Math.max(0, (h - boxSize.height) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, x)),
        y: Math.max(-maxY, Math.min(maxY, y))
      };
    },
    [getCoverSize, boxSize]
  );

  const handleImageLoad = (e) => {
    const img = e.currentTarget;
    setImgMeta({ width: img.naturalWidth, height: img.naturalHeight });
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset(clampOffset(dragRef.current.origX + dx, dragRef.current.origY + dy, zoom));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleZoomChange = (nextZoom) => {
    const clampedZoom = Math.max(1, Math.min(3, nextZoom));
    setZoom(clampedZoom);
    setOffset((prev) => clampOffset(prev.x, prev.y, clampedZoom));
  };

  const handleReset = () => {
    playPop();
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleConfirmCrop = () => {
    if (!photoSrc || !imgMeta) {
      onApplyCrop(photoSrc);
      return;
    }
    playPop();

    const img = new Image();
    img.onload = () => {
      const { w: renderedW, h: renderedH } = getCoverSize(zoom);
      // Map crop box back to source image pixel coordinates
      const imgLeftInBox = (boxSize.width - renderedW) / 2 + offset.x;
      const imgTopInBox = (boxSize.height - renderedH) / 2 + offset.y;

      const scaleToNaturalX = imgMeta.width / renderedW;
      const scaleToNaturalY = imgMeta.height / renderedH;

      const srcX = Math.max(0, -imgLeftInBox * scaleToNaturalX);
      const srcY = Math.max(0, -imgTopInBox * scaleToNaturalY);
      const srcW = Math.min(imgMeta.width - srcX, boxSize.width * scaleToNaturalX);
      const srcH = Math.min(imgMeta.height - srcY, boxSize.height * scaleToNaturalY);

      const outW = 1200;
      const outH = Math.round(outW / aspectRatio);
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, outW, outH);

      onApplyCrop(canvas.toDataURL('image/jpeg', 0.92));
    };
    img.src = photoSrc;
  };

  if (!isOpen || !photoSrc) return null;

  const { w: drawW, h: drawH } = getCoverSize(zoom);

  return (
    <div
      className="coffee-qr-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="crop-modal-title"
    >
      <div
        className="photo-crop-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="coffee-qr-close-btn"
          onClick={onClose}
          aria-label="Close crop tool"
        >
          <X size={18} />
        </button>

        <div className="photo-crop-header">
          <div className="photo-crop-title-row">
            <Crop size={18} className="photo-crop-icon" />
            <h3 id="crop-modal-title">{title || t('crop.defaultTitle')}</h3>
            {batchProgress && (
              <span className="photo-crop-batch-pill">
                {batchProgress.current} / {batchProgress.total}
              </span>
            )}
          </div>
          <p>{t('crop.subtitle')}</p>
        </div>

        {/* Interactive Drag-to-Pan Crop Stage */}
        <div className="photo-crop-stage-wrap">
          <div
            ref={containerRef}
            className="photo-crop-viewport"
            style={{ width: `${boxSize.width}px`, height: `${boxSize.height}px` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <img
              key={photoSrc.slice(0, 64)}
              src={photoSrc}
              alt="Crop preview"
              className="photo-crop-source-img"
              onLoad={handleImageLoad}
              draggable={false}
              style={{
                width: `${drawW}px`,
                height: `${drawH}px`,
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`
              }}
            />

            {/* Rule-of-thirds grid overlay */}
            <div className="photo-crop-grid-overlay" aria-hidden="true">
              <span className="crop-grid-v v1" />
              <span className="crop-grid-v v2" />
              <span className="crop-grid-h h1" />
              <span className="crop-grid-h h2" />
            </div>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="photo-crop-zoom-row">
          <button
            type="button"
            className="crop-zoom-step-btn"
            onClick={() => handleZoomChange(zoom - 0.15)}
            aria-label="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
          <input
            type="range"
            min="1"
            max="3"
            step="0.02"
            value={zoom}
            onChange={(e) => handleZoomChange(Number(e.target.value))}
            className="cute-range-slider crop-zoom-slider"
            aria-label="Crop zoom level"
          />
          <button
            type="button"
            className="crop-zoom-step-btn"
            onClick={() => handleZoomChange(zoom + 0.15)}
            aria-label="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            className="crop-reset-btn"
            onClick={handleReset}
            title="Reset zoom & position"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="photo-crop-actions">
          <button
            type="button"
            className="photo-crop-btn secondary"
            onClick={() => {
              playPop();
              onUseAutoCrop();
            }}
          >
            <span>{t('crop.useAuto')}</span>
          </button>

          <button
            type="button"
            className="photo-crop-btn primary"
            onClick={handleConfirmCrop}
          >
            <Check size={16} />
            <span>{batchProgress && batchProgress.current < batchProgress.total ? t('crop.applyNext') : t('crop.apply')}</span>
          </button>
        </div>

        {onSkipAll && batchProgress && batchProgress.current < batchProgress.total && (
          <button
            type="button"
            className="photo-crop-skip-all-btn"
            onClick={() => {
              playPop();
              onSkipAll();
            }}
          >
            <SkipForward size={13} />
            <span>{t('crop.skipRemaining', { count: batchProgress.total - batchProgress.current + 1 })}</span>
          </button>
        )}
      </div>
    </div>
  );
}
