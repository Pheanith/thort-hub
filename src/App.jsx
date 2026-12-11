import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import StepLayoutSelect from './components/steps/StepLayoutSelect';
import CameraBooth from './components/steps/CameraBooth';
import StepPosePicker from './components/steps/StepPosePicker';
import PhotoStripPreview from './components/editor/PhotoStripPreview';
import EditorControls from './components/editor/EditorControls';
import GalleryModal from './components/modals/GalleryModal';
import ExportModal from './components/modals/ExportModal';
import PhotoCropModal from './components/modals/PhotoCropModal';
import { THEMES, LAYOUTS } from './data/themes';
import { FILTERS } from './data/filters';
import { SAMPLE_PHOTOS } from './data/samplePhotos';
import {
  renderStripToCanvas,
  downloadDataUrl,
  downloadVideoBlob,
  isMobileOrTabletDevice,
  getSlotAspectRatio
} from './utils/canvasExport';
import { DEFAULT_STATION_CAPTION, getStationDateStr } from './utils/date';
import {
  savePhotoStrip,
  getAllSavedPhotos,
  deleteSavedPhoto,
  saveSessionVideo,
  getAllSavedVideos,
  deleteSavedVideo
} from './utils/storage';
import { playPop, playSparkleFanfare, isSoundEnabled, toggleSound } from './utils/audio';
import { useLanguage } from './utils/languageContext';
import { preloadAllFrames } from './utils/framePreloader';
import confetti from 'canvas-confetti';

