import React, { useState } from 'react';
import {
  Palette,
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
  Undo2
} from 'lucide-react';
import { THEMES, THEME_CATEGORIES, LAYOUTS } from '../data/themes';
import { FILTERS } from '../data/filters';
import { STICKERS, STICKER_CATEGORIES } from '../data/stickers';
import { ANIME_ART } from '../data/animeArt';
import { playPop } from '../utils/audio';

export default function EditorControls({
  currentTheme,
  setCurrentTheme,
  currentLayout,
  setCurrentLayout,
  isTwin,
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
  targetedSlot = 0,
  setTargetedSlot = () => {}
}) {
  const [activeTab, setActiveTab] = useState(THEMES.length > 1 ? 'themes' : 'filters');
  const [themeCat, setThemeCat] = useState('all');
  const [stickerCat, setStickerCat] = useState('all');

  const filteredThemes =
    themeCat === 'all'
      ? THEMES
      : THEMES.filter((t) => t.category === themeCat);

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
        {THEMES.length > 1 && (
          <button
            className={`control-tab-btn ${activeTab === 'themes' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setActiveTab('themes');
            }}
          >
            <Palette size={16} />
            <span>Themes</span>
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
        {LAYOUTS.length > 1 && (
          <button
            className={`control-tab-btn ${activeTab === 'layout' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setActiveTab('layout');
            }}
          >
            <LayoutIcon size={16} />
            <span>Layout</span>
          </button>
        )}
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
                <span>✨ Using Original Camera Colors (No Filter)</span>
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
                    <span className="filter-emoji-badge">{flt.icon}</span>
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

        {/* ================= 2. STICKERS TAB ================= */}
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
                {isDoodleActive ? '✏️ Pen Active: Draw signatures or hearts!' : '🔒 Pen Locked'}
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

        {/* ================= 6. THEMES TAB ================= */}
        {activeTab === 'themes' && (
          <div className="tool-section">
            <div className="section-header-row">
              <h4>Switch Frame Aesthetic & Studio Theme</h4>
            </div>

            <div className="theme-category-pills">
              {THEME_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-pill ${themeCat === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    setThemeCat(cat.id);
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            <div className="themes-card-grid">
              {filteredThemes.map((thm) => {
                const isSelected = currentTheme.id === thm.id;
                const artSvg = thm.characterArtKey ? ANIME_ART[thm.characterArtKey] : null;

                return (
                  <button
                    key={thm.id}
                    className={`theme-selection-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      playPop();
                      setCurrentTheme(thm);
                      if (thm.isNewspaperFrame || thm.id === 'vintage-newspaper-theme') {
                        const npLayout = LAYOUTS.find((l) => l.id === 'vintage-newspaper');
                        if (npLayout) setCurrentLayout(npLayout);
                      } else if (thm.isScrapbookFrame || thm.id === 'scrapbook-story-theme') {
                        const sbLayout = LAYOUTS.find((l) => l.id === 'scrapbook-story');
                        if (sbLayout) setCurrentLayout(sbLayout);
                      } else if (thm.isBookmarkFrame || thm.id === 'bookmark-modern-theme') {
                        const bmLayout = LAYOUTS.find((l) => l.id === 'bookmark-modern');
                        if (bmLayout) setCurrentLayout(bmLayout);
                      } else if (thm.isMaroonPolaroidFrame || thm.id === 'maroon-polaroid-theme') {
                        const mpLayout = LAYOUTS.find((l) => l.id === 'maroon-polaroid');
                        if (mpLayout) setCurrentLayout(mpLayout);
                      } else if (thm.isGrungeChaosFrame || thm.id === 'grunge-chaos-theme') {
                        const gcLayout = LAYOUTS.find((l) => l.id === 'grunge-chaos');
                        if (gcLayout) setCurrentLayout(gcLayout);
                      }
                    }}
                    style={{
                      background: thm.gradient || thm.bg,
                      color: thm.textColor,
                      borderColor: isSelected ? thm.accentColor : 'transparent'
                    }}
                  >
                    <div className="theme-card-header">
                      {artSvg ? (
                        <div
                          className="theme-card-mini-art"
                          dangerouslySetInnerHTML={{ __html: artSvg }}
                        />
                      ) : (
                        <span className="theme-badge-icon">{thm.badge}</span>
                      )}
                      <div>
                        <span className="theme-anime-sub">{thm.animeTitle}</span>
                        <div className="theme-name-label">{thm.name}</div>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="selected-check-badge">
                        <Check size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 7. LAYOUT TAB ================= */}
        {activeTab === 'layout' && (
          <div className="tool-section">
            <div className="section-header-row">
              <h4>Strip Layout & Format</h4>
            </div>

            <div className="layouts-option-list">
              {LAYOUTS.map((lyt) => {
                const isSelected = currentLayout.id === lyt.id;
                return (
                  <div
                    key={lyt.id}
                    className={`layout-option-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      playPop();
                      setCurrentLayout(lyt);
                      if (lyt.id === 'vintage-newspaper') {
                        const npTheme = THEMES.find((t) => t.id === 'vintage-newspaper-theme');
                        if (npTheme) setCurrentTheme(npTheme);
                      } else if (lyt.id === 'scrapbook-story') {
                        const sbTheme = THEMES.find((t) => t.id === 'scrapbook-story-theme');
                        if (sbTheme) setCurrentTheme(sbTheme);
                      } else if (lyt.id === 'bookmark-modern') {
                        const bmTheme = THEMES.find((t) => t.id === 'bookmark-modern-theme');
                        if (bmTheme) setCurrentTheme(bmTheme);
                      } else if (lyt.id === 'maroon-polaroid') {
                        const mpTheme = THEMES.find((t) => t.id === 'maroon-polaroid-theme');
                        if (mpTheme) setCurrentTheme(mpTheme);
                      } else if (lyt.id === 'grunge-chaos') {
                        const gcTheme = THEMES.find((t) => t.id === 'grunge-chaos-theme');
                        if (gcTheme) setCurrentTheme(gcTheme);
                      }
                    }}
                  >
                    <div className="layout-card-icon">{lyt.icon}</div>
                    <div className="layout-card-info">
                      <span className="layout-card-name">{lyt.name}</span>
                      <span className="layout-card-desc">{lyt.description}</span>
                    </div>
                    {isSelected && <Check size={18} className="check-icon" />}
                  </div>
                );
              })}
            </div>

            {currentLayout.id === '4-cut-vertical' && (
              <div className="twin-strip-toggle-box">
                <label className="cute-checkbox-label">
                  <input
                    type="checkbox"
                    checked={isTwin}
                    onChange={(e) => {
                      playPop();
                      setIsTwin(e.target.checked);
                    }}
                  />
                  <span>👯‍♀️ Twin Strip (Print 2 Copies Side-by-Side!)</span>
                </label>
                <p className="twin-hint">
                  Classic Korean photobooth format: cut down the middle to share with your bestie!
                </p>
              </div>
            )}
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
