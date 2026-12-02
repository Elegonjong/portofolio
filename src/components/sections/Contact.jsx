import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send
} from 'lucide-react';
import { buildWhatsAppUrl, profileData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import Button from '../ui/Button';
import Card from '../ui/Card';
import SectionHeader from '../ui/SectionHeader';
import {
  EmailIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon
} from '../ui/SocialIcon';
import './Contact.css';

const socialIcons = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: EmailIcon
};

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { language, t } = useLanguage();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      onShowToast({
        title: language === 'id' ? 'Email Disalin' : 'Email Copied',
        message:
          language === 'id'
            ? `${profileData.email} berhasil disalin ke clipboard.`
            : `${profileData.email} copied to clipboard.`
      });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onShowToast({
        title: language === 'id' ? 'Alamat Email' : 'Email Address',
        message: profileData.email
      });
    }
  };

  const handleUnconfiguredWhatsApp = (e) => {
    e.preventDefault();
    onShowToast({
      title: language === 'id' ? 'Nomor WhatsApp Belum Diatur' : 'WhatsApp Number Not Set',
      message:
        language === 'id'
          ? 'Isi contactConfig.whatsappNumber di src/data/portfolioData.js untuk mengaktifkan chat langsung.'
          : 'Set contactConfig.whatsappNumber in src/data/portfolioData.js to enable direct chat.'
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = language === 'id' ? 'Nama wajib diisi.' : 'Name is required.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = language === 'id' ? 'Email wajib diisi.' : 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email =
        language === 'id' ? 'Format email belum sesuai.' : 'Invalid email format.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject =
        language === 'id' ? 'Subjek pesan wajib diisi.' : 'Subject is required.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message =
        language === 'id'
          ? 'Pesan minimal 10 karakter.'
          : 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData(initialForm);
      onShowToast({
        title: language === 'id' ? 'Pesan Terkirim' : 'Message Sent',
        message:
          language === 'id'
            ? 'Terima kasih, pesan Anda sudah diterima.'
            : 'Thank you, your message has been received.'
      });
    }, 500);
  };

  const whatsappUrl = buildWhatsAppUrl(language);

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={t(uiText.contactEyebrow)}
          title={t(uiText.contactTitle)}
          subtitle={t(uiText.contactSubtitle)}
        />

        <div className="contact__grid">
          <Card className="contact__info-card">
            <div>
              <h3 className="contact__info-title">
                {language === 'id' ? 'Kontak Langsung' : 'Direct Contact'}
              </h3>
              <p className="contact__info-desc">
                {language === 'id'
                  ? 'Anda dapat menghubungi saya melalui WhatsApp, Instagram, LinkedIn, GitHub, atau email di bawah ini.'
                  : 'You can reach me via WhatsApp, Instagram, LinkedIn, GitHub, or email below.'}
              </p>
            </div>

            <div className="contact__channels">
              <div className="contact__channel">
                <div className="contact__channel-left">
                  <span className="contact__channel-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <span className="contact__channel-label">Email</span>
                    <a href={`mailto:${profileData.email}`} className="contact__channel-value">
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={handleCopyEmail}
                  aria-label={language === 'id' ? 'Salin alamat email' : 'Copy email address'}
                  title={language === 'id' ? 'Salin alamat email' : 'Copy email address'}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>
                    {copied
                      ? language === 'id'
                        ? 'Disalin'
                        : 'Copied'
                      : language === 'id'
                        ? 'Salin'
                        : 'Copy'}
                  </span>
                </button>
              </div>

              <div className="contact__channel">
                <div className="contact__channel-left">
                  <span className="contact__channel-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact__channel-label">
                      {language === 'id' ? 'Lokasi' : 'Location'}
                    </span>
                    <span className="contact__channel-value">{profileData.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span
                className="contact__channel-label"
                style={{ marginBottom: '10px', display: 'block' }}
              >
                {language === 'id' ? 'Connect With Me' : 'Connect With Me'}
              </span>
              <div className="contact__social-grid">
                {profileData.socials.map((social, idx) => {
                  const Icon = socialIcons[social.id];
                  const isWhatsApp = social.id === 'whatsapp';
                  const isEmail = social.id === 'email';
                  const resolvedUrl = isWhatsApp ? whatsappUrl : social.url;
                  const isExternal = !isEmail && Boolean(resolvedUrl);
                  const isWide = idx === profileData.socials.length - 1 && profileData.socials.length % 2 === 1;

                  return (
                    <a
                      key={social.id}
                      href={resolvedUrl || '#contact'}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      onClick={isWhatsApp && !resolvedUrl ? handleUnconfiguredWhatsApp : undefined}
                      className={`contact__social-card ${isWide ? 'contact__social-card--wide' : ''}`}
                      data-tooltip={social.label}
                      title={social.label}
                      aria-label={`${social.label} - ${t(social.handle)}`}
                    >
                      <div className="contact__social-top">
                        <span className="contact__social-icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <ArrowUpRight size={14} className="contact__social-arrow" aria-hidden="true" />
                      </div>
                      <span className="contact__social-name">{social.label}</span>
                      <span className="contact__social-handle">{t(social.handle)}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className="contact__form-card">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              {submitted && (
                <div className="contact__success-banner" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    {language === 'id' ? (
                      <>
                        Terima kasih sudah mengirim pesan. Saya akan segera membalas ke email Anda,
                        atau Anda dapat menghubungi langsung ke <strong>{profileData.email}</strong>.
                      </>
                    ) : (
                      <>
                        Thank you for sending a message. I will reply to your email shortly, or you
                        can contact me directly at <strong>{profileData.email}</strong>.
                      </>
                    )}
                  </span>
                </div>
              )}

              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__label">
                    {language === 'id' ? 'Nama Lengkap' : 'Full Name'}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                    placeholder={t(uiText.yourName)}
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    {language === 'id' ? 'Alamat Email' : 'Email Address'}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                    placeholder={language === 'id' ? 'nama@email.com' : 'name@email.com'}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="contact__error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">
                  {t(uiText.subject)}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`contact__input ${errors.subject ? 'contact__input--error' : ''}`}
                  placeholder={
                    language === 'id'
                      ? 'Topik pesan atau tawaran kerja sama'
                      : 'Message topic or collaboration inquiry'
                  }
                  value={formData.subject}
                  onChange={handleChange}
                />
                {errors.subject && <span className="contact__error">{errors.subject}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">
                  {t(uiText.message)}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                  placeholder={
                    language === 'id'
                      ? 'Tulis pesan Anda di sini...'
                      : 'Write your message here...'
                  }
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <span className="contact__error">{errors.message}</span>}
              </div>

              <div className="contact__form-footer">
                <span className="contact__note">
                  {language === 'id'
                    ? `Atau kirim langsung ke ${profileData.email}`
                    : `Or email directly to ${profileData.email}`}
                </span>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  <Send size={16} />
                  {isSubmitting
                    ? language === 'id'
                      ? 'Mengirim...'
                      : 'Sending...'
                    : t(uiText.sendMessage)}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
