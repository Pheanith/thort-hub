import React, { useState, useEffect } from 'react';
import { Coffee, X, QrCode } from 'lucide-react';
import { playPop } from '../../utils/audio';

export default function Footer() {
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrLoadError, setQrLoadError] = useState(false);

  useEffect(() => {
    if (!showQrModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowQrModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showQrModal]);

  const handleOpenModal = () => {
    playPop();
    setQrLoadError(false);
    setShowQrModal(true);
  };

  const handleCloseModal = () => {
    playPop();
    setShowQrModal(false);
  };

  return (
    <>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-credit-group">
            <span className="footer-brand-credit">
              <strong>Thort Hub</strong> by <strong>Pheanith</strong>
            </span>
          </div>

          <button
            type="button"
            className="footer-coffee-btn"
            onClick={handleOpenModal}
          >
            <Coffee size={15} />
            <span>Buy me a coffee</span>
          </button>
        </div>
      </footer>

      {showQrModal && (
        <div
          className="coffee-qr-backdrop"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="coffee-qr-title"
        >
          <div
            className="coffee-qr-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="coffee-qr-close-btn"
              onClick={handleCloseModal}
              aria-label="Close ABA QR popup"
            >
              <X size={18} />
            </button>

            <div className="coffee-qr-header">
              <div className="coffee-qr-icon-badge">
                <Coffee size={20} />
              </div>
              <h3 id="coffee-qr-title">Buy Pheanith a coffee</h3>
              <p>Scan with ABA Mobile or any KHQR app to support Thort Hub</p>
            </div>

            <div className="coffee-qr-frame">
              {!qrLoadError ? (
                <img
                  src="/aba-qr.png"
                  alt="Pheanith ABA KHQR Code"
                  className="coffee-qr-img"
                  onError={() => setQrLoadError(true)}
                />
              ) : (
                <div className="coffee-qr-placeholder">
                  <QrCode size={42} strokeWidth={1.5} />
                  <span>ABA QR not found yet</span>
                  <small>Save your QR image as <code>public/aba-qr.png</code></small>
                </div>
              )}
            </div>

            <p className="coffee-qr-footnote">
              Thanks for using Thort Hub — every coffee keeps it free!
            </p>
          </div>
        </div>
      )}
    </>
  );
}
