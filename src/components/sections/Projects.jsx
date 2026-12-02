import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2, GraduationCap, Terminal } from 'lucide-react';
import { projectsData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import SectionHeader from '../ui/SectionHeader';
import { GitHubIcon } from '../ui/SocialIcon';
import './Projects.css';

const PROJECTS_PER_PAGE = 4;

export default function Projects({ onSelectProject }) {
  const [currentPage, setCurrentPage] = useState(1);
  const { t, tArray } = useLanguage();

  const totalPages = Math.ceil(projectsData.length / PROJECTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = projectsData.slice(startIndex, startIndex + PROJECTS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const sectionEl = document.getElementById('projects');
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={t(uiText.projectsEyebrow)}
          title={t(uiText.projectsTitle)}
          subtitle={t(uiText.projectsSubtitle)}
        />

        <motion.div className="projects__grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const highlights = tArray(project.highlights);
              const hasRepo = Boolean(project.repoUrl && project.repoUrl !== '#');
              const hasDemo = Boolean(project.demoUrl && project.demoUrl !== '#');

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, delay: index * 0.04 }}
                  className="ui-card ui-card--interactive project-card"
                >
                  <div className="project-card__banner">
                    <div className="project-card__banner-top">
                      <div className="project-card__badges">
                        <Badge variant="blue">
                          <FolderGit2 size={12} />
                          {t(project.category)}
                        </Badge>
                        {project.badge && (
                          <Badge variant="success">
                            <GraduationCap size={12} />
                            {t(project.badge)}
                          </Badge>
                        )}
                      </div>
                      <span className="project-card__year">{project.year}</span>
                    </div>
                    <div className="project-card__preview-line">
                      <Terminal size={14} style={{ color: 'var(--accent-primary)' }} />
                      <span>{highlights[0]}</span>
                    </div>
                  </div>

                  <div className="project-card__body">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{t(project.shortDesc)}</p>

                    <div className="project-card__metrics">
                      {project.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="project-card__metric">
                          <span className="project-card__metric-val">{t(metric.value)}</span>
                          <span className="project-card__metric-lbl">{t(metric.label)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="project-card__tags">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="project-card__actions">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onSelectProject(project)}
                      >
                        {t(uiText.viewDetail)}
                        <ArrowUpRight size={15} />
                      </Button>

                      {(hasRepo || hasDemo) && (
                        <div className="project-card__ext-links">
                          {hasRepo && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card__icon-link"
                              aria-label={`Repository GitHub ${project.title}`}
                              title="GitHub Repository"
                            >
                              <GitHubIcon size={16} />
                            </a>
                          )}
                          {hasDemo && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card__icon-link"
                              aria-label={`${t(uiText.documentation)} ${project.title}`}
                              title={t(uiText.documentation)}
                            >
                              <ExternalLink size={16} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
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
