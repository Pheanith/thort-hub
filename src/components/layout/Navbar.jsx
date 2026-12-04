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
  Languages,
  X,
  ChevronDown
} from 'lucide-react';
import { playPop } from '../../utils/audio';
import { useLanguage } from '../../utils/languageContext';

export default function Navbar({
  activeTab,
  setActiveTab,
  savedCount,
  isSoundMuted = false,
  onToggleSound,
  theme = 'light',
  onToggleTheme,
  onToggleLanguage
}) {
  const { lang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const steps = [
    { id: 'layout', label: t('nav.step1'), shortLabel: t('nav.step1'), desc: t('nav.step1Desc'), icon: Layers },
    { id: 'booth', label: t('nav.step2'), shortLabel: t('nav.step2'), desc: t('nav.step2Desc'), icon: Camera },
    { id: 'poses', label: t('nav.step3'), shortLabel: t('nav.step3'), desc: t('nav.step3Desc'), icon: CheckCircle2 },
    { id: 'editor', label: t('nav.step4'), shortLabel: t('nav.step4'), desc: t('nav.step4Desc'), icon: Palette }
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
  const activeMobileLabel = activeTab === 'memory' ? t('nav.memoryBook') : (activeStep?.label || 'Menu');

  return (
    <header ref={headerRef} className="navbar-container">
      <div className="navbar-brand" onClick={() => handleTab('layout')}>
        <div className="brand-icon-wrapper">
          <img src="/logo.svg" alt="Thort Hub Logo" className="brand-logo-img" />
        </div>
        <div className="brand-text-group">
          <span className="brand-title">{t('app.brand')}</span>
          <span className="brand-badge">{t('app.badge')}</span>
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
          title={t('nav.memoryBookDesc')}
        >
          <BookHeart size={16} />
          <span className="nav-label-desktop">{t('nav.memoryBook')}</span>
          {savedCount > 0 && <span className="nav-count-badge">{savedCount}</span>}
        </button>

        {onToggleSound && (
          <button
            className={`sound-toggle-btn ${isSoundMuted ? 'muted' : ''}`}
            onClick={onToggleSound}
            title={isSoundMuted ? t('nav.unmuteSound') : t('nav.muteSound')}
            aria-label={isSoundMuted ? t('nav.unmuteSound') : t('nav.muteSound')}
          >
            {isSoundMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}

        {onToggleTheme && (
          <button
            type="button"
            className={`theme-toggle-btn ${theme === 'dark' ? 'is-dark' : ''}`}
            onClick={onToggleTheme}
            title={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
            aria-label={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        )}

        {onToggleLanguage && (
          <button
            type="button"
            className={`lang-toggle-btn ${lang === 'km' ? 'is-km' : ''}`}
            onClick={onToggleLanguage}
            title={t('nav.switchLang')}
            aria-label={t('nav.switchLang')}
          >
            <Languages size={15} />
            <span>{t('nav.langShort')}</span>
          </button>
        )}
      </nav>

      {/* Mobile & Tablet Compact Actions (<= 920px) */}
      <div className="navbar-mobile-actions">
        {onToggleSound && (
          <button
            className={`sound-toggle-btn ${isSoundMuted ? 'muted' : ''}`}
            onClick={onToggleSound}
            title={isSoundMuted ? t('nav.unmuteSound') : t('nav.muteSound')}
            aria-label={isSoundMuted ? t('nav.unmuteSound') : t('nav.muteSound')}
          >
            {isSoundMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}

        {onToggleTheme && (
          <button
            type="button"
            className={`theme-toggle-btn ${theme === 'dark' ? 'is-dark' : ''}`}
            onClick={onToggleTheme}
            title={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
            aria-label={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        )}

        {onToggleLanguage && (
          <button
            type="button"
            className={`lang-toggle-btn ${lang === 'km' ? 'is-km' : ''}`}
            onClick={onToggleLanguage}
            title={t('nav.switchLang')}
            aria-label={t('nav.switchLang')}
          >
            <Languages size={14} />
            <span>{t('nav.langShort')}</span>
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
                  {isActive && <span className="mobile-dropdown-active-pill">{t('nav.current')}</span>}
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
              <span className="mobile-dropdown-title">{t('nav.memoryBook')}</span>
              <span className="mobile-dropdown-desc">{t('nav.memoryBookDesc')}</span>
            </span>
            {savedCount > 0 && <span className="nav-count-badge">{savedCount}</span>}
          </button>
        </div>
      )}
    </header>
  );
}
