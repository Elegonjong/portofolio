import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe, Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { navLinks, profileData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import { useTheme } from '../../context/useTheme';
import Button from '../ui/Button';
import './Navbar.css';

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const themeToggleLabel = isDark
    ? language === 'id'
      ? 'Beralih ke Light Mode'
      : 'Switch to Light Mode'
    : language === 'id'
      ? 'Beralih ke Dark Mode'
      : 'Switch to Dark Mode';

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Faisal Ramadhan Home"
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            <Terminal size={18} />
          </span>
          <span>
            {profileData.shortName}
            <span className="navbar__brand-accent">.dev</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Navigasi Utama">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="navbar__link-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__lang-switch" role="group" aria-label="Pilih Bahasa">
            <Globe size={14} className="navbar__lang-icon" aria-hidden="true" />
            <button
              type="button"
              className={`navbar__lang-btn ${language === 'id' ? 'navbar__lang-btn--active' : ''}`}
              onClick={() => setLanguage('id')}
              aria-pressed={language === 'id'}
            >
              ID
            </button>
            <button
              type="button"
              className={`navbar__lang-btn ${language === 'en' ? 'navbar__lang-btn--active' : ''}`}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <Button
            href="#contact"
            size="sm"
            variant="primary"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            {t(uiText.letsTalk)}
            <ArrowUpRight size={15} />
          </Button>
        </div>

        <div className="navbar__mobile-controls">
          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="navbar__mobile-drawer"
            aria-label="Navigasi Mobile"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__mobile-link ${
                  activeSection === link.id ? 'navbar__mobile-link--active' : ''
                }`}
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={15} />
              </a>
            ))}

            <div className="navbar__mobile-lang">
              <span className="navbar__mobile-lang-label">
                <Globe size={15} />
                {language === 'id' ? 'Bahasa' : 'Language'}
              </span>
              <div className="navbar__lang-switch">
                <button
                  type="button"
                  className={`navbar__lang-btn ${language === 'id' ? 'navbar__lang-btn--active' : ''}`}
                  onClick={() => setLanguage('id')}
                >
                  ID
                </button>
                <button
                  type="button"
                  className={`navbar__lang-btn ${language === 'en' ? 'navbar__lang-btn--active' : ''}`}
                  onClick={() => setLanguage('en')}
                >
                  EN
                </button>
              </div>
            </div>

            <Button
              href="#contact"
              variant="primary"
              className="navbar__mobile-cta"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              {t(uiText.contactMe)}
              <ArrowUpRight size={16} />
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
