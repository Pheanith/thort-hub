import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  BookHeart,
  Palette,
  Layers,
  CheckCircle2,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  X,
  ChevronDown
} from 'lucide-react';
import { playPop } from '../../utils/audio';

export default function Navbar({
  activeTab,
  setActiveTab,
  savedCount,
  isSoundMuted = false,
  onToggleSound,
  theme = 'light',
  onToggleTheme
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const steps = [
    { id: 'layout', label: '1. Format', shortLabel: 'Format', desc: 'Choose Format', icon: Layers },
    { id: 'booth', label: '2. Shoot', shortLabel: 'Shoot', desc: 'Pose & Shoot', icon: Camera },
    { id: 'poses', label: '3. Poses', shortLabel: 'Poses', desc: 'Pick & Arrange', icon: CheckCircle2 },
    { id: 'editor', label: '4. Decorate', shortLabel: 'Decorate', desc: 'Style & Export', icon: Palette }
  ];

  const handleTab = (tab) => {
    playPop();
    setActiveTab(tab);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const activeStep = steps.find((s) => s.id === activeTab);
  const ActiveIcon = activeTab === 'memory' ? BookHeart : (activeStep?.icon || Layers);
  const activeMobileLabel = activeTab === 'memory' ? 'Memory Book' : (activeStep?.label || 'Menu');

  return (
    <header ref={headerRef} className="navbar-container">
      <div className="navbar-brand" onClick={() => handleTab('layout')}>
        <div className="brand-icon-wrapper">
          <img src="/logo.svg" alt="Thort Hub Logo" className="brand-logo-img" />
        </div>
        <div className="brand-text-group">
          <span className="brand-title">Thort Hub</span>
          <span className="brand-badge">Photobooth Studio</span>
        </div>
      </div>

      {/* Desktop Navigation (> 920px) */}
      <nav className="navbar-nav" aria-label="Main navigation">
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
          {savedCount > 0 && <span className="nav-count-badge">{savedCount}</span>}
        </button>

        {onToggleSound && (
          <button
            className={`sound-toggle-btn ${isSoundMuted ? 'muted' : ''}`}
            onClick={onToggleSound}
            title={isSoundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            aria-label={isSoundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          >
            {isSoundMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}

        {onToggleTheme && (
          <button
            type="button"
            className={`theme-toggle-btn ${theme === 'dark' ? 'is-dark' : ''}`}
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        )}
      </nav>

      {/* Mobile & Tablet Compact Actions (<= 920px) */}
      <div className="navbar-mobile-actions">
        {onToggleSound && (
          <button
            className={`sound-toggle-btn ${isSoundMuted ? 'muted' : ''}`}
            onClick={onToggleSound}
            title={isSoundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            aria-label={isSoundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          >
            {isSoundMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}

        {onToggleTheme && (
          <button
            type="button"
            className={`theme-toggle-btn ${theme === 'dark' ? 'is-dark' : ''}`}
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        )}

        <button
          type="button"
          className={`mobile-menu-trigger-btn ${menuOpen ? 'open' : ''}`}
          onClick={() => {
            playPop();
            setMenuOpen((prev) => !prev);
          }}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <ActiveIcon size={16} />
          <span className="mobile-menu-current-label">{activeMobileLabel}</span>
          {savedCount > 0 && !menuOpen && (
            <span className="mobile-menu-dot" aria-hidden="true" />
          )}
          {menuOpen ? <X size={17} /> : <ChevronDown size={16} className="mobile-menu-chevron" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="navbar-mobile-dropdown" role="menu">
          <div className="mobile-dropdown-section">
            {steps.map((st) => {
              const Icon = st.icon;
              const isActive = activeTab === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="menuitem"
                  className={`mobile-dropdown-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleTab(st.id)}
                >
                  <span className="mobile-dropdown-icon">
                    <Icon size={18} />
                  </span>
                  <span className="mobile-dropdown-text">
                    <span className="mobile-dropdown-title">{st.label}</span>
                    <span className="mobile-dropdown-desc">{st.desc}</span>
                  </span>
                  {isActive && <span className="mobile-dropdown-active-pill">Current</span>}
                </button>
              );
            })}
          </div>

          <div className="mobile-dropdown-divider" />

          <button
            type="button"
            role="menuitem"
            className={`mobile-dropdown-item memory-item ${activeTab === 'memory' ? 'active' : ''}`}
            onClick={() => handleTab('memory')}
          >
            <span className="mobile-dropdown-icon">
              <BookHeart size={18} />
            </span>
            <span className="mobile-dropdown-text">
              <span className="mobile-dropdown-title">Memory Book</span>
              <span className="mobile-dropdown-desc">Your saved photo strips & videos</span>
            </span>
            {savedCount > 0 && <span className="nav-count-badge">{savedCount}</span>}
          </button>
        </div>
      )}
    </header>
  );
}
