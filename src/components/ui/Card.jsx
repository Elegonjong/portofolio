import { motion } from 'framer-motion';
import './Card.css';

export default function Card({
  children,
  className = '',
  interactive = true,
  delay = 0,
  ...props
}) {
  return (
    <motion.div
      className={`ui-card ${interactive ? 'ui-card--interactive' : ''} ${className}`.trim()}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
