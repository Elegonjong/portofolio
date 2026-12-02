import { motion } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';
import { uiText } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import SectionHeader from '../ui/SectionHeader';
import { TechLogo } from '../ui/TechLogo';
import './Skills.css';

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={t(uiText.skillsEyebrow)}
          title={t(uiText.skillsTitle)}
          subtitle={t(uiText.skillsSubtitle)}
        />

        <div className="skills__categories">
          {skillsData.map((group, groupIndex) => (
            <motion.div
              key={t(group.category)}
              className="skills__category"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: groupIndex * 0.06 }}
            >
              <h3 className="skills__category-title">{t(group.category)}</h3>
              <div className="skills__grid">
                {group.items.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: index * 0.025 }}
                    className="ui-card ui-card--interactive skill-tile"
                  >
                    <div className="skill-tile__logo">
                      <TechLogo name={skill} />
                    </div>
                    <h4 className="skill-tile__name">{skill}</h4>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
