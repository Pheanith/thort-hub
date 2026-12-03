import React, { useState } from 'react';
import {
  Layout as LayoutIcon,
  Sparkles,
  Sticker,
  PenTool,
  Download,
  Video,
  Save,
  RotateCcw,
  Camera,
  Trash2,
  Check,
  X,
  ArrowLeft,
  Shuffle,
  Undo2,
  Crop
} from 'lucide-react';
import { THEMES, LAYOUTS } from '../../data/themes';
import { FILTERS } from '../../data/filters';
import { STICKERS, STICKER_CATEGORIES } from '../../data/stickers';
import { playPop } from '../../utils/audio';

export default function EditorControls({
  currentTheme: _currentTheme,
  setCurrentTheme,
  currentLayout,
  setCurrentLayout,
  isTwin: _isTwin,
  setIsTwin,
  currentFilter,
  setCurrentFilter,
  allCapturedPhotos = [],
  selectedIndices = [0, 1, 2, 3],
  onToggleSelectPhoto,
  onAutoSelectBest,
  onShuffleSelection,
  onAddSticker,
  stickersCount,
  onClearStickers,
  isDoodleActive,
  setIsDoodleActive,
  doodleColor,
  setDoodleColor,
  doodleSize,
  setDoodleSize,
  onClearDoodles,
  onUndoDoodle,
  onExportPng,
  onExportVideo,
  hasVideo,
  onSaveToMemory,
  onRetakePhotos,
  onBackToPoses,
  onBackToLayoutSelect,
  isExporting,
  photoOffsets = [],
  onUpdatePhotoOffset,
  onCropPhoto,
  onResetPhotoCrop,
  targetedSlot = 0,
  setTargetedSlot = () => {}
}) {
  const [activeTab, setActiveTab] = useState(LAYOUTS.length > 1 ? 'frames' : 'filters');
  const [stickerCat, setStickerCat] = useState('all');

  const filteredStickers =
    stickerCat === 'all'
      ? STICKERS
      : STICKERS.filter((s) => s.category === stickerCat);

  const DOODLE_COLORS = ['#0ea5e9', '#38bdf8', '#0284c7', '#52b788', '#f59e0b', '#a855f7', '#ffffff', '#111827'];

  // Easy filter reset helper
  const handleResetFilter = () => {
    playPop();
    const noneFilter = FILTERS.find((f) => f.id === 'none') || FILTERS[0];
    setCurrentFilter(noneFilter);
  };

  const hasFilterApplied = currentFilter && currentFilter.id !== 'none' && currentFilter.cssFilter !== 'none';

  return (
    <aside className="editor-controls-sidebar">
      {/* Step Banner */}
      <div className="editor-sidebar-step-header">
        <span className="step-badge-pill">Step 4 of 4</span>
        <span className="step-title-txt">Decorate & Export</span>
      </div>

      {/* Navigation Pills for Editing Tools */}
      <div className="editor-tab-nav">
        {LAYOUTS.length > 1 && (
          <button
            className={`control-tab-btn ${activeTab === 'frames' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setActiveTab('frames');
            }}
          >
            <LayoutIcon size={16} />
            <span>Frames</span>
          </button>
        )}
        <button
          className={`control-tab-btn ${activeTab === 'filters' ? 'active' : ''}`}
          onClick={() => {
            playPop();
            setActiveTab('filters');
          }}
        >
          <Sparkles size={16} />
          <span>Filters</span>
          {hasFilterApplied && <span className="active-dot-pip" />}
        </button>
        <button
          className={`control-tab-btn ${activeTab === 'crop' ? 'active' : ''}`}
          onClick={() => {
            playPop();
            setActiveTab('crop');
          }}
        >
          <Crop size={16} />
          <span>Crop</span>
        </button>
        <button
          className={`control-tab-btn ${activeTab === 'stickers' ? 'active' : ''}`}
          onClick={() => {
            playPop();
            setActiveTab('stickers');
          }}
        >
          <Sticker size={16} />
          <span>Stickers</span>
        </button>
        <button
          className={`control-tab-btn ${activeTab === 'doodle' ? 'active' : ''}`}
          onClick={() => {
            playPop();
            setActiveTab('doodle');
          }}
        >
          <PenTool size={16} />
          <span>Doodle</span>
        </button>
        <button
          className={`control-tab-btn ${activeTab === 'photos' ? 'active' : ''}`}
          onClick={() => {
            playPop();
            setActiveTab('photos');
          }}
        >
          <Camera size={16} />
          <span>Swap Shots</span>
        </button>
      </div>

      {/* Panel Contents */}
      <div className="editor-panel-scroll-area">
        {/* ================= 1. FILTERS TAB ================= */}
        {activeTab === 'filters' && (
          <div className="tool-section">
            <div className="section-header-row">
              <h4>Photo Aesthetic Filters</h4>
              {hasFilterApplied && (
                <button className="clear-link-btn" onClick={handleResetFilter}>
                  <RotateCcw size={13} /> Reset to Original
                </button>
              )}
            </div>

            {hasFilterApplied ? (
              <div className="filter-active-notice">
                <span>Active: <strong>{currentFilter.name}</strong></span>
                <button className="remove-filter-btn" onClick={handleResetFilter}>
                  <X size={14} /> Remove Filter
                </button>
              </div>
            ) : (
              <div className="filter-original-notice">
                <span>Original Camera Colors (No Filter)</span>
              </div>
            )}

            <div className="filters-vertical-list">
              {FILTERS.map((flt) => {
                const isSelected = currentFilter.id === flt.id;
                return (
                  <button
                    key={flt.id}
                    className={`filter-selector-card ${isSelected ? 'selected' : ''} ${flt.isNone ? 'none-card' : ''}`}
                    onClick={() => {
                      playPop();
                      setCurrentFilter(flt);
                    }}
                  >
                    <span className="filter-color-dot" style={{ background: flt.badgeColor }} />
                    <div className="filter-info-group">
                      <span className="filter-title">
                        {flt.name} {flt.isNone ? '(Default)' : ''}
                      </span>
                      <span className="filter-sub">{flt.subtitle}</span>
                    </div>
                    {isSelected && <Check size={18} className="filter-check" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 2. CROP & FRAMING TAB ================= */}
        {activeTab === 'crop' && (
          <div className="tool-section editor-crop-section">
            <div className="section-header-row">
              <h4>Crop &amp; Frame Photos</h4>
              <span className="crop-default-badge">Auto-Crop Default</span>
            </div>
            <p className="tool-hint-text">
              Photos auto-crop to fit each slot by default. Pick any slot below to manually pan, zoom, and crop it yourself.
            </p>

            {/* Slot Selector Row */}
            <div className="editor-slots-row">
              {Array.from({ length: currentLayout.slots }).map((_, slotIdx) => {
                const photoIdx = selectedIndices && selectedIndices[slotIdx];
                const hasPhoto = photoIdx !== undefined && allCapturedPhotos && allCapturedPhotos[photoIdx];
                const isTarget = targetedSlot === slotIdx;

                return (
                  <div
                    key={slotIdx}
                    className={`editor-slot-pill ${isTarget ? 'active-target' : ''}`}
                    onClick={() => {
                      playPop();
                      setTargetedSlot(slotIdx);
                    }}
                  >
                    <div className="editor-slot-thumb">
                      {hasPhoto ? (
                        <img src={allCapturedPhotos[photoIdx]} alt={`Slot ${slotIdx + 1}`} />
                      ) : (
                        <span>{slotIdx + 1}</span>
                      )}
                    </div>
                    <span className="editor-slot-label">Slot {slotIdx + 1}</span>
                    {isTarget && <span className="slot-target-pip" />}
                  </div>
                );
              })}
            </div>

            {/* Manual Crop & Reset Actions for Targeted Slot */}
            {(() => {
              const targetPhotoIdx =
                selectedIndices && selectedIndices[targetedSlot] !== undefined
                  ? selectedIndices[targetedSlot]
                  : targetedSlot;
              const hasTargetPhoto = !!(allCapturedPhotos && allCapturedPhotos[targetPhotoIdx]);

              return (
                <div className="editor-crop-actions-card">
                  <button
                    type="button"
                    className="editor-open-crop-btn"
                    disabled={!hasTargetPhoto}
                    onClick={() => onCropPhoto && onCropPhoto(targetPhotoIdx, targetedSlot)}
                  >
                    <Crop size={16} />
                    <span>Manual Crop Slot {targetedSlot + 1}</span>
                  </button>

                  <button
                    type="button"
                    className="editor-reset-crop-btn"
                    disabled={!hasTargetPhoto}
                    onClick={() => onResetPhotoCrop && onResetPhotoCrop(targetPhotoIdx, targetedSlot)}
                  >
                    <RotateCcw size={14} />
                    <span>Reset to Auto-Crop</span>
                  </button>
                </div>
              );
            })()}

            {/* Quick Vertical Framing Slider */}
            <div className="slot-framing-adjust-box editor-framing-box">
              <div className="framing-header">
                <span className="framing-label">
                  Quick Vertical Shift (Slot {targetedSlot + 1}):
                </span>
                <div className="quick-crop-presets">
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 20)}
                  >
                    Top
                  </button>
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 50)}
                  >
                    Center
                  </button>
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 80)}
                  >
                    Bottom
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
        )}

        {/* ================= 3. STICKERS TAB ================= */}
        {activeTab === 'stickers' && (
          <div className="tool-section">
            <div className="section-header-row">
              <h4>Cute Anime & Character Stickers</h4>
              {stickersCount > 0 && (
                <button className="clear-link-btn" onClick={onClearStickers}>
                  <Trash2 size={13} /> Clear ({stickersCount})
                </button>
              )}
            </div>

            <div className="theme-category-pills">
              {STICKER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-pill ${stickerCat === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    setStickerCat(cat.id);
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            <div className="stickers-picker-grid">
              {filteredStickers.map((stk) => (
                <button
                  key={stk.id}
                  className="sticker-palette-item"
                  onClick={() => {
                    playPop();
                    onAddSticker(stk);
                  }}
                  title={`Add ${stk.name} sticker`}
                >
                  <div
                    className="sticker-mini-preview"
                    dangerouslySetInnerHTML={{ __html: stk.svg }}
                  />
                  <span className="sticker-item-name">{stk.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= 3. DOODLE TAB ================= */}
        {activeTab === 'doodle' && (
          <div className="tool-section">
            <div className="section-header-row">
              <h4>Hand-Drawn Pen Doodles</h4>
              <div className="doodle-header-actions">
                <button
                  className="clear-link-btn undo-btn"
                  onClick={onUndoDoodle}
                  title="Undo last stroke"
                >
                  <Undo2 size={13} /> Undo
                </button>
                <button className="clear-link-btn" onClick={onClearDoodles} title="Clear all drawings">
                  <Trash2 size={13} /> Clear
                </button>
              </div>
            </div>

            <div className="doodle-toggle-box">
              <label className="cute-checkbox-label">
                <input
                  type="checkbox"
                  checked={isDoodleActive}
                  onChange={(e) => {
                    playPop();
                    setIsDoodleActive(e.target.checked);
                  }}
                />
                <span>Enable Drawing Pen</span>
              </label>
              <span className="doodle-status-hint">
                {isDoodleActive ? 'Drawing active: drag on the strip to draw' : 'Drawing disabled'}
              </span>
            </div>

            <div className="color-palette-group">
              <span className="control-label">Brush Color</span>
              <div className="colors-row">
                {DOODLE_COLORS.map((c) => (
                  <button
                    key={c}
                    className={`palette-swatch ${doodleColor === c ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => {
                      playPop();
                      setDoodleColor(c);
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="brush-size-group">
              <span className="control-label">Brush Size ({doodleSize}px)</span>
              <input
                type="range"
                min="2"
                max="16"
                value={doodleSize}
                onChange={(e) => setDoodleSize(Number(e.target.value))}
                className="cute-range-slider"
              />
            </div>
          </div>
        )}

        {/* ================= 4. POSES TAB ================= */}
        {activeTab === 'photos' && (
          <div className="tool-section editor-photos-section">
            <div className="section-header-row">
              <h4>Swap & Pick Poses ({selectedIndices?.length || 0}/{currentLayout.slots})</h4>
            </div>
            <p className="tool-hint-text">
              Select a frame slot, then tap any of your {allCapturedPhotos.length} shots to swap it in!
            </p>

            {/* Target Slot Pills Row */}
            <div className="editor-slots-row">
              {Array.from({ length: currentLayout.slots }).map((_, slotIdx) => {
                const photoIdx = selectedIndices && selectedIndices[slotIdx];
                const hasPhoto = photoIdx !== undefined && allCapturedPhotos && allCapturedPhotos[photoIdx];
                const isTarget = targetedSlot === slotIdx;

                return (
                  <div
                    key={slotIdx}
                    className={`editor-slot-pill ${isTarget ? 'active-target' : ''}`}
                    onClick={() => {
                      playPop();
                      setTargetedSlot(slotIdx);
                    }}
                  >
                    <div className="editor-slot-thumb">
                      {hasPhoto ? (
                        <img src={allCapturedPhotos[photoIdx]} alt={`Slot ${slotIdx + 1}`} />
                      ) : (
                        <span>{slotIdx + 1}</span>
                      )}
                    </div>
                    <span className="editor-slot-label">Slot {slotIdx + 1}</span>
                    {isTarget && <span className="slot-target-pip" />}
                  </div>
                );
              })}
            </div>

            {/* Vertical Framing Slider */}
            <div className="slot-framing-adjust-box editor-framing-box">
              <div className="framing-header">
                <span className="framing-label">
                  ↔️ Adjust Vertical Crop for Slot {targetedSlot + 1}:
                </span>
                <div className="quick-crop-presets">
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 20)}
                  >
                    Top
                  </button>
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 50)}
                  >
                    Center
                  </button>
                  <button
                    type="button"
                    className="crop-preset-btn"
                    onClick={() => onUpdatePhotoOffset && onUpdatePhotoOffset(targetedSlot, 80)}
                  >
                    Bottom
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

            {/* 8-Photo Grid */}
            <div className="editor-poses-grid">
              {allCapturedPhotos && allCapturedPhotos.map((photoSrc, idx) => {
                const slotIndex = selectedIndices ? selectedIndices.indexOf(idx) : -1;
                const isSelected = slotIndex !== -1;

                return (
                  <div
                    key={idx}
                    className={`editor-pose-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      if (onToggleSelectPhoto) {
                        onToggleSelectPhoto(idx, targetedSlot);
                        setTargetedSlot((prev) => (prev + 1) % currentLayout.slots);
                      }
                    }}
                  >
                    <img src={photoSrc} alt={`Shot ${idx + 1}`} />
                    <span className="editor-pose-num">Pose #{idx + 1}</span>
                    {isSelected ? (
                      <span className="editor-pose-slot-tag">Slot {slotIndex + 1}</span>
                    ) : (
                      <span className="editor-pose-add-tag">+ Put in Slot {targetedSlot + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Actions for Poses */}
            <div className="editor-poses-actions">
              <button className="editor-pose-action-btn" onClick={onAutoSelectBest}>
                <Sparkles size={14} />
                <span>Auto-Pick Top {currentLayout.slots}</span>
              </button>
              <button className="editor-pose-action-btn" onClick={onShuffleSelection}>
                <Shuffle size={14} />
                <span>Shuffle Poses</span>
              </button>
              <button className="editor-pose-action-btn" onClick={onRetakePhotos}>
                <Camera size={14} />
                <span>Retake in Booth</span>
              </button>
            </div>
          </div>
        )}

        {/* ================= FRAMES TAB ================= */}
        {activeTab === 'frames' && (
          <div className="tool-section">
            <div className="section-header-row">
              <h4>Switch Frame Style & Layout</h4>
            </div>

            <div className="layouts-option-list">
              {LAYOUTS.map((lyt) => {
                const isSelected = currentLayout.id === lyt.id;
                const matchingTheme = THEMES.find((t) => t.id === `${lyt.id}-theme`);

                return (
                  <div
                    key={lyt.id}
                    className={`layout-option-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      playPop();
                      setCurrentLayout(lyt);
                      if (matchingTheme) {
                        setCurrentTheme(matchingTheme);
                      }
                      if (lyt.id !== '4-cut-vertical') {
                        setIsTwin(false);
                      }
                    }}
                  >
                    <div className="layout-card-info">
                      <div className="layout-card-title-row">
                        <span className="layout-card-name">{lyt.name}</span>
                        <span className="layout-poses-badge">{lyt.slots} Poses</span>
                      </div>
                      <span className="layout-card-desc">
                        {matchingTheme?.tagline || lyt.description}
                      </span>
                    </div>
                    {isSelected && <Check size={18} className="check-icon" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Export & Save Action Bar */}
      <div className="editor-bottom-action-dock">
        <button
          className="cute-export-btn primary"
          onClick={onExportPng}
          disabled={isExporting}
        >
          <Download size={18} />
          <span>{isExporting ? 'Rendering HD Strip...' : 'Export Strip (PNG)'}</span>
        </button>

        {hasVideo && (
          <button className="cute-export-btn secondary" onClick={onExportVideo}>
            <Video size={17} />
            <span>Download BTS Video</span>
          </button>
        )}

        <div className="secondary-action-row">
          <button className="cute-action-btn" onClick={onSaveToMemory} title="Save to Memory Book">
            <Save size={16} />
            <span>Save</span>
          </button>

          <button className="cute-action-btn" onClick={onRetakePhotos} title="Take New Photos">
            <Camera size={16} />
            <span>Retake</span>
          </button>
        </div>

        <div className="back-navigation-links">
          {onBackToPoses && (
            <button className="back-step-small-btn" onClick={onBackToPoses}>
              <ArrowLeft size={14} />
              <span>← Back to Step 3: Pick Poses</span>
            </button>
          )}

          <button className="back-step-small-btn" onClick={onBackToLayoutSelect}>
            <ArrowLeft size={14} />
            <span>← Back to Step 1: Change Frame</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
