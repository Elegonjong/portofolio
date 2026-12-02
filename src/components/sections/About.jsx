import { Database, GraduationCap, Layout, Server } from 'lucide-react';
import { engineeringPillars, profileData, uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import SectionHeader from '../ui/SectionHeader';
import './About.css';

const pillarIcons = {
  backend: Server,
  database: Database,
  frontend: Layout
};

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={t(uiText.aboutEyebrow)}
          title={t(uiText.aboutTitle)}
          subtitle={t(uiText.aboutSubtitle)}
        />

        <div className="about__grid">
          <Card className="about__story-card" interactive={false}>
            <div className="about__paragraphs">
              <p className="about__text">{t(profileData.description)}</p>
              {profileData.extendedBio.map((paragraph, idx) => (
                <p key={idx} className="about__text">
                  {t(paragraph)}
                </p>
              ))}
            </div>

            <div className="about__edu-box">
              <span className="about__edu-icon" aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <div className="about__edu-content">
                <div className="about__edu-header">
                  <h3 className="about__edu-title">{t(uiText.aboutEduTitle)}</h3>
                  <Badge variant="blue">
                    {t(uiText.gpaLabel)} {profileData.gpa}
                  </Badge>
                </div>
                <p className="about__edu-sub">{t(uiText.aboutEduSub)}</p>
              </div>
            </div>

            <div className="about__stats">
              {profileData.stats.map((stat) => (
                <div key={stat.value} className="about__stat-item">
                  <div className="about__stat-value">{stat.value}</div>
                  <div className="about__stat-label">{t(stat.label)}</div>
                  <div className="about__stat-detail">{t(stat.detail)}</div>
                </div>
              ))}
            </div>
          </Card>

          <div className="about__pillars">
            {engineeringPillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.id];
              return (
                <Card key={pillar.id} className="about__pillar-card" delay={index * 0.08}>
                  <span className="about__pillar-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-desc">{t(pillar.description)}</p>
                    <div className="about__pillar-tags">
                      {pillar.tags.map((tag) => (
                        <Badge key={tag} variant="blue">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