export default function App() {
  const { lang, toggleLanguage, t } = useLanguage();
  // Step 1: 'layout' -> Step 2: 'booth' -> Step 3: 'poses' -> Step 4: 'editor' | 'memory'
  const [activeTab, setActiveTab] = useState('layout');
  const [previousTab, setPreviousTab] = useState('layout');

  // Sound effects state
  const [isSoundMuted, setIsSoundMuted] = useState(!isSoundEnabled());

  // Color theme state ('light' | 'dark')
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('thort-hub-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('thort-hub-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Selection
  const [currentLayout, setCurrentLayout] = useState(LAYOUTS[0]);
  const [isTwin, setIsTwin] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(THEMES[0]);

  // Photos & BTS Video (starts empty so Step 1 shows sleek faded camera placeholders)
  const [allCapturedPhotos, setAllCapturedPhotos] = useState([]);
  const [originalCapturedPhotos, setOriginalCapturedPhotos] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [recordedVideo, setRecordedVideo] = useState(null);

  // Active manual crop modal state: { photoIdx, slotIdx }
  const [cropSession, setCropSession] = useState(null);

  // Filters & Customizations
  const [currentFilter, setCurrentFilter] = useState(FILTERS[0]); // 'none' Original (No Filter)
  const caption = DEFAULT_STATION_CAPTION;
  const dateText = getStationDateStr();
  const [photoOffsets, setPhotoOffsets] = useState([50, 50, 50, 50, 50, 50]);
  const [targetedSlot, setTargetedSlot] = useState(0);

  // Stickers & Doodles
  const [stickers, setStickers] = useState([]);
  const [isDoodleActive, setIsDoodleActive] = useState(false);
  const [doodleColor, setDoodleColor] = useState('#0ea5e9');
  const [doodleSize, setDoodleSize] = useState(5);
  const doodleRef = useRef(null);

  // Storage & Toast
  const [savedPhotos, setSavedPhotos] = useState([]);
  const [savedVideos, setSavedVideos] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportModalData, setExportModalData] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  useEffect(() => {
    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const responsiveEditorHeight = Math.max(460, Math.min(680, viewportHeight - 240));

  useEffect(() => {
    preloadAllFrames(THEMES, THEMES[0]?.id);
  }, []);

  useEffect(() => {
    async function loadSavedData() {
      const p = await getAllSavedPhotos();
      const v = await getAllSavedVideos();
      setSavedPhotos(p);
      setSavedVideos(v);
    }
    loadSavedData();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleSound = () => {
    const newState = toggleSound();
    setIsSoundMuted(!newState);
    if (newState) {
      playPop();
      showToast(t('toast.soundOn'));
    } else {
      showToast(t('toast.soundOff'));
    }
  };

  const handleToggleTheme = () => {
    playPop();
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(next === 'dark' ? t('toast.darkOn') : t('toast.lightOn'));
      return next;
    });
  };

  const handleToggleLanguage = () => {
    playPop();
    const nextLang = lang === 'en' ? 'km' : 'en';
    toggleLanguage();
    showToast(nextLang === 'km' ? t('toast.langKm') : t('toast.langEn'));
  };

  const handleUndoDoodle = () => {
    playPop();
    if (doodleRef.current) {
      doodleRef.current.undo();
    }
  };

  // Derive active photos array for the chosen layout slots
  const displayPhotos = Array.from({ length: currentLayout.slots }).map((_, slotIdx) => {
    const photoIdx = selectedIndices[slotIdx];
    if (photoIdx !== undefined && allCapturedPhotos[photoIdx]) {
      return allCapturedPhotos[photoIdx];
    }
    if (allCapturedPhotos.length > 0) {
      return allCapturedPhotos[slotIdx % allCapturedPhotos.length] || allCapturedPhotos[0];
    }
    return null;
  });

  // Helper to adjust selected indices and sync matching theme when layout changes
  const handleLayoutChange = (newLayout) => {
    setCurrentLayout(newLayout);
    const matchingTheme = THEMES.find((item) => item.id === `${newLayout.id}-theme`);
    if (matchingTheme) {
      setCurrentTheme(matchingTheme);
    }
    if (newLayout.id !== '4-cut-vertical') {
      setIsTwin(false);
    }
    const slots = newLayout.slots;
    setTargetedSlot((prev) => (prev >= slots ? 0 : prev));
    const poolLen = allCapturedPhotos.length;
    if (poolLen === 0) {
      setSelectedIndices([]);
      return;
    }
    let next = [...selectedIndices].filter((idx) => idx < poolLen);
    if (next.length > slots) {
      next = next.slice(0, slots);
    } else {
      while (next.length < slots && next.length < poolLen) {
        const unused = Array.from({ length: poolLen }, (_, i) => i).find((i) => !next.includes(i));
        if (unused !== undefined) {
          next.push(unused);
        } else {
          next.push(next.length % poolLen);
        }
      }
    }
    setSelectedIndices(next);
  };

  // Toggle or pick a photo from the 8 shots
  const handleToggleSelectPhoto = (photoIdx, targetSlotIdx = null) => {
    playPop();
    const slots = currentLayout.slots;
    const poolLen = allCapturedPhotos.length;
    let next = [...selectedIndices];

    // Ensure next is populated to slots length
    while (next.length < slots) {
      const unused = Array.from({ length: poolLen }, (_, i) => i).find((i) => !next.includes(i));
      next.push(unused !== undefined ? unused : next.length % poolLen);
    }

    const existingSlot = next.indexOf(photoIdx);

    // If explicit target slot provided
    if (targetSlotIdx !== null && targetSlotIdx >= 0 && targetSlotIdx < slots) {
      if (existingSlot !== -1) {
        // Swap slots
        const oldPhotoAtTarget = next[targetSlotIdx];
        next[targetSlotIdx] = photoIdx;
        next[existingSlot] = oldPhotoAtTarget;
      } else {
        next[targetSlotIdx] = photoIdx;
      }
      setSelectedIndices(next);
      return;
    }

    // Toggle logic
    if (existingSlot !== -1) {
      if (next.length <= 1) {
        showToast('At least 1 photo must be selected!');
        return;
      }
      // Remove from selected
      next = next.filter((idx) => idx !== photoIdx);
      setSelectedIndices(next);
    } else {
      // Add or replace
      if (next.length < slots) {
        setSelectedIndices([...next, photoIdx]);
      } else {
        // Replace last slot by default
        next[next.length - 1] = photoIdx;
        setSelectedIndices(next);
      }
    }
  };

  // Auto select best/first N poses
  const handleAutoSelectBest = () => {
    playPop();
    const slots = currentLayout.slots;
    const next = Array.from({ length: slots }, (_, i) => i % allCapturedPhotos.length);
    setSelectedIndices(next);
    showToast(`Selected top ${slots} poses!`);
  };

  // Randomly shuffle selection
  const handleShuffleSelection = () => {
    playPop();
    const pool = Array.from({ length: allCapturedPhotos.length }, (_, i) => i);
    const shuffled = pool.sort(() => 0.5 - Math.random());
    setSelectedIndices(shuffled.slice(0, currentLayout.slots));
    showToast('Shuffled poses selection');
  };

  // Navigation tab switcher that tracks previous tab for memory modal
  const handleTabChange = (newTab) => {
    if ((newTab === 'poses' || newTab === 'editor') && allCapturedPhotos.length === 0) {
      showToast('Please enter the booth or upload photos first');
      setActiveTab('booth');
      return;
    }
    if (newTab === 'memory') {
      setPreviousTab(activeTab);
    }
    setActiveTab(newTab);
  };

  // Update vertical framing offset (0-100%, 50% default) for a slot
  const handleUpdatePhotoOffset = (slotIdx, val) => {
    setPhotoOffsets((prev) => {
      const next = [...prev];
      next[slotIdx] = val;
      return next;
    });
  };

  // Direct photo upload from device files (auto-crop by default; users can manually crop in Step 3 or Step 4)
  const handleDirectUpload = (files) => {
    const fileList = Array.from(files || []);
    if (!fileList.length) return;
    playPop();
    const readers = fileList.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve(ev.target.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((results) => {
      setAllCapturedPhotos(results);
      setOriginalCapturedPhotos(results);
      const slots = currentLayout.slots;
      const initialSelected = Array.from(
        { length: Math.min(slots, results.length) },
        (_, i) => i
      );
      setSelectedIndices(initialSelected);
      setActiveTab('poses');
      showToast(`Uploaded ${results.length} photos`);
    });
  };

  // Open manual cropper for any photo (from Step 3 or Step 4)
  const handleOpenSingleCrop = (photoIdx, slotIdx = null) => {
    if (photoIdx === undefined || photoIdx === null || !allCapturedPhotos[photoIdx]) return;
    playPop();
    const resolvedSlot = slotIdx !== null ? slotIdx : Math.max(0, selectedIndices.indexOf(photoIdx));
    setCropSession({
      photoIdx,
      slotIdx: resolvedSlot
    });
  };

  const handleApplyCropResult = (croppedDataUrl) => {
    if (!cropSession) return;
    const { photoIdx, slotIdx } = cropSession;
    setAllCapturedPhotos((prev) => {
      const next = [...prev];
      next[photoIdx] = croppedDataUrl;
      return next;
    });
    // Reset vertical offset for this slot so the exact manual crop renders centered
    handleUpdatePhotoOffset(slotIdx, 50);
    setCropSession(null);
    showToast(`Slot ${slotIdx + 1} cropped`);
  };

  const handleResetPhotoToAutoCrop = (photoIdx, slotIdx = null) => {
    if (photoIdx === undefined || photoIdx === null) return;
    const orig = originalCapturedPhotos[photoIdx];
    if (orig) {
      setAllCapturedPhotos((prev) => {
        const next = [...prev];
        next[photoIdx] = orig;
        return next;
      });
    }
    if (slotIdx !== null) {
      handleUpdatePhotoOffset(slotIdx, 50);
    }
    setCropSession(null);
    showToast('Reset to Auto-Crop');
  };

  // Step 1 -> Step 2: Proceed to Camera Booth
  const handleProceedToCamera = () => {
    playPop();
    setActiveTab('booth');
  };

  // Step 2 -> Step 3: When photos captured in CameraBooth, proceed directly to Step 3: Pick Poses!
  const handlePhotosCaptured = (newPhotos) => {
    setAllCapturedPhotos(newPhotos);
    setOriginalCapturedPhotos(newPhotos);
    const slots = currentLayout.slots;
    const initialSelected = Array.from(
      { length: Math.min(slots, newPhotos.length) },
      (_, i) => i
    );
    setSelectedIndices(initialSelected);
    setActiveTab('poses'); // Advance directly to Step 3
    showToast(`${newPhotos.length} photos captured`);
  };

  // Step 3 -> Step 4: Proceed to Decorator Studio
  const handleProceedToEditor = () => {
    playPop();
    setActiveTab('editor');
  };

  // When BTS video captured in CameraBooth
  const handleVideoCaptured = async (videoBlob) => {
    setRecordedVideo(videoBlob);
    const saved = await saveSessionVideo({ videoBlob, duration: 10 });
    if (saved) {
      setSavedVideos((prev) => [saved, ...prev]);
      showToast('Behind-the-scenes video recorded');
    }
  };

  // Sticker actions
  const handleAddSticker = (stickerTemplate) => {
    const newStk = {
      id: `stk_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      svg: stickerTemplate.svg,
      name: stickerTemplate.name,
      x: 160,
      y: 320 + Math.random() * 160,
      size: 65,
      rotation: Math.floor(Math.random() * 20) - 10
    };
    setStickers((prev) => [...prev, newStk]);
    showToast(`Added sticker: ${stickerTemplate.name}!`);
  };

  const handleUpdateSticker = (id, updates) => {
    setStickers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  };

  const handleRemoveSticker = (id) => {
    playPop();
    setStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearStickers = () => {
    playPop();
    setStickers([]);
  };

  const handleClearDoodles = () => {
    playPop();
    if (doodleRef.current) {
      doodleRef.current.clearCanvas();
    }
  };

  // Export as High-Res PNG
  const handleExportPng = async () => {
    if (isExporting) return;
    setIsExporting(true);
    playPop();

    try {
      const doodleCanvas = doodleRef.current ? doodleRef.current.getCanvas() : null;
      const dataUrl = await renderStripToCanvas({
        photos: displayPhotos,
        theme: currentTheme,
        layout: currentLayout,
        caption,
        dateText,
        filter: currentFilter,
        stickers,
        doodleCanvas,
        isTwin,
        photoOffsets
      });

      const filename = `thorthub-${currentTheme.id}-${Date.now()}.png`;
      const isMobile = isMobileOrTabletDevice();

      if (isMobile) {
        // On phones & tablets, show the Export modal so Save to Photos (Web Share API),
        // Download PNG (fresh user tap), and Press & Hold all work reliably across iOS/Android/WebViews.
        setExportModalData({ dataUrl, filename });
      } else {
        downloadDataUrl(dataUrl, filename);
      }
      playSparkleFanfare();

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }

      const saved = await savePhotoStrip({
        dataUrl,
        themeId: currentTheme.id,
        themeName: currentTheme.name,
        layout: currentLayout.name,
        caption
      });
      if (saved) {
        setSavedPhotos((prev) => [saved, ...prev]);
      }

      showToast('Photo strip exported and saved to Memory Book');
    } catch (err) {
      console.error('Export error:', err);
      showToast('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // Export BTS Video
  const handleExportVideo = () => {
    if (!recordedVideo) return;
    playPop();
    downloadVideoBlob(recordedVideo, `thorthub-bts-moment-${Date.now()}.webm`);
    showToast('Behind-the-scenes video downloaded');
  };

  const handleSaveToMemory = async () => {
    playPop();
    try {
      const doodleCanvas = doodleRef.current ? doodleRef.current.getCanvas() : null;
      const dataUrl = await renderStripToCanvas({
        photos: displayPhotos,
        theme: currentTheme,
        layout: currentLayout,
        caption,
        dateText,
        filter: currentFilter,
        stickers,
        doodleCanvas,
        isTwin,
        photoOffsets
      });

      const saved = await savePhotoStrip({
        dataUrl,
        themeId: currentTheme.id,
        themeName: currentTheme.name,
        layout: currentLayout.name,
        caption
      });

      if (saved) {
        setSavedPhotos((prev) => [saved, ...prev]);
        playSparkleFanfare();
        showToast(t('toast.savedMemory'));
      }
    } catch (e) {
      console.error(e);
      showToast(t('toast.saveFailed'));
    }
  };

  const handleDeletePhoto = async (id) => {
    await deleteSavedPhoto(id);
    setSavedPhotos((prev) => prev.filter((p) => p.id !== id));
    showToast(t('toast.photoDeleted'));
  };

  const handleDeleteVideo = async (id) => {
    await deleteSavedVideo(id);
    setSavedVideos((prev) => prev.filter((v) => v.id !== id));
    showToast(t('toast.videoDeleted'));
  };

  const handleFinishAndReset = () => {
    playPop();
    setAllCapturedPhotos([]);
    setOriginalCapturedPhotos([]);
    setSelectedIndices([]);
    setRecordedVideo(null);
    setCropSession(null);
    setCurrentFilter(FILTERS[0]);
    setPhotoOffsets([50, 50, 50, 50, 50, 50]);
    setTargetedSlot(0);
    setStickers([]);
    setIsDoodleActive(false);
    if (doodleRef.current) {
      doodleRef.current.clearCanvas();
    }
    setExportModalData(null);
    setActiveTab('layout');
    showToast(t('toast.sessionCleared'));
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="floating-toast">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        savedCount={savedPhotos.length + savedVideos.length}
        isSoundMuted={isSoundMuted}
        onToggleSound={handleToggleSound}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onToggleLanguage={handleToggleLanguage}
      />

      {/* Main Content Area */}
      <main className="main-viewport">
        {/* STEP 1: Choose Frame Layout & Theme */}
        {activeTab === 'layout' && (
          <StepLayoutSelect
            currentLayout={currentLayout}
            setCurrentLayout={handleLayoutChange}
            isTwin={isTwin}
            setIsTwin={setIsTwin}
            currentTheme={currentTheme}
            setCurrentTheme={setCurrentTheme}
            displayPhotos={displayPhotos}
            currentFilter={currentFilter}
            caption={caption}
            dateText={dateText}
            onProceedToCamera={handleProceedToCamera}
            onUploadPhotos={handleDirectUpload}
            photoOffsets={photoOffsets}
          />
        )}

        {/* STEP 2: Camera Booth Studio */}
        {activeTab === 'booth' && (
          <CameraBooth
            onPhotosCaptured={handlePhotosCaptured}
            onVideoCaptured={handleVideoCaptured}
            activeFilter={currentFilter}
            setActiveFilter={setCurrentFilter}
            filters={FILTERS}
            samplePhotos={SAMPLE_PHOTOS}
            currentTheme={currentTheme}
            currentLayout={currentLayout}
            onBackToLayoutSelect={() => {
              playPop();
              setActiveTab('layout');
            }}
          />
        )}

        {/* STEP 3: Pick & Arrange Poses */}
        {activeTab === 'poses' && (
          <StepPosePicker
            allCapturedPhotos={allCapturedPhotos}
            currentLayout={currentLayout}
            setCurrentLayout={handleLayoutChange}
            selectedIndices={selectedIndices}
            displayPhotos={displayPhotos}
            onToggleSelectPhoto={handleToggleSelectPhoto}
            onAutoSelectBest={handleAutoSelectBest}
            onShuffleSelection={handleShuffleSelection}
            currentTheme={currentTheme}
            isTwin={isTwin}
            currentFilter={currentFilter}
            caption={caption}
            dateText={dateText}
            onProceedToEditor={handleProceedToEditor}
            onRetakePhotos={() => {
              playPop();
              setActiveTab('booth');
            }}
            photoOffsets={photoOffsets}
            onUpdatePhotoOffset={handleUpdatePhotoOffset}
            onCropPhoto={handleOpenSingleCrop}
          />
        )}

        {/* STEP 4: Photo Strip Studio & Editor */}
        {activeTab === 'editor' && (
          <div className="editor-studio-layout">
            <div className="editor-preview-stage-card">
              <div className="editor-preview-header-bar">
                <div className="showcase-title-group">
                  <span className="showcase-step-label">Live Photostrip Studio</span>
                  <h4>{currentTheme.name}</h4>
                  <span className="showcase-meta-tag">
                    {currentLayout.name}
                    {isTwin && currentLayout.id === '4-cut-vertical' ? ' • Twin Print' : ''}
                    {' • Tap any photo slot to swap or crop'}
                  </span>
                </div>
                <span className="editor-format-pill">{currentLayout.slots} Poses</span>
              </div>

              <div className="editor-real-stage-wrapper">
                <PhotoStripPreview
                  photos={displayPhotos}
                  theme={currentTheme}
                  layout={currentLayout}
                  isTwin={isTwin}
                  activeFilter={currentFilter}
                  caption={caption}
                  dateText={dateText}
                  stickers={stickers}
                  onUpdateSticker={handleUpdateSticker}
                  onRemoveSticker={handleRemoveSticker}
                  isDoodleActive={isDoodleActive}
                  doodleColor={doodleColor}
                  doodleSize={doodleSize}
                  doodleRef={doodleRef}
                  photoOffsets={photoOffsets}
                  onSlotClick={(slotIdx) => {
                    playPop();
                    setTargetedSlot(slotIdx);
                  }}
                  activeSlotIndex={targetedSlot}
                  maxHeight={responsiveEditorHeight}
                  maxWidth={580}
                />
              </div>
            </div>

            <EditorControls
              currentTheme={currentTheme}
              setCurrentTheme={setCurrentTheme}
              currentLayout={currentLayout}
              setCurrentLayout={handleLayoutChange}
              isTwin={isTwin}
              setIsTwin={setIsTwin}
              currentFilter={currentFilter}
              setCurrentFilter={setCurrentFilter}
              allCapturedPhotos={allCapturedPhotos}
              selectedIndices={selectedIndices}
              onToggleSelectPhoto={handleToggleSelectPhoto}
              onAutoSelectBest={handleAutoSelectBest}
              onShuffleSelection={handleShuffleSelection}
              onAddSticker={handleAddSticker}
              stickersCount={stickers.length}
              onClearStickers={handleClearStickers}
              isDoodleActive={isDoodleActive}
              setIsDoodleActive={setIsDoodleActive}
              doodleColor={doodleColor}
              setDoodleColor={setDoodleColor}
              doodleSize={doodleSize}
              setDoodleSize={setDoodleSize}
              onClearDoodles={handleClearDoodles}
              onUndoDoodle={handleUndoDoodle}
              onExportPng={handleExportPng}
              onExportVideo={handleExportVideo}
              hasVideo={!!recordedVideo}
              onSaveToMemory={handleSaveToMemory}
              onRetakePhotos={() => {
                playPop();
                setActiveTab('booth');
              }}
              onBackToPoses={() => {
                playPop();
                setActiveTab('poses');
              }}
              onFinishAndReset={handleFinishAndReset}
              isExporting={isExporting}
              photoOffsets={photoOffsets}
              onUpdatePhotoOffset={handleUpdatePhotoOffset}
              onCropPhoto={handleOpenSingleCrop}
              onResetPhotoCrop={handleResetPhotoToAutoCrop}
              targetedSlot={targetedSlot}
              setTargetedSlot={setTargetedSlot}
            />
          </div>
        )}

        {/* My Memory Book Modal */}
        <GalleryModal
          isOpen={activeTab === 'memory'}
          onClose={() => setActiveTab(previousTab || 'layout')}
          savedPhotos={savedPhotos}
          savedVideos={savedVideos}
          onDeletePhoto={handleDeletePhoto}
          onDeleteVideo={handleDeleteVideo}
        />
        {/* Mobile / Tablet Save & Share Export Modal */}
        <ExportModal
          exportData={exportModalData}
          onClose={() => setExportModalData(null)}
          onFinishAndReset={handleFinishAndReset}
        />

        {/* Optional Manual Photo Cropper Modal */}
        <PhotoCropModal
          isOpen={!!cropSession}
          photoSrc={
            cropSession
              ? (originalCapturedPhotos[cropSession.photoIdx] || allCapturedPhotos[cropSession.photoIdx])
              : null
          }
          aspectRatio={getSlotAspectRatio(currentLayout.id, cropSession?.slotIdx ?? 0)}
          title={
            cropSession
              ? t('crop.slotTitle', { slot: cropSession.slotIdx + 1 })
              : t('crop.defaultTitle')
          }
          onApplyCrop={handleApplyCropResult}
          onUseAutoCrop={() =>
            cropSession && handleResetPhotoToAutoCrop(cropSession.photoIdx, cropSession.slotIdx)
          }
          onClose={() => setCropSession(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
