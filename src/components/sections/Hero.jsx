import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Database,
  Download,
  GraduationCap,
  Send,
  Server
} from 'lucide-react';
import { buildWhatsAppUrl, profileData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import { downloadPortfolioCV } from '../../utils/cvGenerator';
import Button from '../ui/Button';
import {
  EmailIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon
} from '../ui/SocialIcon';
import './Hero.css';

const socialIcons = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: EmailIcon
};

export default function Hero({ onShowToast }) {
  const [photoError, setPhotoError] = useState(false);
  const { t, language } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(language);

  const handleDownloadCV = () => {
    downloadPortfolioCV();
    onShowToast({
      title: t(uiText.cvDownloaded),
      message: t(uiText.cvDownloadedMsg)
    });
  };

  const handleContactScroll = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showProfileImage = Boolean(profileData.avatarUrl) && !photoError;

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{t(profileData.availability)}</span>
          </div>

          <p className="hero__kicker">{t(uiText.heroKicker)}</p>

          <h1 className="hero__title">
            <span className="hero__title-accent">{profileData.name}</span>
          </h1>

          <div className="hero__role-row">
            <span className="hero__role-pill">
              <Server size={16} />
              {profileData.role}
            </span>
            <span className="hero__edu-pill">
              <GraduationCap size={16} />
              {profileData.education}
            </span>
          </div>

          <p className="hero__description">{t(profileData.description)}</p>

          <div className="hero__cta-group">
            <Button variant="primary" size="lg" onClick={handleDownloadCV}>
              <Download size={18} />
              {t(uiText.downloadCV)}
            </Button>
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              onClick={handleContactScroll}
            >
              <Send size={17} />
              {t(uiText.contactMe)}
            </Button>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">{t(uiText.links)}</span>
            {profileData.socials.map((social) => {
              const Icon = socialIcons[social.id];
              const isWhatsApp = social.id === 'whatsapp';
              const isEmail = social.id === 'email';
              const resolvedUrl = isWhatsApp ? whatsappUrl : social.url;

              if (isWhatsApp && !resolvedUrl) {
                return (
                  <a
                    key={social.id}
                    href="#contact"
                    onClick={handleContactScroll}
                    className="hero__social-link"
                    title={social.label}
                  >
                    <Icon size={15} />
                    <span>{social.label}</span>
                  </a>
                );
              }

              return (
                <a
                  key={social.id}
                  href={resolvedUrl}
                  target={!isEmail ? '_blank' : undefined}
                  rel={!isEmail ? 'noopener noreferrer' : undefined}
                  className="hero__social-link"
                  title={social.label}
                >
                  <Icon size={15} />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__profile-card">
            <div className="hero__photo-frame">
              {showProfileImage ? (
                <img
                  src={profileData.avatarUrl}
                  alt={`Foto profil ${profileData.name}`}
                  className="hero__photo"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <div
                  className="hero__photo-placeholder"
                  aria-label="Placeholder foto profil Faisal Ramadhan"
                >
                  <div className="hero__photo-monogram">FR</div>
                  <div className="hero__photo-hint">
                    <strong>{language === 'id' ? 'Slot Foto Profil' : 'Profile Photo Slot'}</strong>
                    <span>
                      {language === 'id'
                        ? 'Simpan foto di public/images/profile.jpg'
                        : 'Save photo at public/images/profile.jpg'}
                    </span>
                  </div>
                </div>
              )}

              <div className="hero__photo-overlay-badge">
                <div>
                  <span className="hero__photo-name">{profileData.name}</span>
                  <span className="hero__photo-role">{t(uiText.backendFocus)}</span>
                </div>
                <span className="hero__photo-chip">Informatics</span>
              </div>
            </div>

            <div className="hero__card-footer">
              <div className="hero__mini-stat">
                <span className="hero__mini-stat-icon">
                  <Briefcase size={16} />
                </span>
                <div>
                  <strong className="hero__mini-stat-title">PT Winnicode</strong>
                  <span className="hero__mini-stat-sub">Fullstack Intern</span>
                </div>
              </div>
              <div className="hero__mini-stat">
                <span className="hero__mini-stat-icon">
                  <Database size={16} />
                </span>
                <div>
                  <strong className="hero__mini-stat-title">Core Stack</strong>
                  <span className="hero__mini-stat-sub">Laravel, React, Python</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
