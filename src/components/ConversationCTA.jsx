import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ConversationCTA = ({
  headingBefore = 'Show us how ',
  headingAccent = 'you work.',
  subtitle = 'Which part of your business takes the most follow-up?',
  ctaLabel = 'Start a conversation',
  to = '/contact',
}) => {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[32px] bg-gradient-to-br from-navy via-navy-light to-navy-dark text-white px-6 py-14 sm:px-12 sm:py-16 text-center overflow-hidden shadow-2xl"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[240px] bg-electric/35 blur-[100px] rounded-full"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight mb-4">
              {headingBefore}
              <span className="text-amberbrand">{headingAccent}</span>
            </h2>
            {subtitle && (
              <p className="text-base sm:text-lg text-slate-300 mb-8">{subtitle}</p>
            )}
            <RouterLink
              to={to}
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-navy font-bold text-sm sm:text-base hover:bg-amberbrand transition-all hover:-translate-y-0.5 shadow-xl"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </RouterLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConversationCTA;
