import { ArrowUp, Terminal } from 'lucide-react';
import {
  EmailIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon
} from '../ui/SocialIcon';
import { buildWhatsAppUrl, navLinks, profileData } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import './Footer.css';

const socialIconMap = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: EmailIcon
};

export default function Footer() {
  const { language } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(language);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a
              href="#home"
              className="footer__brand"
              onClick={(e) => scrollToSection(e, 'home')}
            >
              <span className="footer__logo" aria-hidden="true">
                <Terminal size={17} />
              </span>
              <span>{profileData.name}</span>
            </a>
            <p className="footer__bio">
              {language === 'id'
                ? 'Web Developer & Informatics Student dengan ketertarikan utama pada pengembangan backend, database MySQL, serta integrasi aplikasi web modern.'
                : 'Web Developer & Informatics Student with a primary interest in backend development, MySQL databases, and modern web application integration.'}
            </p>
          </div>

          <div>
            <h3 className="footer__heading">{language === 'id' ? 'Navigasi' : 'Navigation'}</h3>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer__link"
                    onClick={(e) => scrollToSection(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">
              {language === 'id' ? 'Connect With Me' : 'Connect With Me'}
            </h3>
            <div className="footer__socials">
              {profileData.socials.map((social) => {
                const Icon = socialIconMap[social.id];
                const isWhatsApp = social.id === 'whatsapp';
                const isEmail = social.id === 'email';
                const resolvedUrl = isWhatsApp ? whatsappUrl : social.url;
                if (!resolvedUrl && isWhatsApp) {
                  return (
                    <a
                      key={social.id}
                      href="#contact"
                      onClick={(e) => scrollToSection(e, 'contact')}
                      className="footer__social-btn"
                      aria-label={social.label}
                      title={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                }

                return (
                  <a
                    key={social.id}
                    href={resolvedUrl}
                    target={!isEmail ? '_blank' : undefined}
                    rel={!isEmail ? 'noopener noreferrer' : undefined}
                    className="footer__social-btn"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} {profileData.name}.{' '}
            {language === 'id' ? 'Dibangun dengan React & Vite.' : 'Built with React & Vite.'}
          </p>
          <button
            type="button"
            className="footer__back-top"
            onClick={scrollToTop}
            aria-label={language === 'id' ? 'Kembali ke atas' : 'Back to top'}
          >
            Back to Top
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
