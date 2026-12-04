import React, { useState, useEffect, useMemo } from 'react';
import { BookHeart, Download, Trash2, Video, Image as ImageIcon, X } from 'lucide-react';
import { downloadDataUrl, downloadVideoBlob } from '../../utils/canvasExport';
import { playPop } from '../../utils/audio';
import { useLanguage } from '../../utils/languageContext';

function VideoItem({ item, formatDate, onDeleteVideo, t }) {
  const videoUrl = useMemo(() => {
    if (!item.videoBlob) return '';
    return URL.createObjectURL(item.videoBlob);
  }, [item.videoBlob]);

  useEffect(() => {
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  return (
    <div className="memory-video-card">
      <div className="video-player-wrap">
        {videoUrl && (
          <video
            src={videoUrl}
            controls
            playsInline
            className="bts-video-tag"
          />
        )}
      </div>
      <div className="video-card-footer">
        <div className="strip-meta">
          <span className="strip-meta-theme">{t('gallery.btsMoment', { duration: item.duration })}</span>
          <span className="strip-meta-date">{formatDate(item.timestamp)}</span>
        </div>
        <div className="strip-card-actions">
          <button
            className="icon-action-btn"
            title={t('gallery.downloadHighRes')}
            onClick={() => downloadVideoBlob(item.videoBlob, `thorthub-bts-${item.id}.webm`)}
          >
            <Download size={15} />
          </button>
          <button
            className="icon-action-btn delete"
            title={t('common.delete')}
            onClick={() => onDeleteVideo(item.id)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GalleryModal({
  isOpen,
  onClose,
  savedPhotos,
  savedVideos,
  onDeletePhoto,
  onDeleteVideo
}) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('photos'); // 'photos' | 'videos'
  const [lightboxItem, setLightboxItem] = useState(null);

  if (!isOpen) return null;

  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="memory-book-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <BookHeart className="modal-icon" size={24} />
            <div>
              <h3>{t('gallery.title')}</h3>
              <p>{t('gallery.subtitle')}</p>
            </div>
          </div>
          <button className="close-circle-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="modal-tab-bar">
          <button
            className={`modal-tab ${activeTab === 'photos' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setActiveTab('photos');
            }}
          >
            <ImageIcon size={16} />
            <span>{t('gallery.photoStrips', { count: savedPhotos.length })}</span>
          </button>
          <button
            className={`modal-tab ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setActiveTab('videos');
            }}
          >
            <Video size={16} />
            <span>{t('gallery.btsVideos', { count: savedVideos.length })}</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="modal-content-scroll">
          {activeTab === 'photos' ? (
            savedPhotos.length === 0 ? (
              <div className="empty-memory-state">
                <ImageIcon size={36} className="empty-state-icon" />
                <h4>{t('gallery.emptyPhotosTitle')}</h4>
                <p>{t('gallery.emptyPhotosDesc')}</p>
              </div>
            ) : (
              <div className="memory-photo-grid">
                {savedPhotos.map((item) => (
                  <div key={item.id} className="memory-strip-card">
                    <div
                      className="strip-thumbnail-wrapper"
                      onClick={() => setLightboxItem(item)}
                    >
                      <img src={item.dataUrl} alt="Photobooth Strip" className="strip-thumb-img" />
                      <div className="thumb-hover-overlay">
                        <span>{t('gallery.clickToView')}</span>
                      </div>
                    </div>
                    <div className="strip-card-footer">
                      <div className="strip-meta">
                        <span className="strip-meta-theme">{item.themeName || 'Cute Strip'}</span>
                        <span className="strip-meta-date">{formatDate(item.timestamp)}</span>
                      </div>
                      <div className="strip-card-actions">
                        <button
                          className="icon-action-btn"
                          title={t('gallery.downloadHighRes')}
                          onClick={() => downloadDataUrl(item.dataUrl, `thorthub-${item.id}.png`)}
                        >
                          <Download size={15} />
                        </button>
                        <button
                          className="icon-action-btn delete"
                          title={t('common.delete')}
                          onClick={() => onDeletePhoto(item.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : savedVideos.length === 0 ? (
            <div className="empty-memory-state">
              <Video size={36} className="empty-state-icon" />
              <h4>{t('gallery.emptyVideosTitle')}</h4>
              <p>{t('gallery.emptyVideosDesc')}</p>
            </div>
          ) : (
            <div className="memory-video-grid">
              {savedVideos.map((v) => (
                <VideoItem
                  key={v.id}
                  item={v}
                  formatDate={formatDate}
                  onDeleteVideo={onDeleteVideo}
                  t={t}
                />
              ))}
            </div>
          )}
        </div>

        {/* Lightbox Modal for enlarged photo strip view */}
        {lightboxItem && (
          <div className="lightbox-backdrop" onClick={() => setLightboxItem(null)}>
            <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close-btn" onClick={() => setLightboxItem(null)}>
                <X size={20} />
              </button>
              <img
                src={lightboxItem.dataUrl}
                alt="Enlarged Photobooth Strip"
                className="lightbox-strip-img"
              />
              <div className="lightbox-actions-bar">
                <button
                  className="primary-cute-btn"
                  onClick={() =>
                    downloadDataUrl(lightboxItem.dataUrl, `thorthub-${lightboxItem.id}.png`)
                  }
                >
                  <Download size={16} /> {t('gallery.downloadHighRes')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
