import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Download, ExternalLink, X } from 'lucide-react';
import { uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import { downloadCertificateFile } from '../../utils/certificateDownload';
import Badge from './Badge';
import Button from './Button';
import './CertificateModal.css';

function CertificatePreviewBox({ certificate, language }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(certificate.imageUrl) && !imgFailed;

  return (
    <div className="cert-modal__preview">
      {showImage ? (
        <img
          src={certificate.imageUrl}
          alt={`Sertifikat ${certificate.title}`}
          className="cert-modal__img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="cert-modal__placeholder">
          <span className="cert-modal__placeholder-icon" aria-hidden="true">
            <Award size={26} />
          </span>
          <strong className="cert-modal__placeholder-title">
            {certificate.title}
          </strong>
          <span className="cert-modal__placeholder-hint">
            {language === 'id'
              ? `Simpan gambar sertifikat di public${certificate.imageUrl} untuk menampilkan pratinjau asli di sini.`
              : `Save the certificate image at public${certificate.imageUrl} to show the actual preview here.`}
          </span>
        </div>
      )}
    </div>
  );
}

export default function CertificateModal({ certificate, onClose, onShowToast }) {
  const [downloading, setDownloading] = useState(false);
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  const handleDownload = async () => {
    if (!certificate) return;
    setDownloading(true);
    try {
      const filename = await downloadCertificateFile(certificate, language);
      if (onShowToast) {
        onShowToast({
          title: language === 'id' ? 'Sertifikat Diunduh' : 'Certificate Downloaded',
          message:
            language === 'id'
              ? `File ${filename} berhasil disimpan.`
              : `File ${filename} has been saved.`
        });
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            className="cert-modal"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal__header">
              <div>
                <div className="cert-modal__meta">
                  <Badge variant="blue">{certificate.category}</Badge>
                  <span className="cert-modal__date">{certificate.date}</span>
                </div>
                <h3 id="cert-modal-title" className="cert-modal__title">
                  {certificate.title}
                </h3>
                <p className="cert-modal__issuer">{certificate.issuer}</p>
              </div>
              <button
                type="button"
                className="cert-modal__close"
                onClick={onClose}
                aria-label={t(uiText.close)}
              >
                <X size={18} />
              </button>
            </div>

            <CertificatePreviewBox
              key={certificate.id}
              certificate={certificate}
              language={language}
            />

            <p className="cert-modal__desc">{t(certificate.description)}</p>

            <div className="cert-modal__tags">
              {certificate.skills.map((skill) => (
                <Badge key={skill} variant="neutral">
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="cert-modal__details">
              <span className="cert-modal__cred-id">
                Credential ID: {certificate.credentialId}
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleDownload}
                  disabled={downloading}
                >
                  <Download size={14} />
                  {t(uiText.downloadCert)}
                </Button>
                {certificate.credentialUrl && (
                  <Button
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    {t(uiText.verifyCert)}
                    <ExternalLink size={14} />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
