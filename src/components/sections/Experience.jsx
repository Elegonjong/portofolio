import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin, Users } from 'lucide-react';
import { experienceData, organizationData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import SectionHeader from '../ui/SectionHeader';
import './Experience.css';

export default function Experience() {
  const { t, tArray } = useLanguage();

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={t(uiText.expEyebrow)}
          title={t(uiText.expTitle)}
          subtitle={t(uiText.expSubtitle)}
        />

        <div className="experience__timeline">
          {experienceData.map((exp, index) => {
            const responsibilities = tArray(exp.responsibilities);
            return (
              <motion.div
                key={exp.id}
                className="experience__item"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <span className="experience__node" aria-hidden="true">
                  <span className="experience__node-dot" />
                </span>

                <Card className="experience__card">
                  <div className="experience__header">
                    <div>
                      <h3 className="experience__role">{exp.role}</h3>
                      <div className="experience__org-row">
                        <span className="experience__org-item">
                          <Briefcase size={16} />
                          {exp.organization}
                        </span>
                        {exp.location && (
                          <span
                            className="experience__org-item"
                            style={{ color: 'var(--text-muted)', fontWeight: 500 }}
                          >
                            <MapPin size={14} />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="experience__meta">
                      <Badge variant={exp.type === 'Intern' ? 'success' : 'blue'}>
                        {exp.type}
                      </Badge>
                      {exp.period && (
                        <span className="experience__period">
                          <Calendar size={13} />
                          {t(exp.period)}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="experience__summary">{t(exp.summary)}</p>

                  <ul className="experience__list">
                    {responsibilities.map((item) => (
                      <li key={item} className="experience__list-item">
                        <CheckCircle2 size={16} className="experience__list-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="experience__tags">
                    {exp.techStack.map((tech) => (
                      <Badge key={tech} variant="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="experience__subsection">
          <div className="experience__subhead">
            <h3 className="experience__subhead-title">{t(uiText.orgTitle)}</h3>
            <p className="experience__subhead-subtitle">{t(uiText.orgSubtitle)}</p>
          </div>

          <div className="experience__timeline">
            {organizationData.map((org, index) => {
              const responsibilities = tArray(org.responsibilities);
              return (
                <motion.div
                  key={org.id}
                  className="experience__item"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <span className="experience__node" aria-hidden="true">
                    <span className="experience__node-dot" />
                  </span>

                  <Card className="experience__card">
                    <div className="experience__header">
                      <div>
                        <h4 className="experience__role">{t(org.role)}</h4>
                        <div className="experience__org-row">
                          <span className="experience__org-item">
                            <Users size={16} />
                            {org.organization}
                          </span>
                          {org.division && (
                            <span
                              className="experience__org-item"
                              style={{ color: 'var(--text-secondary)', fontWeight: 500 }}
                            >
                              {t(org.division)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="experience__meta">
                        <Badge variant="blue">{t(org.badge)}</Badge>
                        <span className="experience__period">
                          <Calendar size={13} />
                          {org.period}
                        </span>
                      </div>
                    </div>

                    <ul className="experience__list experience__list--compact">
                      {responsibilities.map((item) => (
                        <li key={item} className="experience__list-item">
                          <CheckCircle2 size={16} className="experience__list-icon" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
