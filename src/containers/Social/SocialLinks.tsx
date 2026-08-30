'use client';

import { motion } from 'framer-motion';

import { socialSection } from '@/lib/content/social';
import { SocialIcon } from '@/components';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 14,
    scale: 0.88,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 380,
      damping: 22,
    },
  },
};

const SocialLinks = ({ className = '' }: { className?: string }) => {
  const { socialLinks } = socialSection;

  return (
    <motion.ul
      className={`flex items-center gap-2.5 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {socialLinks.map(({ icon, url }, index) => (
        <motion.li key={url} variants={itemVariants} className="list-none">
          <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Social link ${index + 1}`}
            className="group relative flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-white/50 backdrop-blur-sm transition-colors duration-200 hover:text-white hover:bg-white/10 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 overflow-hidden"
            whileHover={{
              y: -3,
              scale: 1.1,
              transition: { type: 'spring', stiffness: 400, damping: 18 },
            }}
            whileTap={{
              scale: 0.95,
              transition: { duration: 0.1 },
            }}
          >
            {/* Shine sweep on hover */}
            <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

            {/* Icon */}
            <motion.span
              className="relative z-10 flex items-center justify-center"
              whileHover={{
                rotate: -6,
                scale: 1.15,
                transition: { type: 'spring', stiffness: 400, damping: 15 },
              }}
            >
              <SocialIcon icon={icon} url={url} />
            </motion.span>

            {/* Pulse ring on hover */}
            <motion.span
              className="pointer-events-none absolute inset-0 rounded-xl border border-white/30"
              initial={{ opacity: 0, scale: 1 }}
              whileHover={{
                opacity: [0.6, 0],
                scale: [1, 1.55],
                transition: { duration: 0.5, ease: 'easeOut' },
              }}
            />
          </motion.a>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default SocialLinks;