import { motion } from 'framer-motion';
import './SectionHeader.css';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left'
}) {
  return (
    <motion.div
      className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <span className="section-header__eyebrow">
          <span className="section-header__dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </motion.div>
  );
}
