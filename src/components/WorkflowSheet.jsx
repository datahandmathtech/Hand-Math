import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';

const TONE_MAP = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  blue: 'bg-blue-50 text-electric border-blue-200/80',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  accent: 'bg-electric text-white border-electric shadow-sm shadow-electric/25',
};

const ICON_MAP = {
  emerald: CheckCircle2,
  amber: Clock,
  blue: Sparkles,
};

const WorkflowSheet = ({
  tag = 'Illustrative workflow',
  title,
  subtitle,
  rows = [],
  className,
  accentTone = 'blue',
}) => {
  const [activeRow, setActiveRow] = useState(0);
  const [hoveredRow, setHoveredRow] = useState(null);

  useEffect(() => {
    if (rows.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveRow((prev) => (prev + 1) % rows.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [rows.length]);

  const highlightedIndex = hoveredRow !== null ? hoveredRow : activeRow;

  const glowClass =
    accentTone === 'emerald'
      ? 'from-emerald-500/20 via-blue-500/10 to-transparent'
      : accentTone === 'amber'
        ? 'from-amber-400/25 via-orange-400/10 to-transparent'
        : 'from-electric/20 via-indigo-500/10 to-transparent';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      whileHover={{ y: -5 }}
      className={cn(
        'relative rounded-[28px] p-5 sm:p-7 bg-gradient-to-br from-slate-100/90 via-white to-blue-50/70 border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.12)] hover:shadow-[0_32px_70px_-20px_rgba(30,79,240,0.2)] transition-shadow duration-300 overflow-hidden',
        className
      )}
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className={cn(
          'pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br blur-3xl',
          glowClass
        )}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-electric">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric opacity-70" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-electric" />
          </span>
          {tag}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
      </div>

      <div className="relative z-10 rounded-2xl bg-white border border-slate-200/70 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-heading font-bold text-navy">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs font-medium text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <span className="text-[11px] font-mono font-semibold text-electric bg-electric-soft px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Live flow
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {rows.map((row, idx) => {
            const isLast = idx === rows.length - 1;
            const isActive = idx === highlightedIndex;
            const tone = row.tone || (isLast ? 'accent' : 'slate');
            const StatusIcon = ICON_MAP[tone];

            return (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                  delay: 0.08 + idx * 0.07,
                }}
                onMouseEnter={() => setHoveredRow(idx)}
                onMouseLeave={() => setHoveredRow(null)}
                className={cn(
                  'relative px-5 py-3.5 flex items-center justify-between gap-4 transition-colors duration-300',
                  isActive ? 'bg-blue-50/75' : isLast ? 'bg-blue-50/30' : 'bg-white'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`workflow-bar-${title}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-electric"
                  />
                )}

                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={cn(
                      'text-[11px] font-mono w-4 shrink-0 transition-colors',
                      isActive ? 'text-electric font-bold' : 'text-slate-400'
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={cn(
                      'text-sm sm:text-[15px] truncate transition-colors',
                      isLast || isActive
                        ? 'font-bold text-navy'
                        : 'font-medium text-slate-700'
                    )}
                  >
                    {row.label}
                  </span>
                </div>

                {row.mono ? (
                  <motion.span
                    animate={{ scale: isActive ? 1.05 : 1 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      'font-mono text-sm sm:text-base font-bold tabular-nums shrink-0',
                      isLast || isActive ? 'text-electric' : 'text-navy'
                    )}
                  >
                    {row.value}
                  </motion.span>
                ) : (
                  <motion.span
                    animate={{ scale: isActive ? 1.05 : 1 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border shrink-0',
                      TONE_MAP[tone] || TONE_MAP.slate
                    )}
                  >
                    {StatusIcon && <StatusIcon size={12} />}
                    {row.value}
                    {isLast && tone === 'accent' && <ArrowRight size={12} />}
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default WorkflowSheet;
