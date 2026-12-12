import React, { useState, useEffect } from 'react';
import { LAYOUTS, THEMES } from '../../data/themes';
import {
  Camera,
  Check,
  Upload,
  Maximize2,
  X
} from 'lucide-react';
import { playPop } from '../../utils/audio';
import PhotoStripPreview from '../editor/PhotoStripPreview';
import { DEFAULT_STATION_CAPTION, getStationDateStr } from '../../utils/date';
import { useLanguage } from '../../utils/languageContext';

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
  const { t } = useLanguage();
  const [showFullPageModal, setShowFullPageModal] = useState(false);
  const [poseFilter, setPoseFilter] = useState('all');
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  // Dynamically derive pose filter tabs from available LAYOUTS so future frames work automatically
  const uniquePoseCounts = Array.from(new Set(LAYOUTS.map((l) => l.slots))).sort((a, b) => a - b);
  const filteredLayouts =
    poseFilter === 'all'
      ? LAYOUTS
      : LAYOUTS.filter((l) => l.slots === poseFilter);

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

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0 && onUploadPhotos) {
      onUploadPhotos(e.target.files);
    }
  };

  const handleSelectFrame = (lyt) => {
    playPop();
    setCurrentLayout(lyt);
    if (lyt.id !== '4-cut-vertical') {
      setIsTwin(false);
    }
    const matchingTheme = THEMES.find((t) => t.id === `${lyt.id}-theme`);
    if (matchingTheme) {
      setCurrentTheme(matchingTheme);
    }
  };

  return (
    <div className="step-layout-select-wrapper">
      {/* Step Header */}
      <div className="wizard-step-banner">
        <div className="wizard-step-tag">{t('step1.tag')}</div>
        <h2>{t('step1.title')}</h2>
        <p>{t('step1.subtitle')}</p>
      </div>

      <div className="step1-studio-layout">
        {/* Left Column: Formats & Entry Selection */}
        <div className="step1-controls-panel">
          {/* Section 1: Choose Frame Style & Layout */}
          <div className="select-column-card">
            <div className="col-header">
              <span className="step-num">1</span>
              <div>
                <h3>{t('step1.colTitle')}</h3>
                <span className="col-subtitle">{t('step1.colSubtitle')}</span>
              </div>
            </div>

            {/* Dynamic Pose-Count Filter Pills */}
            <div className="frame-filter-pills" role="tablist" aria-label="Filter frames by pose count">
              <button
                type="button"
                role="tab"
                aria-selected={poseFilter === 'all'}
                className={`frame-filter-pill ${poseFilter === 'all' ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setPoseFilter('all');
                }}
              >
                {t('common.all')} <span className="frame-filter-count">{LAYOUTS.length}</span>
              </button>
              {uniquePoseCounts.map((cnt) => {
                const countInGroup = LAYOUTS.filter((l) => l.slots === cnt).length;
                return (
                  <button
                    key={cnt}
                    type="button"
                    role="tab"
                    aria-selected={poseFilter === cnt}
                    className={`frame-filter-pill ${poseFilter === cnt ? 'active' : ''}`}
                    onClick={() => {
                      playPop();
                      setPoseFilter(cnt);
                    }}
                  >
                    {t('step1.filterPoses', { count: cnt })} <span className="frame-filter-count">{countInGroup}</span>
                  </button>
                );
              })}
            </div>

            {/* Compact 2-Column Scrollable Frame Picker */}
            <div className="layout-cards-grid-scroll">
              {filteredLayouts.map((lyt) => {
                const isSelected = currentLayout.id === lyt.id;
                const matchingTheme = THEMES.find((t) => t.id === `${lyt.id}-theme`);
                const bgUrl = matchingTheme?.bgSvg || matchingTheme?.bgTexture || null;
                const overlayUrl = matchingTheme?.overlaySvg || null;

                return (
                  <button
                    key={lyt.id}
                    type="button"
                    className={`layout-pick-card compact-frame-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectFrame(lyt)}
                    title={matchingTheme?.tagline || lyt.description}
                  >
                    <div
                      className="frame-mini-thumb-tile"
                      aria-hidden="true"
                    >
                      <div
                        className={`frame-mini-strip-art ratio-${(lyt.aspectRatio || '1:3').replace(':', '-')}`}
                        style={{ backgroundColor: matchingTheme?.bg || '#ffffff' }}
                      >
                        {bgUrl && (
                          <img
                            src={bgUrl}
                            alt=""
                            className="frame-mini-layer"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        {overlayUrl && (
                          <img
                            src={overlayUrl}
                            alt=""
                            className="frame-mini-layer"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                      </div>
                    </div>
                    <div className="layout-pick-info">
                      <span className="layout-pick-name">{lyt.name}</span>
                      <div className="layout-pick-meta-row">
                        <span className="layout-poses-badge">{t('step1.filterPoses', { count: lyt.slots })}</span>
                        {lyt.aspectRatio && (
                          <span className="layout-ratio-badge">{lyt.aspectRatio}</span>
                        )}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="compact-check-circle" aria-label="Selected">
                        <Check size={13} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Real-Size Photostrip Showcase */}
        <div className="step1-showcase-panel">
          <div className="step1-showcase-sticky-card">
            <div className="showcase-header-bar">
              <div className="showcase-title-group">
                <span className="showcase-step-label">{t('step1.livePreview')}</span>
                <h4>{t('step1.actualSize')}</h4>
                <span className="showcase-meta-tag">
                  {currentLayout.name} • {t('step1.filterPoses', { count: currentLayout.slots })} ({currentLayout.aspectRatio})
                </span>
              </div>
              <button
                type="button"
                className="full-page-preview-toggle-btn"
                onClick={() => {
                  playPop();
                  setShowFullPageModal(true);
                }}
                title={t('step1.fullPageBtn')}
              >
                <Maximize2 size={15} />
                <span>{t('step1.fullPageBtn')}</span>
              </button>
            </div>

            {/* Real Size Strip Stage */}
            <div
              className="step1-real-stage-wrapper clickable-stage"
              onClick={() => {
                playPop();
                setShowFullPageModal(true);
              }}
              title={t('step1.clickFullView')}
            >
              <div className="stage-hover-expand-pill">
                <Maximize2 size={13} />
                <span>{t('step1.clickFullView')}</span>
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
                <Camera size={18} />
                <span>{t('step1.enterStudio')}</span>
              </button>
              
              <label className="secondary-upload-btn-card">
                <Upload size={16} />
                <span>{t('step1.uploadDevice')}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileInput}
                  style={{ display: 'none' }}
                />
              </label>

              <p className="proceed-hint-txt">
                {t('step1.hint')}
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
                  {currentLayout.name.toUpperCase()} • {currentLayout.slots} POSES
                </span>
                <h3>
                  {t('step1.framePreviewTitle', { name: currentLayout.name })}
                </h3>
                <span className="full-page-scale-tag">
                  {currentLayout.id === 'grunge-chaos' || currentTheme.isGrungeChaosFrame
                    ? '100% Full Resolution Scale • 567 × 850.5 px'
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? '100% Full Resolution Scale • 540 × 1620 px'
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame || currentLayout.id === 'receipt-strip' || currentTheme.isReceiptFrame || currentLayout.id === 'denim-friends' || currentTheme.isDenimFriendsFrame || currentLayout.id === 'music-day' || currentTheme.isMusicDayFrame || currentLayout.id === 'pink-blue-friendship' || currentTheme.isPinkBlueFriendshipFrame || currentLayout.id === 'beige-red-modern' || currentTheme.isBeigeRedModernFrame || currentLayout.id === 'newspaper-bookmark' || currentTheme.isNewspaperBookmarkFrame || currentLayout.id === 'red-playful-friendship' || currentTheme.isRedPlayfulFriendshipFrame || currentLayout.id === 'blue-pixel-bookmark' || currentTheme.isBluePixelBookmarkFrame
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
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame || currentLayout.id === 'receipt-strip' || currentTheme.isReceiptFrame || currentLayout.id === 'denim-friends' || currentTheme.isDenimFriendsFrame || currentLayout.id === 'music-day' || currentTheme.isMusicDayFrame || currentLayout.id === 'pink-blue-friendship' || currentTheme.isPinkBlueFriendshipFrame || currentLayout.id === 'beige-red-modern' || currentTheme.isBeigeRedModernFrame || currentLayout.id === 'newspaper-bookmark' || currentTheme.isNewspaperBookmarkFrame || currentLayout.id === 'red-playful-friendship' || currentTheme.isRedPlayfulFriendshipFrame || currentLayout.id === 'blue-pixel-bookmark' || currentTheme.isBluePixelBookmarkFrame
                    ? 720
                    : 740
                }
                maxWidth={
                  currentLayout.id === 'scrapbook-story' || currentTheme.isScrapbookFrame
                    ? 420
                    : currentLayout.id === 'maroon-polaroid' || currentTheme.isMaroonPolaroidFrame
                    ? 280
                    : currentLayout.id === 'bookmark-modern' || currentTheme.isBookmarkFrame || currentLayout.id === 'receipt-strip' || currentTheme.isReceiptFrame || currentLayout.id === 'denim-friends' || currentTheme.isDenimFriendsFrame || currentLayout.id === 'music-day' || currentTheme.isMusicDayFrame || currentLayout.id === 'pink-blue-friendship' || currentTheme.isPinkBlueFriendshipFrame || currentLayout.id === 'beige-red-modern' || currentTheme.isBeigeRedModernFrame || currentLayout.id === 'newspaper-bookmark' || currentTheme.isNewspaperBookmarkFrame || currentLayout.id === 'red-playful-friendship' || currentTheme.isRedPlayfulFriendshipFrame || currentLayout.id === 'blue-pixel-bookmark' || currentTheme.isBluePixelBookmarkFrame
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
                <span>{t('step1.enterBooth')}</span>
              </button>
              <label className="full-page-action-btn secondary">
                <Upload size={18} />
                <span>{t('step1.uploadFromDevice')}</span>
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
