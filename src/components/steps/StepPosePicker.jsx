import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Shuffle,
  Image as ImageIcon,
  RefreshCw,
  Palette,
  Crop,
  Maximize2,
  Eye,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { playPop } from '../../utils/audio';
import { LAYOUTS } from '../../data/themes';
import PhotoStripPreview from '../editor/PhotoStripPreview';
import { DEFAULT_STATION_CAPTION, getStationDateStr } from '../../utils/date';
import { useLanguage } from '../../utils/languageContext';

export default function StepPosePicker({
  allCapturedPhotos = [],
  currentLayout,
  setCurrentLayout,
  selectedIndices = [0, 1, 2, 3],
  displayPhotos = [],
  onToggleSelectPhoto,
  onAutoSelectBest,
  onShuffleSelection,
  currentTheme,
  isTwin = false,
  currentFilter,
  caption = DEFAULT_STATION_CAPTION,
  dateText = getStationDateStr(),
  onProceedToEditor,
  onRetakePhotos,
  photoOffsets = [],
  onUpdatePhotoOffset,
  onCropPhoto
}) {
  const { t } = useLanguage();
  const [targetedSlot, setTargetedSlot] = useState(0);
  const [previewPhotoIndex, setPreviewPhotoIndex] = useState(null);
  const [showFullPageStrip, setShowFullPageStrip] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  useEffect(() => {
    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (previewPhotoIndex === null && !showFullPageStrip) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewPhotoIndex(null);
        setShowFullPageStrip(false);
      } else if (previewPhotoIndex !== null && allCapturedPhotos.length > 1) {
        if (e.key === 'ArrowRight') {
          setPreviewPhotoIndex((prev) => (prev + 1) % allCapturedPhotos.length);
        } else if (e.key === 'ArrowLeft') {
          setPreviewPhotoIndex((prev) => (prev - 1 + allCapturedPhotos.length) % allCapturedPhotos.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewPhotoIndex, showFullPageStrip, allCapturedPhotos.length]);

  const responsiveCurationHeight = Math.max(460, Math.min(640, viewportHeight - 280));

  return (
    <div className="step-layout-select-wrapper step-pose-picker-wrapper">
      {/* Step Header */}
      <div className="wizard-step-banner">
        <div className="wizard-step-tag">Step 3 of 4 • Pick & Arrange Poses</div>
        <h2>Pick Your Favorite {currentLayout.slots} Poses For Your Strip</h2>
        <p>
          You took {allCapturedPhotos.length} shots in the booth. Tap any slot in the strip, then tap a photo below to place or swap it.
        </p>
      </div>

      <div className="poses-selection-layout">
        {/* Left: Main Photo Curation Panel */}
        <div className="photo-curation-main-panel">
          <div className="curation-intro-banner">
            <div className="intro-text-side">
              <div className="intro-badge-pill">
                <span>Selected: {selectedIndices.length} of {currentLayout.slots} Slots Filled</span>
              </div>
              <h3>Review All {allCapturedPhotos.length} Shots</h3>
            </div>

            {/* Quick Format Switcher */}
            {setCurrentLayout && LAYOUTS.length > 1 && (
              <div className="curation-quick-layouts">
                <span className="quick-lyt-label">Format:</span>
                <div className="quick-lyt-pills">
                  {LAYOUTS.map((lyt) => (
                    <button
                      key={lyt.id}
                      className={`quick-lyt-btn ${currentLayout.id === lyt.id ? 'active' : ''}`}
                      onClick={() => {
                        playPop();
                        setCurrentLayout(lyt);
                      }}
                    >
                      <span>{lyt.name}</span>
                      <span className="slot-count-tag">({lyt.slots})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Target Slot Selector Strip */}
          <div className="slots-preview-strip-bar">
            <div className="slots-strip-header">
              <span className="strip-header-label">
                Active Target Slot (Tap a slot to select, then click any photo below to fill it):
              </span>
              <div className="slots-quick-actions">
                <button
                  className="quick-helper-btn"
                  onClick={onAutoSelectBest}
                >
                  <span>{t('step3.autoSelect', { count: currentLayout.slots })}</span>
                </button>
                <button
                  className="quick-helper-btn"
                  onClick={onShuffleSelection}
                >
                  <Shuffle size={13} />
                  <span>{t('step3.shuffle')}</span>
                </button>
              </div>
            </div>

            <div className="slots-pill-row">
              {Array.from({ length: currentLayout.slots }).map((_, slotIdx) => {
                const photoIdx = selectedIndices[slotIdx];
                const hasPhoto = photoIdx !== undefined && allCapturedPhotos[photoIdx];
                const isTarget = targetedSlot === slotIdx;

                return (
                  <div
                    key={slotIdx}
                    className={`slot-target-pill ${isTarget ? 'is-target' : ''} ${hasPhoto ? 'filled' : 'empty'}`}
                    onClick={() => {
                      playPop();
                      setTargetedSlot(slotIdx);
                    }}
                  >
                    <div className="slot-pill-thumb">
                      {hasPhoto ? (
                        <img src={allCapturedPhotos[photoIdx]} alt={`Slot ${slotIdx + 1}`} />
                      ) : (
                        <ImageIcon size={18} />
                      )}
                    </div>
                    <div className="slot-pill-meta">
                      <span className="slot-pill-title">{t('common.slot', { slot: slotIdx + 1 })}</span>
                      <span className="slot-pill-sub">
                        {hasPhoto ? t('step3.poseNum', { num: photoIdx + 1 }) : t('step3.tapToFill')}
                      </span>
                    </div>
                    {isTarget && <span className="target-indicator-dot" />}
                  </div>
                );
              })}
            </div>

            {/* Vertical Framing / Pan Control for Active Slot */}
            <div className="slot-framing-adjust-box">
              <div className="framing-header">
                <span className="framing-label">
                  {t('step3.adjustCrop', { slot: targetedSlot + 1 })}
                </span>
                <div className="quick-crop-presets">
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 20)}
                  >
                    {t('common.top')}
                  </button>
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 50)}
                  >
                    {t('common.center')}
                  </button>
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 80)}
                  >
                    {t('common.bottom')}
                  </button>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={photoOffsets[targetedSlot] !== undefined ? photoOffsets[targetedSlot] : 50}
                onChange={(e) => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, Number(e.target.value))}
                className="cute-range-slider framing-slider"
              />
            </div>
          </div>

          {/* 8-Photo Gallery Grid */}
          <div className="all-captured-photos-section">
            <div className="section-title-row">
              <h4>{t('step3.allShots', { count: allCapturedPhotos.length })}</h4>
              <span className="section-tip-badge">
                {t('step3.currentlyFilling', { slot: targetedSlot + 1 })}
              </span>
            </div>

            <div className="captured-shots-grid">
              {allCapturedPhotos.map((photoSrc, idx) => {
                const slotIndex = selectedIndices.indexOf(idx);
                const isSelected = slotIndex !== -1;

                return (
                  <div
                    key={idx}
                    className={`shot-card-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      onToggleSelectPhoto(idx, targetedSlot);
                      // Auto-advance targeted slot to next slot
                      setTargetedSlot((prev) => (prev + 1) % currentLayout.slots);
                    }}
                  >
                    <div className="shot-img-container">
                      <img
                        src={photoSrc}
                        alt={`Shot pose ${idx + 1}`}
                        className="shot-thumbnail-img"
                        style={{ filter: currentFilter?.cssFilter || 'none' }}
                      />
                      <span className="shot-number-tag">{t('step3.shotNum', { num: idx + 1 })}</span>

                      <button
                        type="button"
                        className="shot-preview-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          playPop();
                          setPreviewPhotoIndex(idx);
                        }}
                        title="Preview full size"
                      >
                        <Eye size={12} />
                        <span>Preview</span>
                      </button>

                      {onCropPhoto && (
                        <button
                          type="button"
                          className="shot-crop-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCropPhoto(idx);
                          }}
                          title={t('common.crop')}
                        >
                          <Crop size={12} />
                          <span>{t('common.crop')}</span>
                        </button>
                      )}

                      {isSelected && (
                        <div className="shot-assigned-badge">
                          <CheckCircle2 size={15} />
                          <span>{t('common.slot', { slot: slotIndex + 1 })}</span>
                        </div>
                      )}

                      {!isSelected && (
                        <div className="shot-hover-overlay">
                          <span>{t('step3.placeInSlot', { slot: targetedSlot + 1 })}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Actions Row */}
          <div className="curation-bottom-actions">
            <button className="secondary-curation-btn" onClick={onRetakePhotos}>
              <RefreshCw size={16} />
              <span>{t('step3.retakeBooth')}</span>
            </button>

            <button className="primary-curation-proceed-btn" onClick={onProceedToEditor}>
              <Palette size={18} />
              <span>{t('step3.nextDecorate')}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Layout Preview */}
        <div className="photo-curation-side-preview">
          <div className="side-preview-header">
            <div className="side-preview-title-block">
              <span className="side-preview-step-badge">
                <Sparkles size={13} /> {t('step3.liveStripPreview')}
              </span>
              <h4>{currentTheme.name}</h4>
              <span className="side-preview-slot-indicator">
                {t('step3.targetingSlot', { slot: targetedSlot + 1, total: currentLayout.slots })}
              </span>
            </div>
            <div className="side-preview-header-right">
              <span className="side-theme-pill">{currentLayout.name}</span>
              <button
                type="button"
                className="full-page-preview-toggle-btn"
                onClick={() => {
                  playPop();
                  setShowFullPageStrip(true);
                }}
                title="Preview full strip"
              >
                <Maximize2 size={14} />
              </button>
            </div>
          </div>

          <div className="photo-curation-stage-wrapper">
            <PhotoStripPreview
              photos={displayPhotos}
              theme={currentTheme}
              layout={currentLayout}
              isTwin={isTwin}
              activeFilter={currentFilter}
              onSlotClick={(slotIdx) => {
                playPop();
                setTargetedSlot(slotIdx);
              }}
              activeSlotIndex={targetedSlot}
              caption={caption}
              dateText={dateText}
              photoOffsets={photoOffsets}
              maxHeight={responsiveCurationHeight}
              maxWidth={560}
            />
          </div>

          <div className="side-preview-actions">
            <button className="big-proceed-btn choose-poses-forward-btn" onClick={onProceedToEditor}>
              <Sparkles size={18} />
              <span>Next: Decorate & Export Strip (Step 4) →</span>
            </button>
            <button
              type="button"
              className="secondary-upload-btn-card side-preview-fullsize-btn"
              onClick={() => {
                playPop();
                setShowFullPageStrip(true);
              }}
            >
              <Maximize2 size={16} />
              <span>Preview Strip Full Size</span>
            </button>
          </div>
        </div>
      </div>

      {/* Individual Shot Full-Size Preview Modal */}
      {previewPhotoIndex !== null && allCapturedPhotos[previewPhotoIndex] && (
        <div
          className="full-page-preview-backdrop"
          onClick={() => setPreviewPhotoIndex(null)}
        >
          <div
            className="full-page-preview-dialog shot-fullsize-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="full-page-header">
              <div className="full-page-title-box">
                <span className="full-page-badge">
                  SHOT #{previewPhotoIndex + 1} OF {allCapturedPhotos.length}
                </span>
                <h3>Full Size Photo Preview</h3>
                <span className="full-page-scale-tag">
                  {selectedIndices.indexOf(previewPhotoIndex) !== -1
                    ? `Currently assigned to Slot ${selectedIndices.indexOf(previewPhotoIndex) + 1}`
                    : `Click below to place in Slot ${targetedSlot + 1}`}
                </span>
              </div>
              <button
                type="button"
                className="full-page-close-btn"
                onClick={() => setPreviewPhotoIndex(null)}
                title="Close Preview (Esc)"
              >
                <X size={20} />
              </button>
            </div>

            <div className="shot-fullsize-viewer">
              {allCapturedPhotos.length > 1 && (
                <button
                  type="button"
                  className="shot-fullsize-nav-btn prev"
                  onClick={() =>
                    setPreviewPhotoIndex(
                      (prev) => (prev - 1 + allCapturedPhotos.length) % allCapturedPhotos.length
                    )
                  }
                  title="Previous Shot (←)"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                src={allCapturedPhotos[previewPhotoIndex]}
                alt={`Full size shot ${previewPhotoIndex + 1}`}
                className="shot-fullsize-img"
                style={{ filter: currentFilter?.cssFilter || 'none' }}
              />

              {allCapturedPhotos.length > 1 && (
                <button
                  type="button"
                  className="shot-fullsize-nav-btn next"
                  onClick={() =>
                    setPreviewPhotoIndex((prev) => (prev + 1) % allCapturedPhotos.length)
                  }
                  title="Next Shot (→)"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            <div className="full-page-action-footer">
              <button
                type="button"
                className="full-page-action-btn primary"
                onClick={() => {
                  onToggleSelectPhoto(previewPhotoIndex, targetedSlot);
                  setTargetedSlot((prev) => (prev + 1) % currentLayout.slots);
                  setPreviewPhotoIndex(null);
                }}
              >
                <CheckCircle2 size={18} />
                <span>{t('step3.placeInSlot', { slot: targetedSlot + 1 })}</span>
              </button>
              {onCropPhoto && (
                <button
                  type="button"
                  className="full-page-action-btn secondary"
                  onClick={() => {
                    const idx = previewPhotoIndex;
                    setPreviewPhotoIndex(null);
                    onCropPhoto(idx);
                  }}
                >
                  <Crop size={18} />
                  <span>{t('common.crop')}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Page Strip Preview Modal */}
      {showFullPageStrip && (
        <div
          className="full-page-preview-backdrop"
          onClick={() => setShowFullPageStrip(false)}
        >
          <div
            className="full-page-preview-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="full-page-header">
              <div className="full-page-title-box">
                <span className="full-page-badge">
                  {currentLayout.name.toUpperCase()} • {currentLayout.slots} POSES
                </span>
                <h3>{currentTheme.name} Strip Preview</h3>
              </div>
              <button
                type="button"
                className="full-page-close-btn"
                onClick={() => setShowFullPageStrip(false)}
                title="Close Preview (Esc)"
              >
                <X size={20} />
              </button>
            </div>

            <div className="full-page-preview-canvas-wrap">
              <PhotoStripPreview
                photos={displayPhotos}
                theme={currentTheme}
                layout={currentLayout}
                isTwin={isTwin}
                activeFilter={currentFilter}
                caption={caption}
                dateText={dateText}
                photoOffsets={photoOffsets}
                maxHeight={700}
                maxWidth={560}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
