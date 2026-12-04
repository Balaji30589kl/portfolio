import { motion, useReducedMotion } from 'framer-motion';

// A quiet fade-up on first view. Nothing bouncy.
const Reveal = ({ as = 'div', delay = 0, className, children, ...rest }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      // The huge top margin means elements you jumped past (scrollbar drag, anchor
      // links, End key) are revealed too, instead of staying invisible.
      viewport={{ once: true, margin: '100000px 0px -60px 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
