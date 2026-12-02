import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, GraduationCap, Layers, X } from 'lucide-react';
import { uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import Badge from './Badge';
import Button from './Button';
import { GitHubIcon } from './SocialIcon';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  const { t, tArray } = useLanguage();

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const hasRepo = Boolean(project?.repoUrl && project.repoUrl !== '#');
  const hasDemo = Boolean(project?.demoUrl && project.demoUrl !== '#');

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal__header">
              <div>
                <div className="project-modal__meta">
                  <Badge variant="blue">{t(project.category)}</Badge>
                  {project.badge && (
                    <Badge variant="success">
                      <GraduationCap size={12} />
                      {t(project.badge)}
                    </Badge>
                  )}
                  <span className="project-modal__year">{project.year}</span>
                </div>
                <h3 id="project-modal-title" className="project-modal__title">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={onClose}
                aria-label={t(uiText.close)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="project-modal__desc">{t(project.fullDesc)}</p>

            <div className="project-modal__metrics">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="project-modal__metric">
                  <span className="project-modal__metric-value">{t(metric.value)}</span>
                  <span className="project-modal__metric-label">{t(metric.label)}</span>
                </div>
              ))}
            </div>

            <h4 className="project-modal__section-title">
              <Layers size={15} />
              {t(uiText.featureDetail)}
            </h4>
            <ul className="project-modal__highlights">
              {tArray(project.highlights).map((item) => (
                <li key={item} className="project-modal__highlight-item">
                  <CheckCircle2 size={16} className="project-modal__highlight-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="project-modal__tags">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="neutral">
                  {tech}
                </Badge>
              ))}
            </div>

            {(hasRepo || hasDemo) && (
              <div className="project-modal__footer">
                {hasRepo && (
                  <Button
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    <GitHubIcon size={16} />
                    {t(uiText.viewRepo)}
                  </Button>
                )}
                {hasDemo && (
                  <Button
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                  >
                    <ExternalLink size={16} />
                    {t(uiText.documentation)}
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
