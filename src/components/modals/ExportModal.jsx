import React, { useEffect, useState } from 'react';
import { Download, Share2, X, Check } from 'lucide-react';
import {
  downloadDataUrl,
  canShareImageFiles,
  shareDataUrlAsFile
} from '../../utils/canvasExport';
import { playPop } from '../../utils/audio';

export default function ExportModal({ exportData, onClose }) {
  const [statusMsg, setStatusMsg] = useState('');
  const supportsShare = canShareImageFiles();

  useEffect(() => {
    if (!exportData) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exportData, onClose]);

  if (!exportData) return null;

  const handleShareOrSave = async () => {
    playPop();
    try {
      await shareDataUrlAsFile(exportData.dataUrl, exportData.filename);
      setStatusMsg('Saved / Shared!');
    } catch (err) {
      if (err?.name !== 'AbortError') {
        downloadDataUrl(exportData.dataUrl, exportData.filename);
        setStatusMsg('Download started');
      }
    }
  };

  const handleDirectDownload = () => {
    playPop();
    downloadDataUrl(exportData.dataUrl, exportData.filename);
    setStatusMsg('Download started');
  };

  return (
    <div
      className="coffee-qr-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-ready-title"
    >
      <div
        className="export-ready-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="coffee-qr-close-btn"
          onClick={onClose}
          aria-label="Close export preview"
        >
          <X size={18} />
        </button>

        <div className="export-ready-header">
          <h3 id="export-ready-title">Your Photo Strip is Ready!</h3>
          <p>Tap a button below, or press &amp; hold the image to save directly to your Photos.</p>
        </div>

        <div className="export-ready-img-wrap">
          <img
            src={exportData.dataUrl}
            alt="Exported Thort Hub Photo Strip"
            className="export-ready-img"
          />
        </div>

        <div className="export-ready-actions">
          {supportsShare && (
            <button
              type="button"
              className="export-ready-btn primary"
              onClick={handleShareOrSave}
            >
              <Share2 size={17} />
              <span>Save to Photos / Share</span>
            </button>
          )}

          <button
            type="button"
            className={`export-ready-btn ${supportsShare ? 'secondary' : 'primary'}`}
            onClick={handleDirectDownload}
          >
            <Download size={17} />
            <span>Download PNG</span>
          </button>
        </div>

        {statusMsg && (
          <div className="export-ready-status">
            <Check size={14} />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
}
