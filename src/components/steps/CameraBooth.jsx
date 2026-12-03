import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Camera,
  RefreshCw,
  Sparkles,
  Upload,
  Video,
  VideoOff,
  Timer,
  FlipHorizontal,
  AlertCircle,
  ArrowLeft,
  X,
  RotateCcw
} from 'lucide-react';
import { playCountdownBeep, playShutter, playSparkleFanfare, playPop } from '../../utils/audio';
import confetti from 'canvas-confetti';

export default function CameraBooth({
  onPhotosCaptured,
  onVideoCaptured,
  activeFilter,
  setActiveFilter,
  filters,
  samplePhotos,
  currentTheme,
  currentLayout,
  onBackToLayoutSelect
}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  const [hasCamera, setHasCamera] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [isMirrored, setIsMirrored] = useState(true);
  const [countdownDuration, setCountdownDuration] = useState(3); // 3s, 5s, or 0s
  const defaultShots = currentLayout?.slots === 1 ? 4 : (currentLayout?.slots === 6 ? 6 : (currentLayout?.slots === 3 ? 6 : 8));
  const [targetShotCount, setTargetShotCount] = useState(defaultShots);
  const [shootMode, setShootMode] = useState('auto'); // 'auto' | 'manual'
  const stopShootingRef = useRef(false);
  const [countdown, setCountdown] = useState(null);
  const [isShooting, setIsShooting] = useState(false);
  const [currentShotIndex, setCurrentShotIndex] = useState(0);
  const [capturedBatch, setCapturedBatch] = useState([]);
  const [flashActive, setFlashActive] = useState(false);
  const [recordBtsVideo, setRecordBtsVideo] = useState(true);
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);
  const [devices, setDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState('');

  // Start webcam
  const startCamera = useCallback(async (deviceId) => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      // Always request a true 4:3 landscape camera stream (even when phone is held portrait)
      // so the framing matches the landscape photostrip slots without looking tall or zoomed in.
      const videoConstraints = {
        aspectRatio: { ideal: 4 / 3 },
        width: { ideal: 1280 },
        height: { ideal: 960 },
        ...(deviceId
          ? { deviceId: { exact: deviceId } }
          : { facingMode: 'user' })
      };

      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: false
      });

      // Reset optical/digital zoom to the widest natural field of view when supported by the phone camera
      try {
        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack && typeof videoTrack.getCapabilities === 'function') {
          const caps = videoTrack.getCapabilities();
          if (caps?.zoom && typeof caps.zoom.min === 'number') {
            await videoTrack.applyConstraints({
              advanced: [{ zoom: caps.zoom.min }]
            });
          }
        }
      } catch {
        // Ignore if device/browser does not support zoom constraint
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasCamera(true);
      setCameraError(null);

      const devList = await navigator.mediaDevices.enumerateDevices();
      const videoDevs = devList.filter((d) => d.kind === 'videoinput');
      setDevices(videoDevs);
      if (!deviceId && videoDevs.length > 0) {
        setSelectedDeviceId(videoDevs[0].deviceId);
      }
    } catch (err) {
      console.warn('Webcam permission denied or error:', err);
      setHasCamera(false);
      setCameraError(err.message || 'Unable to access camera');
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const runCamera = async () => {
      if (isMounted) {
        await startCamera(selectedDeviceId);
      }
    };
    runCamera();

    return () => {
      isMounted = false;
      stopShootingRef.current = true;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [selectedDeviceId, startCamera]);

  // Capture single photo from stream (always outputs clean 4:3 landscape matching strip slots)
  const snapPhoto = () => {
    if (!videoRef.current) return null;
    const video = videoRef.current;
    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 960;

    // If a mobile browser still delivers a portrait stream while held upright,
    // extract a clean centered 4:3 landscape crop from the full sensor width.
    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;
    if (vh > vw) {
      sh = Math.round(vw * (3 / 4));
      sy = Math.round((vh - sh) / 2);
    }

    const canvas = document.createElement('canvas');
    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext('2d');

    ctx.save();
    if (isMirrored) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    ctx.restore();

    return canvas.toDataURL('image/jpeg', 0.92);
  };

  const hasFinishedRef = useRef(false);

  // Complete photo booth session cleanly and safely
  const completeSession = useCallback((finalPhotos) => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;

    setIsShooting(false);
    setCountdown(null);
    playSparkleFanfare();

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    // Stop BTS video recording
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.onstop = () => {
        if (recordedChunksRef.current.length > 0) {
          const videoBlob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
          onVideoCaptured(videoBlob);
        }
        setIsRecordingVideo(false);
      };
      try {
        mediaRecorderRef.current.stop();
      } catch {
        setIsRecordingVideo(false);
      }
    } else {
      setIsRecordingVideo(false);
    }

    if (finalPhotos && finalPhotos.length > 0) {
      onPhotosCaptured(finalPhotos);
    }
  }, [onPhotosCaptured, onVideoCaptured]);

  // Start Photo Shoot Sequence
  const startPhotoSession = async () => {
    if (isShooting) return;
    playPop();
    setIsShooting(true);
    hasFinishedRef.current = false;
    setCapturedBatch([]);
    setCurrentShotIndex(0);

    // Start Video Recording if BTS video enabled
    if (recordBtsVideo && streamRef.current && window.MediaRecorder) {
      try {
        recordedChunksRef.current = [];
        const options = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? { mimeType: 'video/webm;codecs=vp9' }
          : { mimeType: 'video/webm' };
        const recorder = new MediaRecorder(streamRef.current, options);
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            recordedChunksRef.current.push(e.data);
          }
        };
        recorder.start(250);
        mediaRecorderRef.current = recorder;
        setIsRecordingVideo(true);
      } catch (e) {
        console.warn('MediaRecorder error:', e);
      }
    }

    stopShootingRef.current = false;
    const collectedPhotos = [];

    for (let shot = 0; shot < targetShotCount; shot++) {
      if (stopShootingRef.current) break;
      setCurrentShotIndex(shot + 1);

      // Countdown loop
      for (let sec = countdownDuration; sec > 0; sec--) {
        if (stopShootingRef.current) break;
        setCountdown(sec);
        playCountdownBeep(sec === 1);
        await new Promise((r) => setTimeout(r, 1000));
      }

      if (stopShootingRef.current) break;
      setCountdown(null);
      // Trigger Flash & Shutter Sound
      setFlashActive(true);
      playShutter();
      setTimeout(() => setFlashActive(false), 200);

      // Snap
      const photo = snapPhoto();
      if (photo) {
        collectedPhotos.push(photo);
        setCapturedBatch([...collectedPhotos]);
      }

      // Rest interval between shots if not last shot
      if (shot < targetShotCount - 1 && !stopShootingRef.current) {
        await new Promise((r) => setTimeout(r, 1200));
      }
    }

    if (!stopShootingRef.current && collectedPhotos.length > 0) {
      completeSession(collectedPhotos);
    }
  };

  // Manual Snap mode: snap 1 photo at user pace
  const handleManualSnap = async () => {
    if (isShooting) return;
    setIsShooting(true);
    setCurrentShotIndex(capturedBatch.length + 1);

    // Optional quick countdown if user kept timer > 0
    if (countdownDuration > 0) {
      for (let sec = countdownDuration; sec > 0; sec--) {
        setCountdown(sec);
        playCountdownBeep(sec === 1);
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
    setCountdown(null);

    // Trigger flash & shutter
    setFlashActive(true);
    playShutter();
    setTimeout(() => setFlashActive(false), 200);

    const photo = snapPhoto();
    const nextBatch = [...capturedBatch];
    if (photo) {
      nextBatch.push(photo);
      setCapturedBatch(nextBatch);
    }
    setIsShooting(false);

    if (nextBatch.length >= targetShotCount) {
      completeSession(nextBatch);
    }
  };

  const handleDeleteShot = (e, index) => {
    e.stopPropagation();
    playPop();
    setCapturedBatch((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFinishEarly = () => {
    playPop();
    stopShootingRef.current = true;
    completeSession(capturedBatch);
  };

  const actionsRef = useRef({ startPhotoSession, handleManualSnap, isShooting, hasCamera, shootMode });
  useEffect(() => {
    actionsRef.current = { startPhotoSession, handleManualSnap, isShooting, hasCamera, shootMode };
  });

  // Keyboard shortcut: Spacebar triggers snap / start session
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && !e.repeat) {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
          const { isShooting: shooting, hasCamera: cam, shootMode: mode, startPhotoSession: startSeq, handleManualSnap: snapSingle } = actionsRef.current;
          if (!shooting && cam) {
            if (mode === 'auto') {
              startSeq();
            } else {
              snapSingle();
            }
          }
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    playPop();
    const readers = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve(ev.target.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((results) => {
      onPhotosCaptured(results.slice(0, targetShotCount));
    });
  };

  const handleUseSample = () => {
    playPop();
    onPhotosCaptured(samplePhotos.slice(0, targetShotCount));
  };

  // Reset filter back to raw original
  const handleResetFilter = () => {
    playPop();
    const noneFilter = filters.find((f) => f.id === 'none') || filters[0];
    setActiveFilter(noneFilter);
  };

  const hasFilterApplied = activeFilter && activeFilter.id !== 'none' && activeFilter.cssFilter !== 'none';

  return (
    <div className="camera-booth-wrapper">
      {/* Screen Flash Overlay */}
      <div className={`screen-flash ${flashActive ? 'active' : ''}`} />

      {/* Step Header with Back to Step 1 Button */}
      <div className="booth-top-wizard-header">
        <button className="back-step-btn" onClick={onBackToLayoutSelect}>
          <ArrowLeft size={16} />
          <span>Step 1: Change Frame / Theme</span>
        </button>
        <div className="booth-title-tag">
          <span className="booth-step-badge">Step 2 of 4 • Photo Booth</span>
          <span className="booth-theme-label">
            Shooting <strong>{targetShotCount} Poses</strong> • Pick your favorites next for <strong>{currentTheme.name}</strong>!
          </span>
        </div>
      </div>

      {/* Main Studio Viewport Card */}
      <div className="camera-viewport-card">
        <div className="camera-stream-container">
          {hasCamera ? (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`camera-video ${isMirrored ? 'mirrored' : ''}`}
                style={{ filter: activeFilter?.cssFilter || 'none' }}
              />
              {/* Framing Crop Guide Overlay matching photo slot proportions */}
              <div className="camera-framing-guide">
                <div className="guide-box">
                  <span className="guide-label">Photo Slot Framing</span>
                  <div className="guide-corner top-left" />
                  <div className="guide-corner top-right" />
                  <div className="guide-corner bottom-left" />
                  <div className="guide-corner bottom-right" />
                </div>
              </div>
            </>
          ) : (
            <div className="camera-fallback-screen">
              <div className="fallback-card">
                <AlertCircle size={48} className="fallback-icon" />
                <h3>Camera Permission or Preview</h3>
                <p>
                  {cameraError ||
                    'Please allow camera access to take your photobooth photos, or use cute sample poses below!'}
                </p>
                <div className="fallback-buttons">
                  <button className="primary-cute-btn" onClick={() => startCamera(selectedDeviceId)}>
                    <RefreshCw size={16} /> Allow Camera
                  </button>
                  <button className="secondary-cute-btn" onClick={handleUseSample}>
                    <Sparkles size={16} /> Use Cute Sample Photos
                  </button>
                  <label className="secondary-cute-btn upload-label">
                    <Upload size={16} /> Upload From Device
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Active Filter Overlay Badge with Instant Reset Button */}
          {hasFilterApplied && (
            <div className="filter-active-floating-tag">
              <span>Filter: {activeFilter.name}</span>
              <button
                className="filter-remove-badge-btn"
                onClick={handleResetFilter}
                title="Remove filter and restore original colors"
              >
                <X size={13} />
                <span>Remove</span>
              </button>
            </div>
          )}

          {/* Live Countdown Overlay */}
          {countdown !== null && (
            <div className="countdown-overlay">
              <div className="countdown-pulse-circle">
                <span className="countdown-number">{countdown}</span>
              </div>
              <span className="countdown-pose-tip">
                Pose {currentShotIndex} of {targetShotCount}! Strike a pose!
              </span>
            </div>
          )}

          {/* BTS Recording Badge */}
          {isRecordingVideo && (
            <div className="recording-indicator-badge">
              <span className="rec-dot" />
              <span>REC BTS MOMENT</span>
            </div>
          )}

          {/* Live Shot Counter Dots */}
          {isShooting && (
            <div className="shot-dots-bar">
              {Array.from({ length: targetShotCount }).map((_, i) => (
                <div
                  key={i}
                  className={`shot-dot ${
                    i < capturedBatch.length ? 'done' : i + 1 === currentShotIndex ? 'active' : ''
                  }`}
                />
              ))}
            </div>
          )}

          {/* Top Quick Camera Controls */}
          <div className="viewport-overlay-controls">
            <button
              className={`overlay-pill-btn ${isMirrored ? 'active' : ''}`}
              onClick={() => setIsMirrored(!isMirrored)}
              title="Mirror Camera"
            >
              <FlipHorizontal size={15} />
              <span>Mirror</span>
            </button>

            <button
              className={`overlay-pill-btn ${recordBtsVideo ? 'active' : ''}`}
              onClick={() => setRecordBtsVideo(!recordBtsVideo)}
              title="Record Behind the Scenes Video"
            >
              {recordBtsVideo ? <Video size={15} /> : <VideoOff size={15} />}
              <span>{recordBtsVideo ? 'BTS Video ON' : 'BTS Video OFF'}</span>
            </button>

            {devices.length > 1 && (
              <select
                className="device-select-pill"
                value={selectedDeviceId}
                onChange={(e) => setSelectedDeviceId(e.target.value)}
              >
                {devices.map((d, idx) => (
                  <option key={d.deviceId || idx} value={d.deviceId}>
                    {d.label || `Camera ${idx + 1}`}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Live Filter Bar with Clear "Original (No Filter)" Option */}
        <div className="live-filters-strip">
          <div className="strip-title">
            <span>Camera Filter:</span>
          </div>

          <div className="filter-pill-list">
            {filters.map((f) => {
              const isSelected = activeFilter.id === f.id;
              return (
                <button
                  key={f.id}
                  className={`filter-pill ${isSelected ? 'active' : ''} ${f.isNone ? 'none-filter-btn' : ''}`}
                  onClick={() => {
                    playPop();
                    setActiveFilter(f);
                  }}
                  title={f.subtitle}
                >
                  <span>{f.name}</span>
                  {f.isNone && isSelected && <span className="none-active-tag">Raw</span>}
                </button>
              );
            })}
          </div>

          {/* One-click Reset Filter button */}
          {hasFilterApplied && (
            <button
              className="quick-reset-filter-btn"
              onClick={handleResetFilter}
              title="Remove filter"
            >
              <RotateCcw size={13} />
              <span>Reset to Original</span>
            </button>
          )}
        </div>

        {/* Live Filmstrip Tray: Shows captured shots with instant delete / retake */}
        {capturedBatch.length > 0 && (
          <div className="booth-live-filmstrip-tray">
            <div className="filmstrip-tray-header">
              <span className="tray-title">
                Captured Shots ({capturedBatch.length}/{targetShotCount})
              </span>
              {capturedBatch.length >= (currentLayout.slots || 1) && (
                <button className="tray-proceed-btn" onClick={handleFinishEarly}>
                  <span>Pick & Arrange Poses ({capturedBatch.length} shots) →</span>
                </button>
              )}
            </div>
            <div className="filmstrip-thumbs-row">
              {capturedBatch.map((src, idx) => (
                <div key={idx} className="filmstrip-thumb-card">
                  <img src={src} alt={`Shot ${idx + 1}`} />
                  <span className="thumb-num-badge">#{idx + 1}</span>
                  <button
                    className="thumb-delete-btn"
                    onClick={(e) => handleDeleteShot(e, idx)}
                    title="Delete shot"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Photobooth Bottom Action Console */}
        <div className="booth-control-dock">
          {/* Shoot Mode & Shot Count */}
          <div className="control-group">
            <span className="control-label">Shoot Mode</span>
            <div className="toggle-group mode-toggle-group">
              <button
                className={`toggle-option ${shootMode === 'auto' ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setShootMode('auto');
                }}
                disabled={isShooting}
                title="Takes shots in sequence with timer"
              >
                Auto Timer
              </button>
              <button
                className={`toggle-option ${shootMode === 'manual' ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setShootMode('manual');
                }}
                disabled={isShooting}
                title="Take shots at your own pace with button or Spacebar"
              >
                Manual Snap
              </button>
            </div>

            <div className="target-shots-pills-row">
              <span className="shots-pills-label">Target:</span>
              {[4, 6, 8].map((cnt) => (
                <button
                  key={cnt}
                  className={`mini-shot-pill ${targetShotCount === cnt ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    setTargetShotCount(cnt);
                  }}
                  disabled={isShooting}
                >
                  {cnt} Shots
                </button>
              ))}
            </div>
          </div>

          {/* Shutter Button in Center */}
          <div className="shutter-center">
            <button
              className={`big-shutter-btn ${isShooting ? 'shooting' : ''}`}
              onClick={shootMode === 'auto' ? startPhotoSession : handleManualSnap}
              disabled={isShooting || !hasCamera}
              title={shootMode === 'auto' ? 'Start Photo Session' : 'Snap Photo'}
            >
              <div className="shutter-inner">
                <Camera size={34} />
              </div>
            </button>
            <span className="shutter-text">
              {isShooting
                ? `Snapping Shot ${currentShotIndex}/${targetShotCount}...`
                : shootMode === 'auto'
                ? `Start ${targetShotCount}-Shot Session`
                : `Snap Shot #${capturedBatch.length + 1} (or Spacebar)`}
            </span>
            <span className="spacebar-hint">Press Spacebar to snap at any time</span>

            {capturedBatch.length >= (currentLayout.slots || 1) && !isShooting && (
              <button
                className="finish-early-cute-btn"
                onClick={handleFinishEarly}
                title="Proceed to Step 3: Pick Poses"
              >
                <span>Done Posing ({capturedBatch.length} shots) →</span>
              </button>
            )}
          </div>

          {/* Timer & Alternatives */}
          <div className="control-group">
            <span className="control-label">Timer & Upload</span>
            <div className="toggle-group">
              <button
                className={`toggle-option ${countdownDuration === 0 ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setCountdownDuration(0);
                }}
                disabled={isShooting}
              >
                Instant
              </button>
              <button
                className={`toggle-option ${countdownDuration === 3 ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setCountdownDuration(3);
                }}
                disabled={isShooting}
              >
                <Timer size={14} /> 3s
              </button>
              <button
                className={`toggle-option ${countdownDuration === 5 ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setCountdownDuration(5);
                }}
                disabled={isShooting}
              >
                <Timer size={14} /> 5s
              </button>
              <label className="toggle-option upload-alt" title="Upload Photos">
                <Upload size={14} /> Upload
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>
        </div>

        {/* Quick Sample Photos Banner if camera unavailable */}
        {!hasCamera && (
          <div className="sample-quick-banner">
            <span>Don't have a webcam handy?</span>
            <button className="cute-text-btn" onClick={handleUseSample}>
              Click here to test with sample photos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
