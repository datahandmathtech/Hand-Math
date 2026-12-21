import { motion } from 'framer-motion';

const MarqueeStrip = ({ items = [] }) => {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-4 bg-navy text-white border-y border-white/10 select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-navy to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-navy to-transparent z-10"
      />

      <motion.div
        className="flex items-center gap-8 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: 'linear',
        }}
      >
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-slate-300 whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-amberbrand shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MarqueeStrip;
