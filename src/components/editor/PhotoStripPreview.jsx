import React, { useRef, useState, useEffect } from 'react';
import { X, RotateCw, Camera } from 'lucide-react';
import DoodleCanvas from './DoodleCanvas';
import { getScaledPreviewDimensions, NEWSPAPER_SLOTS, SCRAPBOOK_SLOTS, BOOKMARK_SLOTS, MAROON_POLAROID_SLOTS, RECEIPT_SLOTS, DENIM_FRIENDS_SLOTS, MUSIC_DAY_SLOTS, PINK_BLUE_FRIENDSHIP_SLOTS, BEIGE_RED_MODERN_SLOTS, NEWSPAPER_BOOKMARK_SLOTS, RED_PLAYFUL_FRIENDSHIP_SLOTS, BLUE_PIXEL_BOOKMARK_SLOTS, GRUNGE_CHAOS_SLOTS, PLAYFUL_COLLAGE_SLOTS } from '../../utils/canvasExport';
import { formatBottomStationText, DEFAULT_STATION_CAPTION, getStationDateStr } from '../../utils/date';
import { getThemeAssetUrls, areUrlsLoaded, preloadFrame } from '../../utils/framePreloader';

export default function PhotoStripPreview({
  photos = [],
  theme,
  layout,
  isTwin = false,
  activeFilter = null,
  caption = DEFAULT_STATION_CAPTION,
  dateText = getStationDateStr(),
  stickers = [],
  onUpdateSticker = () => {},
  onRemoveSticker = () => {},
  isDoodleActive = false,
  doodleColor = '#0ea5e9',
  doodleSize = 5,
  doodleRef = null,
  onSlotClick = null,
  activeSlotIndex = null,
  maxHeight = 500,
  maxWidth = 520,
  photoOffsets = []
}) {
  const stageRef = useRef(null);
  const stripContainerRef = useRef(null);
  const [selectedStickerId, setSelectedStickerId] = useState(null);
  const [dragState, setDragState] = useState(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const themeAssets = getThemeAssetUrls(theme);
  const themeAssetKey = `${layout.id}:${theme?.id}`;
  const [loadedKey, setLoadedKey] = useState(() =>
    areUrlsLoaded(themeAssets) ? themeAssetKey : null
  );
  const isFrameReady = areUrlsLoaded(themeAssets) || loadedKey === themeAssetKey;

  useEffect(() => {
    if (areUrlsLoaded(getThemeAssetUrls(theme))) return;
    let cancelled = false;
    preloadFrame(theme).then(() => {
      if (!cancelled) {
        setLoadedKey(`${layout.id}:${theme?.id}`);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [layout.id, theme]);

  useEffect(() => {
    if (!stageRef.current) return;
    const updateSize = () => {
      if (stageRef.current) {
        // Measure parent container width to avoid shrink-wrap feedback loops
        const targetEl = stageRef.current.parentElement || stageRef.current;
        const parentW = targetEl.clientWidth || targetEl.getBoundingClientRect().width;
        if (parentW > 0) {
          setContainerWidth(Math.floor(parentW));
        }
      }
    };
    updateSize();

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateSize);
      const targetEl = stageRef.current.parentElement || stageRef.current;
      ro.observe(targetEl);
    } else {
      window.addEventListener('resize', updateSize);
    }

    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Compute responsive maximum width: never exceed actual container width minus stage padding
  const effectiveMaxWidth = containerWidth > 40
    ? Math.min(maxWidth, Math.max(200, containerWidth - 24))
    : maxWidth;

  // Calculate mathematically symmetrical preview dimensions scaled from real photo
  const scaledDims = getScaledPreviewDimensions(layout.id, isTwin, maxHeight, effectiveMaxWidth);
  const { baseWidth, baseHeight, scale, previewWidth, previewHeight } = scaledDims;

  const characterSvg = null;

  // Sticker dragging handlers adapted for scaled viewport
  const handleStickerPointerDown = (e, sticker) => {
    e.stopPropagation();
    setSelectedStickerId(sticker.id);

    setDragState({
      id: sticker.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
      scale: scale || 1
    });
  };

  const handlePointerMove = (e) => {
    if (!dragState) return;
    const currentScale = dragState.scale || 1;
    const dx = (e.clientX - dragState.startX) / currentScale;
    const dy = (e.clientY - dragState.startY) / currentScale;

    onUpdateSticker(dragState.id, {
      x: Math.max(30, Math.min(baseWidth - 30, dragState.origX + dx)),
      y: Math.max(30, Math.min(baseHeight - 30, dragState.origY + dy))
    });
  };

  const handlePointerUp = () => {
    setDragState(null);
  };

  const renderPhotoSlots = () => {
    const slotCount = layout.slots;
    const slotElements = [];

    for (let i = 0; i < slotCount; i++) {
      const photoSrc = photos && photos[i];
      const isTarget = activeSlotIndex === i;

      slotElements.push(
        <div
          key={i}
          className={`strip-photo-card layout-slot-${layout.id} ${theme.polaroidStyle && layout.id === 'polaroid-single' ? 'theme-polaroid-slot' : ''} ${theme.isCanvaFrame ? 'canva-vintage-card-slot' : ''} ${isTarget ? 'is-target-slot-highlight' : ''}`}
          style={{ borderColor: isTarget ? '#0ea5e9' : theme.borderColor }}
          onClick={onSlotClick ? () => onSlotClick(i) : undefined}
          title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
        >
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={`Photobooth shot ${i + 1}`}
              className="photo-img"
              style={{
                filter: activeFilter?.cssFilter || 'none',
                objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
              }}
              draggable={false}
            />
          ) : (
            <div className="empty-photo-placeholder">
              <span className="slot-corner-mark top-left">⌜</span>
              <span className="slot-corner-mark top-right">⌝</span>
              <span className="slot-corner-mark bottom-left">⌞</span>
              <span className="slot-corner-mark bottom-right">⌟</span>
              <div className="empty-camera-circle">
                <Camera className="empty-slot-camera-icon" size={32} strokeWidth={1.5} />
              </div>
              <span className="empty-slot-label">Pose {i + 1}</span>
            </div>
          )}

          {onSlotClick && (
            <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
              <span>Slot {i + 1}</span>
            </div>
          )}
        </div>
      );
    }

    return slotElements;
  };

  const isTwinVertical = isTwin && layout.id === '4-cut-vertical';
  const columnWidth = isTwinVertical ? 440 : baseWidth;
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
  const isMaroonPolaroid = layout?.id === 'maroon-polaroid' || (!hasSpecializedLayout && !!theme?.isMaroonPolaroidFrame);
  const isReceipt = layout?.id === 'receipt-strip' || (!hasSpecializedLayout && !!theme?.isReceiptFrame);
  const isDenimFriends = layout?.id === 'denim-friends' || (!hasSpecializedLayout && !!theme?.isDenimFriendsFrame);
  const isMusicDay = layout?.id === 'music-day' || (!hasSpecializedLayout && !!theme?.isMusicDayFrame);
  const isPinkBlueFriendship = layout?.id === 'pink-blue-friendship' || (!hasSpecializedLayout && !!theme?.isPinkBlueFriendshipFrame);
  const isBeigeRedModern = layout?.id === 'beige-red-modern' || (!hasSpecializedLayout && !!theme?.isBeigeRedModernFrame);
  const isNewspaperBookmark = layout?.id === 'newspaper-bookmark' || (!hasSpecializedLayout && !!theme?.isNewspaperBookmarkFrame);
  const isRedPlayfulFriendship = layout?.id === 'red-playful-friendship' || (!hasSpecializedLayout && !!theme?.isRedPlayfulFriendshipFrame);
  const isBluePixelBookmark = layout?.id === 'blue-pixel-bookmark' || (!hasSpecializedLayout && !!theme?.isBluePixelBookmarkFrame);
  const isGrungeChaos = layout?.id === 'grunge-chaos' || (!hasSpecializedLayout && !!theme?.isGrungeChaosFrame);
  const isPlayfulBrown = layout?.id === 'playful-brown' || (!hasSpecializedLayout && !!theme?.isPlayfulBrownFrame);
  const isPrettyMoments = layout?.id === 'pretty-moments' || (!hasSpecializedLayout && !!theme?.isPrettyMomentsFrame);

  const renderSingleStripColumn = (key = 'main') => {
    if (isPlayfulBrown || isPrettyMoments) {
      const isPlayful = isPlayfulBrown;
      const bgPath = isPlayful ? '/frames/playful_brown_bg.svg' : '/frames/pretty_moments_bg.svg';
      const overlayPath = isPlayful ? '/frames/playful_brown_overlay.svg' : '/frames/pretty_moments_overlay.svg';
      const accent = isPlayful ? '#e9b50a' : '#f472b6';
      const slotBg = isPlayful ? '#2a1c18' : '#ffffff';

      return (
        <div
          key={key}
          className={`photobooth-strip-column layout-${layout.id} playful-collage-strip-column`}
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: slotBg
          }}
        >
          {/* Layer 1: Background texture */}
          <img
            src={bgPath}
            alt="Frame Background"
            className="playful-collage-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="playful-collage-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {PLAYFUL_COLLAGE_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card playful-collage-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? accent : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: isPlayful ? '#3d2b26' : '#f8fafc',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="strip-inner-photo"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: `center ${photoOffsets && photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`,
                        filter: activeFilter ? activeFilter.cssFilter : 'none'
                      }}
                    />
                  ) : (
                    <div className="empty-photo-placeholder playful-collage-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '40px', height: '40px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Vector Overlay */}
          <img
            src={overlayPath}
            alt="Frame Overlay"
            className="playful-collage-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Station Branding & Date */}
          <div
            className="playful-collage-station-branding"
            style={{
              position: 'absolute',
              bottom: '12px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '12px',
              fontWeight: 700,
              color: isPlayful ? '#e2d9cf' : '#6b4c6e',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.06em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }
    if (isGrungeChaos) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-grunge-chaos grunge-chaos-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#ffffff'
          }}
        >
          {/* Layer 1: Background texture (authentic textured white paper) */}
          <img
            src="/frames/grunge_chaos_bg.svg"
            alt="Grunge Chaos Background"
            className="grunge-chaos-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="grunge-chaos-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {GRUNGE_CHAOS_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card grunge-chaos-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    transform: slot.rotate ? `rotate(${slot.rotate}deg)` : 'none',
                    transformOrigin: '0 0',
                    borderColor: isTarget ? '#e04538' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder grunge-chaos-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '40px', height: '40px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Vector Overlay Artwork (Black borders, Ripped paper, graffiti, red tape, title) */}
          <img
            src="/frames/grunge_chaos_overlay.svg"
            alt="Grunge Chaos Frame Overlay"
            className="grunge-chaos-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="grunge-chaos-station-branding"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#141414',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isMusicDay) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-music-day music-day-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#facc15'
          }}
        >
          {/* Layer 1: Playful yellow & orange background */}
          <img
            src="/frames/music_day_bg.svg"
            alt="Music Day Background"
            className="music-day-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 4 Photo Slots */}
          <div
            className="music-day-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {MUSIC_DAY_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card music-day-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder music-day-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Playful Music Day borders & stickers overlay */}
          <img
            src="/frames/music_day_overlay.svg"
            alt="Music Day Overlay"
            className="music-day-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="music-day-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#141414',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isPinkBlueFriendship) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-pink-blue-friendship pink-blue-friendship-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#ffc5de'
          }}
        >
          {/* Layer 1: Playful pink & blue background */}
          <img
            src="/frames/pink_blue_friendship_bg.svg"
            alt="Pink & Blue Friendship Background"
            className="pink-blue-friendship-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 3 Photo Slots */}
          <div
            className="pink-blue-friendship-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {PINK_BLUE_FRIENDSHIP_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card pink-blue-friendship-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder pink-blue-friendship-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Playful Pink & Blue stickers & doodles overlay */}
          <img
            src="/frames/pink_blue_friendship_overlay.svg"
            alt="Pink & Blue Friendship Overlay"
            className="pink-blue-friendship-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="pink-blue-friendship-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              textShadow: '0 1px 4px rgba(17, 41, 80, 0.65)',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isBeigeRedModern) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-beige-red-modern beige-red-modern-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#f0e6d6'
          }}
        >
          {/* Layer 1: Beige & red modern textured background */}
          <img
            src="/frames/beige_red_modern_bg.svg"
            alt="Beige & Red Modern Background"
            className="beige-red-modern-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 3 Tilted Photo Slots */}
          <div
            className="beige-red-modern-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {BEIGE_RED_MODERN_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card beige-red-modern-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    transform: slot.rotate ? `rotate(${slot.rotate}deg)` : 'none',
                    transformOrigin: '0 0',
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder beige-red-modern-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Torn-paper borders & decorative stickers overlay */}
          <img
            src="/frames/beige_red_modern_overlay.svg"
            alt="Beige & Red Modern Overlay"
            className="beige-red-modern-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="beige-red-modern-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#7c1910',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isNewspaperBookmark) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-newspaper-bookmark newspaper-bookmark-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#f2efe9'
          }}
        >
          {/* Layer 1: Vintage paper texture background */}
          <img
            src="/frames/newspaper_bookmark_bg.svg"
            alt="Newspaper Strip Background"
            className="newspaper-bookmark-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 3 Photo Slots */}
          <div
            className="newspaper-bookmark-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {NEWSPAPER_BOOKMARK_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card newspaper-bookmark-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder newspaper-bookmark-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Vector newspaper typography & borders overlay */}
          <img
            src="/frames/newspaper_bookmark_overlay.svg"
            alt="Newspaper Strip Overlay"
            className="newspaper-bookmark-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="newspaper-bookmark-user-caption"
            style={{
              position: 'absolute',
              bottom: '12px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#1a1a1a',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isRedPlayfulFriendship) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-red-playful-friendship red-playful-friendship-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#ff3131'
          }}
        >
          {/* Layer 1: Solid red background */}
          <img
            src="/frames/red_playful_friendship_bg.svg"
            alt="Red Friendship Background"
            className="red-playful-friendship-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 3 Photo Slots (masked by overlay cloud/pill/flower cutouts) */}
          <div
            className="red-playful-friendship-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {RED_PLAYFUL_FRIENDSHIP_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card red-playful-friendship-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder red-playful-friendship-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Evenodd cutout mask + playful stickers & typography overlay */}
          <img
            src="/frames/red_playful_friendship_overlay.svg"
            alt="Red Friendship Overlay"
            className="red-playful-friendship-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="red-playful-friendship-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isBluePixelBookmark) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-blue-pixel-bookmark blue-pixel-bookmark-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#8dcded'
          }}
        >
          {/* Layer 1: Light blue pixel background */}
          <img
            src="/frames/blue_pixel_bookmark_bg.svg"
            alt="Blue Pixel Background"
            className="blue-pixel-bookmark-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 4 Rounded Photo Slots */}
          <div
            className="blue-pixel-bookmark-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {BLUE_PIXEL_BOOKMARK_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card blue-pixel-bookmark-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderRadius: `${slot.radius || 0}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder blue-pixel-bookmark-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Pixel borders, stickers & doodles overlay */}
          <img
            src="/frames/blue_pixel_bookmark_overlay.svg"
            alt="Blue Pixel Overlay"
            className="blue-pixel-bookmark-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="blue-pixel-bookmark-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#1e3a5f',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isDenimFriends) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-denim-friends denim-friends-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#1e3a5f'
          }}
        >
          {/* Layer 1: Blue denim + polka-dot mats background */}
          <img
            src="/frames/denim_friends_bg.svg"
            alt="Denim Friends Background"
            className="denim-friends-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive 4 Photo Slots */}
          <div
            className="denim-friends-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {DENIM_FRIENDS_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card denim-friends-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder denim-friends-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '44px', height: '44px' }}>
                        <Camera className="empty-slot-camera-icon" size={24} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '12px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Retro overlay graphics */}
          <img
            src="/frames/denim_friends_overlay.svg"
            alt="Denim Friends Overlay"
            className="denim-friends-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="denim-friends-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em',
              textShadow: '0 1px 3px rgba(0,0,0,0.8)'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isReceipt) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-receipt-strip receipt-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#fff9f1'
          }}
        >
          {/* Layer 1: Clean receipt paper background */}
          <img
            src="/frames/receipt_bg.svg"
            alt="Receipt Strip Background"
            className="receipt-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="receipt-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {RECEIPT_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card receipt-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder receipt-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '48px', height: '48px' }}>
                        <Camera className="empty-slot-camera-icon" size={28} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '13px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Vector Receipt Overlay (Header, Slot Borders, Barcode) */}
          <img
            src="/frames/receipt_overlay.svg"
            alt="Receipt Strip Overlay"
            className="receipt-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="receipt-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#141414',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isMaroonPolaroid) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-maroon-polaroid maroon-polaroid-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#fff9f1'
          }}
        >
          {/* Layer 1: Background texture/color */}
          <img
            src="/frames/maroon_polaroid_bg.svg"
            alt="Maroon Polaroid Background"
            className="maroon-polaroid-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="maroon-polaroid-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {MAROON_POLAROID_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card maroon-polaroid-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    transform: slot.rotate ? `rotate(${slot.rotate}deg)` : 'none',
                    transformOrigin: '0 0',
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder maroon-polaroid-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '48px', height: '48px' }}>
                        <Camera className="empty-slot-camera-icon" size={28} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '13px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Vector Overlay Artwork (Maroon Borders, Barcode, Top Header) */}
          <img
            src="/frames/maroon_polaroid_overlay.svg"
            alt="Maroon Polaroid Frame Overlay"
            className="maroon-polaroid-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Layer 4: Fixed Station Branding & Date */}
          <div
            className="maroon-polaroid-station-branding"
            style={{
              position: 'absolute',
              bottom: '18px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '14px',
              fontWeight: 700,
              color: '#6d020a',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isBookmark) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-bookmark-modern bookmark-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#004aad'
          }}
        >
          {/* Layer 1: Clean bookmark blue background */}
          <img
            src="/frames/bookmark_bg.svg"
            alt="Bookmark Background"
            className="bookmark-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="bookmark-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {BOOKMARK_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card bookmark-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    transform: slot.rotate ? `rotate(${slot.rotate}deg)` : 'none',
                    transformOrigin: '0 0',
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder bookmark-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '48px', height: '48px' }}>
                        <Camera className="empty-slot-camera-icon" size={28} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '13px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Clean transparent SVG overlay so frame borders cover photo edges */}
          <img
            src="/frames/bookmark_overlay.svg"
            alt="Bookmark Frame Overlay"
            className="bookmark-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Fixed Station Branding & Date */}
          <div
            className="bookmark-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              color: '#ffffff',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em',
              textShadow: '0 1px 3px rgba(0,0,0,0.8)'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    if (isScrapbook) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-scrapbook-story scrapbook-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#120f12'
          }}
        >
          {/* Layer 1: Authentic Scrapbook Textured Background & Red Card */}
          <img
            src="/frames/scrapbook_bg.svg"
            alt="Scrapbook Background Texture"
            className="scrapbook-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="scrapbook-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {SCRAPBOOK_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card scrapbook-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    transform: slot.rotate ? `rotate(${slot.rotate}deg)` : 'none',
                    transformOrigin: '0 0',
                    borderColor: isTarget ? '#0ea5e9' : 'transparent',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder scrapbook-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div className="empty-camera-circle" style={{ width: '48px', height: '48px' }}>
                        <Camera className="empty-slot-camera-icon" size={28} strokeWidth={1.5} />
                      </div>
                      <span className="empty-slot-label" style={{ fontSize: '13px', fontWeight: 700 }}>
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Overlay (White Scalloped Postage Stamp Borders, Barcode, Tapes, Stickers) */}
          <img
            src="/frames/scrapbook_overlay.svg"
            alt="Scrapbook Frame Overlay"
            className="scrapbook-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Fixed Station Branding & Date */}
          <div
            className="scrapbook-user-caption"
            style={{
              position: 'absolute',
              bottom: '18px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Gaegu", cursive',
              fontSize: '15px',
              fontWeight: 700,
              color: '#ffffff',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.08em',
              textShadow: '0 1px 3px rgba(0,0,0,0.8)'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }
    if (isNewspaper) {
      return (
        <div
          key={key}
          className="photobooth-strip-column layout-vintage-newspaper newspaper-strip-column"
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#f5efe6'
          }}
        >
          {/* Layer 1: Authentic Crinkled Newsprint Background */}
          <img
            src="/frames/newspaper_breaking_news_bg.svg"
            alt="Vintage Newspaper Texture"
            className="newspaper-bg-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Layer 2: Interactive Photo Slots */}
          <div
            className="newspaper-slots-layer"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 2
            }}
          >
            {NEWSPAPER_SLOTS.map((slot, i) => {
              const photoSrc = photos && photos[i];
              const isTarget = activeSlotIndex === i;

              return (
                <div
                  key={i}
                  className={`strip-photo-card newspaper-card-slot ${isTarget ? 'is-target-slot-highlight' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${slot.x}px`,
                    top: `${slot.y}px`,
                    width: `${slot.w}px`,
                    height: `${slot.h}px`,
                    borderColor: isTarget ? '#0ea5e9' : '#404040',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    backgroundColor: '#ffffff',
                    cursor: onSlotClick ? 'pointer' : 'default',
                    overflow: 'hidden'
                  }}
                  onClick={onSlotClick ? () => onSlotClick(i) : undefined}
                  title={onSlotClick ? `Slot ${i + 1} (Click to target for replacement)` : undefined}
                >
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={`Photobooth shot ${i + 1}`}
                      className="photo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: activeFilter?.cssFilter || 'none',
                        objectPosition: `center ${photoOffsets[i] !== undefined ? photoOffsets[i] : 50}%`
                      }}
                      draggable={false}
                    />
                  ) : (
                    <div className="empty-photo-placeholder newspaper-empty-placeholder">
                      <span className="slot-corner-mark top-left">⌜</span>
                      <span className="slot-corner-mark top-right">⌝</span>
                      <span className="slot-corner-mark bottom-left">⌞</span>
                      <span className="slot-corner-mark bottom-right">⌟</span>
                      <div
                        className="empty-camera-circle"
                        style={{
                          width: slot.w < 150 ? '36px' : '44px',
                          height: slot.w < 150 ? '36px' : '44px'
                        }}
                      >
                        <Camera
                          className="empty-slot-camera-icon"
                          size={slot.w < 150 ? 20 : 26}
                          strokeWidth={1.5}
                        />
                      </div>
                      <span
                        className="empty-slot-label"
                        style={{ fontSize: slot.w < 150 ? '11px' : '13px' }}
                      >
                        Pose {i + 1}
                      </span>
                    </div>
                  )}

                  {onSlotClick && (
                    <div className={`mock-slot-num-badge ${isTarget ? 'target-glow' : ''}`}>
                      <span>Slot {i + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Layer 3: Authentic Vector Masthead, Articles, Headlines, and Cutout Windows */}
          <img
            src="/frames/newspaper_breaking_news_overlay.svg"
            alt="Newspaper Editorial Overlay"
            className="newspaper-overlay-img"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 3
            }}
          />

          {/* Fixed Station Branding & Date */}
          <div
            className="newspaper-user-caption"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              width: '100%',
              textAlign: 'center',
              fontFamily: '"Gaegu", cursive',
              fontSize: '13px',
              fontWeight: 700,
              color: '#262626',
              pointerEvents: 'none',
              zIndex: 4,
              letterSpacing: '0.05em'
            }}
          >
            {formatBottomStationText(caption, dateText)}
          </div>
        </div>
      );
    }

    return (
      <div
        key={key}
        className={`photobooth-strip-column layout-${layout.id} ${theme.isCanvaFrame ? 'canva-strip-column' : ''} ${theme.sprocketHoles ? 'theme-sprocket-holes' : ''}`}
        style={{
          width: `${columnWidth}px`,
          height: `${baseHeight}px`,
          background: theme.gradient || theme.bg,
          color: theme.textColor,
          borderColor: theme.stripBorder || theme.accentColor
        }}
      >
        {/* Gingham Pattern Overlay */}
        {theme.gingham === 'trio' ? (
          <div className="pattern-gingham-bg gingham-trio" />
        ) : theme.gingham ? (
          <div className={`pattern-gingham-bg gingham-${theme.gingham}`} />
        ) : null}

        {/* Authentic Japanese Geometric & Anime Patterns */}
        {theme.checkerboardPattern && <div className="pattern-checkerboard-overlay" />}
        {theme.asanohaPattern && <div className="pattern-asanoha-overlay" />}

        {/* Top Header: Canva Vintage Cinema Ticket or Studio Character & Typography */}
        {theme.isCanvaFrame ? (
          <div className="canva-ticket-header-wrap">
            <img
              src="/frames/vintage_ticket_header.png"
              alt="Night Movie Ticket"
              className="canva-ticket-header-img"
            />
          </div>
        ) : (
          <div className={`strip-header layout-${layout.id} ${layout.id === 'polaroid-single' ? 'polaroid-header' : ''}`}>
            <div className="header-studio-brand">
              {theme.badge && !characterSvg && (
                <span className="studio-brand-icon">{theme.badge}</span>
              )}
              {characterSvg && (
                <div
                  className={`header-anime-art-avatar ${theme.characterArtKey === 'ppgTrio' ? 'avatar-wide' : ''}`}
                  dangerouslySetInnerHTML={{ __html: characterSvg }}
                />
              )}
              <div className="studio-title-stack">
                <span className="studio-main-title" style={{ color: theme.textColor }}>
                  {theme.headerText}
                </span>
                <span className="studio-sub-title" style={{ color: theme.textColor }}>
                  {theme.headerSub || 'PHOTO STUDIO EDITION • LIFE FOUR CUTS'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Photos Grid / Stack matching layout format */}
        <div className={`strip-photos-container layout-${layout.id} ${theme.isCanvaFrame ? 'canva-photos-grid' : ''}`}>
          {renderPhotoSlots()}
        </div>

        {/* Footer: Canva Vintage Barcode & Stars or Authentic Korean Studio Barcode & Meta */}
        {theme.isCanvaFrame ? (
          <div className="canva-ticket-footer-wrap">
            {caption && caption.trim() && (
              <div className="strip-user-caption canva-user-caption" style={{ color: theme.textColor }}>
                {caption}
              </div>
            )}
            <img
              src="/frames/vintage_ticket_footer.png"
              alt="Larana Studio Barcode & Stars"
              className="canva-ticket-footer-img"
            />
          </div>
        ) : (
          <div className={`strip-footer layout-${layout.id}`}>
            <div className="strip-user-caption" style={{ color: theme.textColor, fontWeight: 700 }}>
              {caption || DEFAULT_STATION_CAPTION}
            </div>
            <div className="strip-footer-metadata-row">
              <div className="strip-barcode-svg-wrap">
                <svg className="strip-barcode-svg" viewBox="0 0 140 24" preserveAspectRatio="none">
                  <rect x="0" y="0" width="3" height="24" fill="currentColor" />
                  <rect x="5" y="0" width="1.5" height="24" fill="currentColor" />
                  <rect x="9" y="0" width="4" height="24" fill="currentColor" />
                  <rect x="15" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="19" y="0" width="1" height="24" fill="currentColor" />
                  <rect x="22" y="0" width="3" height="24" fill="currentColor" />
                  <rect x="28" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="33" y="0" width="4" height="24" fill="currentColor" />
                  <rect x="40" y="0" width="1" height="24" fill="currentColor" />
                  <rect x="44" y="0" width="3" height="24" fill="currentColor" />
                  <rect x="49" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="54" y="0" width="1.5" height="24" fill="currentColor" />
                  <rect x="58" y="0" width="4" height="24" fill="currentColor" />
                  <rect x="65" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="69" y="0" width="3" height="24" fill="currentColor" />
                  <rect x="74" y="0" width="1" height="24" fill="currentColor" />
                  <rect x="78" y="0" width="3.5" height="24" fill="currentColor" />
                  <rect x="84" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="89" y="0" width="4" height="24" fill="currentColor" />
                  <rect x="96" y="0" width="1.5" height="24" fill="currentColor" />
                  <rect x="100" y="0" width="3" height="24" fill="currentColor" />
                  <rect x="106" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="111" y="0" width="3.5" height="24" fill="currentColor" />
                  <rect x="117" y="0" width="1" height="24" fill="currentColor" />
                  <rect x="121" y="0" width="4" height="24" fill="currentColor" />
                  <rect x="128" y="0" width="2" height="24" fill="currentColor" />
                  <rect x="133" y="0" width="3" height="24" fill="currentColor" />
                  <rect x="138" y="0" width="2" height="24" fill="currentColor" />
                </svg>
              </div>
              <div className="strip-footer-details" style={{ color: theme.textColor }}>
                <span className="strip-footer-serial">NO. {(dateText || getStationDateStr()).replace(/\./g, '-')}</span>
                <span className="strip-footer-dot">•</span>
                <span className="strip-footer-date">{dateText || getStationDateStr()}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="photobooth-preview-stage"
      onPointerMove={stickers.length > 0 ? handlePointerMove : undefined}
      onPointerUp={stickers.length > 0 ? handlePointerUp : undefined}
      onClick={() => setSelectedStickerId(null)}
    >
      <div
        className="photobooth-scaled-viewport"
        style={{
          width: `${previewWidth}px`,
          height: `${previewHeight}px`,
          backgroundColor: theme?.bg || '#f8fafc'
        }}
      >
        {!isFrameReady && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: theme?.bg || '#f8fafc',
              color: theme?.textColor || '#64748b',
              fontFamily: '"Fredoka", sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              zIndex: 5,
              pointerEvents: 'none',
              opacity: 0.85
            }}
          >
            Loading frame...
          </div>
        )}
        <div
          ref={stripContainerRef}
          className={`photobooth-strip-assembly layout-${layout.id} ${isTwin && layout.id === '4-cut-vertical' ? 'twin-mode' : ''} ${theme.isCanvaFrame ? 'canva-theme-assembly' : ''} ${isNewspaper ? 'newspaper-theme-assembly' : ''} ${isScrapbook ? 'scrapbook-theme-assembly' : ''} ${isBookmark ? 'bookmark-theme-assembly' : ''} ${isMaroonPolaroid ? 'maroon-polaroid-theme-assembly' : ''} ${isGrungeChaos ? 'grunge-chaos-theme-assembly' : ''} ${isPlayfulBrown ? 'playful-brown-theme-assembly' : ''} ${isPrettyMoments ? 'pretty-moments-theme-assembly' : ''}`}
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            background: theme?.bg || '#ffffff',
            opacity: isFrameReady ? 1 : 0,
            transition: 'opacity 0.14s ease-out'
          }}
        >
          {renderSingleStripColumn(`col-1-${layout.id}-${theme?.id || 'default'}`)}

          {isTwin && layout.id === '4-cut-vertical' && (
            <>
              <div className="strip-perforated-cut-line">
                <span className="scissors-icon">✂️</span>
              </div>
              {renderSingleStripColumn(`col-2-${layout.id}-${theme?.id || 'default'}`)}
            </>
          )}

          {/* Interactive Sticker Overlay Elements */}
          {stickers.map((stk) => {
            const isSelected = selectedStickerId === stk.id;
            return (
              <div
                key={stk.id}
                className={`placed-sticker ${isSelected ? 'selected' : ''}`}
                style={{
                  left: `${stk.x}px`,
                  top: `${stk.y}px`,
                  width: `${stk.size || 70}px`,
                  height: `${stk.size || 70}px`,
                  transform: `translate(-50%, -50%) rotate(${stk.rotation || 0}deg)`
                }}
                onPointerDown={(e) => handleStickerPointerDown(e, stk)}
              >
                <div
                  className="sticker-svg-render"
                  dangerouslySetInnerHTML={{ __html: stk.svg }}
                />

                {isSelected && (
                  <div className="sticker-action-handles">
                    <button
                      className="sticker-del-handle"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveSticker(stk.id);
                      }}
                      title="Delete Sticker"
                    >
                      <X size={14} />
                    </button>
                    <button
                      className="sticker-rot-handle"
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateSticker(stk.id, {
                          rotation: ((stk.rotation || 0) + 30) % 360
                        });
                      }}
                      title="Rotate Sticker"
                    >
                      <RotateCw size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {/* Doodle Layer */}
          {(doodleRef || isDoodleActive) && (
            <DoodleCanvas
              ref={doodleRef}
              width={baseWidth}
              height={baseHeight}
              isEnabled={isDoodleActive}
              currentColor={doodleColor}
              brushSize={doodleSize}
            />
          )}
        </div>
      </div>
    </div>
  );
}
