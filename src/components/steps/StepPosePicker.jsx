import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Shuffle,
  Image as ImageIcon,
  RefreshCw,
  Palette,
  Crop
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
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  useEffect(() => {
    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
            <span className="side-theme-pill">{currentLayout.name}</span>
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
          </div>
        </div>
      </div>
    </div>
  );
}
