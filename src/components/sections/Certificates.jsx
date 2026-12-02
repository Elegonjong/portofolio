import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Download, Eye } from 'lucide-react';
import { certificatesData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import { downloadCertificateFile } from '../../utils/certificateDownload';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import SectionHeader from '../ui/SectionHeader';
import './Certificates.css';

const CERTS_PER_PAGE = 4;

function CertificatePreview({ cert, onClick, viewLabel }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(cert.imageUrl) && !imgFailed;

  return (
    <div
      className="cert-card__media"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`${viewLabel} ${cert.title}`}
    >
      {showImage ? (
        <img
          src={cert.imageUrl}
          alt={`Sertifikat ${cert.title}`}
          className="cert-card__img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="cert-card__fallback">
          <div className="cert-card__fallback-frame" aria-hidden="true" />
          <div className="cert-card__fallback-top">
            <span className="cert-card__fallback-icon" aria-hidden="true">
              <Award size={20} />
            </span>
            <span className="cert-card__fallback-year">{cert.date}</span>
          </div>
          <div className="cert-card__fallback-center">
            <span className="cert-card__fallback-issuer">{cert.issuer}</span>
            <h4 className="cert-card__fallback-name">{cert.title}</h4>
          </div>
        </div>
      )}

      <div className="cert-card__media-overlay">
        <span className="cert-card__zoom-pill">
          <Eye size={14} />
          {viewLabel}
        </span>
      </div>
    </div>
  );
}

export default function Certificates({ onSelectCertificate, onShowToast }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [downloadingId, setDownloadingId] = useState(null);
  const { language, t } = useLanguage();

  const totalPages = Math.ceil(certificatesData.length / CERTS_PER_PAGE);
  const startIndex = (currentPage - 1) * CERTS_PER_PAGE;
  const visibleCertificates = certificatesData.slice(startIndex, startIndex + CERTS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const sectionEl = document.getElementById('certificates');
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownload = async (cert) => {
    setDownloadingId(cert.id);
    try {
      const filename = await downloadCertificateFile(cert, language);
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
      setDownloadingId(null);
    }
  };

  return (
    <section id="certificates" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={t(uiText.certEyebrow)}
          title={t(uiText.certTitle)}
          subtitle={t(uiText.certSubtitle)}
        />

        <motion.div className="certificates__grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleCertificates.map((cert, index) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="ui-card ui-card--interactive cert-card"
              >
                <CertificatePreview
                  cert={cert}
                  onClick={() => onSelectCertificate(cert)}
                  viewLabel={t(uiText.viewCert)}
                />

                <div className="cert-card__body">
                  <div className="cert-card__top-row">
                    <span className="cert-card__issuer">{cert.issuer}</span>
                    <Badge variant="blue">{cert.category}</Badge>
                  </div>

                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__desc">{t(cert.description)}</p>

                  <div className="cert-card__tags">
                    {cert.skills.map((skill) => (
                      <Badge key={skill} variant="neutral">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="cert-card__footer">
                    <span className="cert-card__id">ID: {cert.credentialId}</span>
                    <div className="cert-card__actions">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleDownload(cert)}
                        disabled={downloadingId === cert.id}
                      >
                        <Download size={14} />
                        {t(uiText.downloadCert)}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onSelectCertificate(cert)}
                      >
                        <Eye size={14} />
                        {t(uiText.preview)}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          prevLabel={t(uiText.prev)}
          nextLabel={t(uiText.next)}
        />
      </div>
    </section>
  );
}
