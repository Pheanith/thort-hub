import React from 'react';
import { Camera, BookHeart, Palette, Layers, CheckCircle2, Volume2, VolumeX } from 'lucide-react';
import { playPop } from '../utils/audio';

export default function Navbar({
  activeTab,
  setActiveTab,
  savedCount,
  isSoundMuted = false,
  onToggleSound
}) {
  const handleTab = (tab) => {
    playPop();
    setActiveTab(tab);
  };

  const steps = [
    { id: 'layout', label: '1. Format', desc: 'Choose Format', icon: Layers },
    { id: 'booth', label: '2. Shoot', desc: 'Pose & Shoot', icon: Camera },
    { id: 'poses', label: '3. Poses', desc: 'Pick & Arrange', icon: CheckCircle2 },
    { id: 'editor', label: '4. Decorate', desc: 'Style & Export', icon: Palette }
  ];

  return (
    <header className="navbar-container">
      <div className="navbar-brand" onClick={() => handleTab('layout')}>
        <div className="brand-icon-wrapper">
          <img src="/logo.svg" alt="Thort Hub Logo" className="brand-logo-img" />
          <span className="brand-sparkle">✨</span>
        </div>
        <div className="brand-text-group">
          <span className="brand-title">Thort Hub</span>
          <span className="brand-badge">📸 Life4Cuts • Photobooth Studio</span>
        </div>
      </div>

      <nav className="navbar-nav">
        <div className="navbar-stepper-bar">
          {steps.map((st) => {
            const Icon = st.icon;
            const isActive = activeTab === st.id;
            return (
              <button
                key={st.id}
                className={`nav-btn nav-step-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleTab(st.id)}
                title={st.desc}
              >
                <Icon size={16} />
                <span className="nav-label-desktop">{st.label}</span>
                <span className="nav-label-mobile">{st.label.replace(/^\d+\.\s*/, '')}</span>
              </button>
            );
          })}
        </div>

        <button
          className={`nav-btn memory-nav-btn ${activeTab === 'memory' ? 'active' : ''}`}
          onClick={() => handleTab('memory')}
          title="My Saved Memories"
        >
          <BookHeart size={16} />
          <span className="nav-label-desktop">Memory Book</span>
          <span className="nav-label-mobile">Book</span>
          {savedCount > 0 && <span className="nav-count-badge">{savedCount}</span>}
        </button>

        {onToggleSound && (
          <button
            className={`sound-toggle-btn ${isSoundMuted ? 'muted' : ''}`}
            onClick={onToggleSound}
            title={isSoundMuted ? 'Unmute cute sound effects' : 'Mute sound effects'}
            aria-label={isSoundMuted ? 'Unmute cute sound effects' : 'Mute sound effects'}
          >
            {isSoundMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}
      </nav>
    </header>
  );
}
