import React, { useState, useEffect } from 'react';
import { LAYOUTS, THEMES, THEME_CATEGORIES } from '../data/themes';
import { ANIME_ART } from '../data/animeArt';
import {
  Camera,
  Check,
  ArrowRight,
  Sparkles,
  Upload,
  Palette,
  Maximize2,
  X
} from 'lucide-react';
import { playPop } from '../utils/audio';
import PhotoStripPreview from './PhotoStripPreview';
import { DEFAULT_STATION_CAPTION, getStationDateStr } from '../utils/date';

export default function StepLayoutSelect({
  currentLayout,
  setCurrentLayout,
  isTwin,
  setIsTwin,
  currentTheme,
  setCurrentTheme,
  displayPhotos = [],
  currentFilter,
  caption = DEFAULT_STATION_CAPTION,
  dateText = getStationDateStr(),
  onProceedToCamera,
  onUploadPhotos,
  photoOffsets = []
}) {
  const [selectedCat, setSelectedCat] = useState('all');
  const [showFullPageModal, setShowFullPageModal] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  useEffect(() => {
    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute responsive maximum height so photostrip fits completely within laptop viewport
  const responsivePreviewHeight = Math.max(440, Math.min(640, viewportHeight - 270));

  useEffect(() => {
    if (!showFullPageModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowFullPageModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showFullPageModal]);

  const filteredThemes =
    selectedCat === 'all'
      ? THEMES
      : THEMES.filter((t) => t.category === selectedCat);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0 && onUploadPhotos) {
      onUploadPhotos(e.target.files);
    }
  };

  return (
    <div className="step-layout-select-wrapper">
      {/* Step Header */}
      <div className="wizard-step-banner">
        <div className="wizard-step-tag">Step 1 of 4 • Choose Strip Format</div>
        <h2>Choose Your Strip Format & Entry Mode</h2>
        <p>Pick your strip layout and twin-print option, then jump into the booth or upload your favorite pictures! ✨</p>
      </div>

      <div className="step1-studio-layout">
        {/* Left Column: Formats & Theme Selection */}
        <div className="step1-controls-panel">
          {/* Section 1: Strip Formats */}
          <div className="select-column-card">
            <div className="col-header">
              <span className="step-num">1</span>
              <div>
                <h3>Select Strip Layout</h3>
                <span className="col-subtitle">Choose how many poses and how your strip is formatted</span>
              </div>
            </div>

            <div className="layout-cards-stack">
              {LAYOUTS.map((lyt) => {
                const isSelected = currentLayout.id === lyt.id;
                return (
                  <div
                    key={lyt.id}
                    className={`layout-pick-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      playPop();
                      setCurrentLayout(lyt);
                      if (lyt.id !== '4-cut-vertical') {
                        setIsTwin(false);
                      }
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
                    <div className="layout-pick-icon">{lyt.icon}</div>
                    <div className="layout-pick-info">
                      <div className="layout-pick-title-row">
                        <span className="layout-pick-name">{lyt.name}</span>
                        <span className="layout-poses-badge">{lyt.slots} Poses</span>
                      </div>
                      <span className="layout-pick-desc">{lyt.description}</span>
                    </div>
                    {isSelected && <Check className="check-badge" size={18} />}
                  </div>
                );
              })}
            </div>

            {/* Twin Strip Option for 4-Cut */}
            {currentLayout.id === '4-cut-vertical' && (
              <div className="twin-strip-box">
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
                <p className="twin-desc">
                  Classic Korean photobooth souvenir: cut down the middle with scissors to share with your bestie!
                </p>
              </div>
            )}
          </div>

          {/* Section 2: Choose How to Create */}
          <div className="select-column-card entry-mode-card">
            <div className="col-header">
              <span className="step-num">2</span>
              <div>
                <h3>Choose Photo Method</h3>
                <span className="col-subtitle">Live interactive booth or upload your own pictures</span>
              </div>
            </div>

            <div className="entry-modes-grid">
              <div className="entry-mode-option primary-mode" onClick={onProceedToCamera}>
                <div className="mode-icon-circle camera-mode">
                  <Camera size={26} />
                </div>
                <div className="mode-details">
                  <h4>Live Photo Booth 📸</h4>
                  <p>Webcam shoot with countdown timer, cute sound effects, mirror mode & BTS video recording</p>
                  <span className="mode-action-link">Enter Booth Now →</span>
                </div>
              </div>

              <label className="entry-mode-option upload-mode">
                <div className="mode-icon-circle upload-mode-icon">
                  <Upload size={26} />
                </div>
                <div className="mode-details">
                  <h4>Upload Photos From Device 📁</h4>
                  <p>Use photos from your smartphone or laptop to make a photostrip instantly</p>
                  <span className="mode-action-link">Browse Device Files →</span>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileInput}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>

          {/* Section 3: Frame Aesthetics & Studio Themes */}
          <div className="select-column-card themes-column">
            <div className="col-header">
              <span className="step-num">3</span>
              <div>
                <h3>Vintage Newspaper Studio Frame</h3>
                <span className="col-subtitle">The Amazing Studio North vintage newsprint collage</span>
              </div>
            </div>

            <div className="theme-step-tip">
              <Palette size={15} />
              <span>You can freely customize stickers, doodles, and filters in Step 4!</span>
            </div>

            {/* Category Filter Pills */}
            {THEME_CATEGORIES.length > 1 && (
              <div className="theme-category-pills">
                {THEME_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className={`category-pill ${selectedCat === cat.id ? 'active' : ''}`}
                    onClick={() => {
                      playPop();
                      setSelectedCat(cat.id);
                    }}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Themes Grid */}
            <div className="themes-gallery-grid">
              {filteredThemes.map((thm) => {
                const isSelected = currentTheme.id === thm.id;
                const artSvg = thm.characterArtKey ? ANIME_ART[thm.characterArtKey] : null;

                return (
                  <div
                    key={thm.id}
                    className={`theme-gallery-card ${isSelected ? 'selected' : ''}`}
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
                      borderColor: isSelected ? thm.accentColor : 'rgba(0,0,0,0.08)'
                    }}
                  >
                    <div className="theme-card-top">
                      {artSvg ? (
                        <div
                          className="theme-card-art-preview"
                          dangerouslySetInnerHTML={{ __html: artSvg }}
                        />
                      ) : (
                        <div className="theme-card-emoji-preview">{thm.badge}</div>
                      )}

                      <div className="theme-card-text-block">
                        <span className="theme-official-anime">{thm.animeTitle}</span>
                        <h4 className="theme-card-title">{thm.name}</h4>
                        <span className="theme-card-tagline">{thm.tagline}</span>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="card-selected-ribbon" style={{ background: thm.accentColor }}>
                        <Check size={14} color="#ffffff" />
                        <span>SELECTED</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile-only quick proceed bar */}
            <div className="mobile-only-proceed-dock">
              <button
                className="big-proceed-btn choose-poses-forward-btn"
                onClick={onProceedToCamera}
              >
                <Camera size={20} />
                <span>Enter Photo Booth 📸</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Real-Size Photostrip Showcase */}
        <div className="step1-showcase-panel">
          <div className="step1-showcase-sticky-card">
            <div className="showcase-header-bar">
              <div className="showcase-title-group">
                <span className="showcase-step-label">
                  <Sparkles size={14} /> Live Photostrip Showcase
                </span>
                <h4>Actual Size Output Preview</h4>
                <span className="showcase-meta-tag">
                  {currentLayout.name} • {currentTheme.name}
                </span>
              </div>
              <button
                type="button"
                className="full-page-preview-toggle-btn"
                onClick={() => {
                  playPop();
                  setShowFullPageModal(true);
                }}
                title="Expand to Full Page Preview"
              >
                <Maximize2 size={15} />
                <span>Full Page Preview</span>
              </button>
            </div>

            {/* Real Size Strip Stage */}
            <div
              className="step1-real-stage-wrapper clickable-stage"
              onClick={() => {
                playPop();
                setShowFullPageModal(true);
              }}
              title="Click to open Full Page Preview"
            >
              <div className="stage-hover-expand-pill">
                <Maximize2 size={13} />
                <span>Click for Full Page View 🔍</span>
              </div>
              <PhotoStripPreview
                photos={displayPhotos}
                theme={currentTheme}
                layout={currentLayout}
                isTwin={isTwin}
                activeFilter={currentFilter}
                caption={caption}
                dateText={dateText}
                photoOffsets={photoOffsets}
                maxHeight={responsivePreviewHeight}
                maxWidth={580}
              />
            </div>

            {/* Prominent Action Dock */}
            <div className="showcase-action-dock">
              <button
                className="big-proceed-btn choose-poses-forward-btn"
                onClick={onProceedToCamera}
              >
                <Camera size={20} />
                <span>Enter Photo Booth Studio 📸</span>
                <ArrowRight size={18} />
              </button>
              
              <label className="secondary-upload-btn-card">
                <Upload size={17} />
                <span>Or Upload Photos from Device</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileInput}
                  style={{ display: 'none' }}
                />
              </label>

              <p className="proceed-hint-txt">
                Pose in the booth or upload your photos. You'll review, crop, and arrange your shots next!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Page Modal Lightbox */}
      {showFullPageModal && (
        <div className="full-page-preview-backdrop" onClick={() => setShowFullPageModal(false)}>
          <div className="full-page-preview-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="full-page-header">
              <div className="full-page-title-box">
                <span className="full-page-badge">
                  {currentLayout.id === 'grunge-chaos' || currentTheme.isGrungeChaosFrame
                    ? 'PARTNERS IN CHAOS • GRUNGE EDITION'
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? 'MODERN POLAROID • MAROON EDITION'
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame
                    ? 'MODERN BOOKMARK • BLUE EDITION'
                    : currentLayout.id === 'scrapbook-story' || currentTheme.isScrapbookFrame
                    ? 'RETRO SCRAPBOOK • CAMERA EDITION'
                    : 'THE AMAZING • STUDIO NORTH'}
                </span>
                <h3>
                  {currentLayout.id === 'grunge-chaos' || currentTheme.isGrungeChaosFrame
                    ? 'Grunge Chaos Full Page Preview'
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? 'Maroon Polaroid Full Page Preview'
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame
                    ? 'Blue Bookmark Full Page Preview'
                    : currentLayout.id === 'scrapbook-story' || currentTheme.isScrapbookFrame
                    ? 'Scrapbook Story Full Page Preview'
                    : 'Vintage Newspaper Full Page Preview'}
                </h3>
                <span className="full-page-scale-tag">
                  {currentLayout.id === 'grunge-chaos' || currentTheme.isGrungeChaosFrame
                    ? '100% Full Resolution Scale • 567 × 850.5 px'
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? '100% Full Resolution Scale • 540 × 1620 px'
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame
                    ? '100% Full Resolution Scale • 576 × 1728 px'
                    : currentLayout.id === 'scrapbook-story' || currentTheme.isScrapbookFrame
                    ? '100% Full Resolution Scale • 810 × 1440 px'
                    : '100% Full Resolution Scale • 567 × 850.5 px'}
                </span>
              </div>
              <button
                className="full-page-close-btn"
                onClick={() => setShowFullPageModal(false)}
                title="Close Full Page Preview (Esc)"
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
                maxHeight={
                  currentLayout.id === 'scrapbook-story' || currentTheme.isScrapbookFrame
                    ? 660
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? 700
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame
                    ? 720
                    : 740
                }
                maxWidth={
                  currentLayout.id === 'scrapbook-story' || currentTheme.isScrapbookFrame
                    ? 420
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? 280
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame
                    ? 260
                    : 560
                }
              />
            </div>

            <div className="full-page-action-footer">
              <button
                className="full-page-action-btn primary"
                onClick={() => {
                  setShowFullPageModal(false);
                  onProceedToCamera();
                }}
              >
                <Camera size={18} />
                <span>Enter Photo Booth Now 📸</span>
              </button>
              <label className="full-page-action-btn secondary">
                <Upload size={18} />
                <span>Upload Photos From Device 📁</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => {
                    handleFileInput(e);
                    setShowFullPageModal(false);
                  }}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
