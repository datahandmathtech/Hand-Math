import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, Award } from 'lucide-react';
import SectionTag from './SectionTag';
import AnimatedNumber from './AnimatedNumber';

const TOTAL_SLOTS = 100;

const RoadTo100Section = ({
  ctaTo = '/founder#letter',
  ctaLabel = 'Read Rahul’s note',
  scrollToLetter = false,
  showClientName = false,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const firstClientLabel = showClientName
    ? 'Unnati Arts'
    : 'Client #01 · Marble & Stone';

  return (
    <section
      id="road"
      className="relative py-20 sm:py-24 bg-navy text-white overflow-hidden"
    >
      {/* Subtle architectural background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <motion.div
        animate={{ opacity: [0.45, 0.8, 0.45], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-electric/25 blur-[120px]"
      />
      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute -bottom-32 -right-24 w-[420px] h-[420px] rounded-full bg-amberbrand/15 blur-[120px]"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="lg:col-span-6 space-y-6"
          >
            <SectionTag dark>Road to 100 · One year</SectionTag>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[1.05]">
              One client.
              <br />
              <span className="text-amberbrand">99 to go.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              {showClientName ? (
                <>
                  Our goal is to build 100 customised software solutions for 100 businesses across India. We’re proud to start with{' '}
                  <strong className="text-amberbrand font-semibold">Unnati Arts</strong>, our first client.
                </>
              ) : (
                <>
                  Our goal is to build 100 customised software solutions for 100 businesses across India. We’re proud to start with{' '}
                  <strong className="text-amberbrand font-semibold">our first client</strong>{' '}
                  in Marble &amp; Stone Manufacturing.
                </>
              )}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              {scrollToLetter ? (
                <a
                  href="#letter"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-navy font-semibold text-sm hover:bg-amberbrand hover:-translate-y-0.5 transition-all shadow-lg shadow-black/25"
                >
                  <span>{ctaLabel}</span>
                  <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              ) : (
                <RouterLink
                  to={ctaTo}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-navy font-semibold text-sm hover:bg-amberbrand hover:-translate-y-0.5 transition-all shadow-lg shadow-black/25"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </RouterLink>
              )}
            </div>
          </motion.div>

          {/* Interactive 100-dot matrix + scoreboard */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                {/* 10x10 Dot Matrix */}
                <div className="sm:col-span-7">
                  <div className="flex items-center justify-between mb-3 text-xs text-slate-300">
                    <span className="font-semibold uppercase tracking-wider text-slate-400">
                      100 Businesses Tracker
                    </span>
                    <span className="font-mono text-amberbrand">
                      {hoveredIndex === 0
                        ? `#01 · ${firstClientLabel}`
                        : hoveredIndex !== null
                          ? `#${String(hoveredIndex + 1).padStart(2, '0')} · Open slot`
                          : '01 / 100 Active'}
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-10 gap-2 p-4 rounded-2xl bg-navy-dark/70 border border-white/10"
                    role="img"
                    aria-label="1 out of 100 clients onboarded"
                  >
                    {Array.from({ length: TOTAL_SLOTS }, (_, i) => {
                      const isFirst = i === 0;
                      const waveDelay = Math.min(0.45, ((i % 10) + Math.floor(i / 10)) * 0.02);
                      return (
                        <motion.button
                          key={i}
                          type="button"
                          initial={{ scale: 0.4, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 20,
                            delay: waveDelay,
                          }}
                          whileHover={{ scale: 1.4 }}
                          onMouseEnter={() => setHoveredIndex(i)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          onFocus={() => setHoveredIndex(i)}
                          onBlur={() => setHoveredIndex(null)}
                          aria-label={
                            isFirst
                              ? `Client 01: ${firstClientLabel}`
                              : `Slot ${i + 1}: Open`
                          }
                          className={
                            isFirst
                              ? 'aspect-square rounded-full bg-amberbrand ring-4 ring-amberbrand/30 shadow-[0_0_20px_rgba(255,196,47,0.9)] animate-pulse'
                              : 'aspect-square rounded-full bg-slate-600/45 hover:bg-electric/80 transition-colors'
                          }
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Live Kinetic Counters */}
                <div className="sm:col-span-5 flex flex-col justify-between gap-4">
                  <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-amberbrand/30 transition-colors">
                    <div className="flex items-baseline gap-1.5 font-heading">
                      <AnimatedNumber
                        value={1}
                        padZero={2}
                        duration={0.9}
                        className="text-4xl sm:text-5xl font-bold text-white tabular-nums"
                      />
                      <span className="text-lg sm:text-xl font-semibold text-slate-400">
                        / 100
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 mt-1">Clients on board</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-amberbrand/30 transition-colors">
                    <AnimatedNumber
                      value={99}
                      duration={1.1}
                      className="text-4xl sm:text-5xl font-heading font-bold text-amberbrand tabular-nums block"
                    />
                    <p className="text-sm text-slate-300 mt-1">Still to go</p>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-300 px-1">
                    <Award size={16} className="text-amberbrand shrink-0" />
                    <span>
                      First onboarded:{' '}
                      <strong className="text-white">
                        {showClientName
                          ? 'Unnati Arts · Marble & Stone ERP'
                          : 'Marble & Stone ERP · Client #01'}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Animated Progress Track */}
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Year 1 Milestone Progress</span>
                  <span className="text-amberbrand font-semibold">1% Complete</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: '4%' }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-amberbrand to-yellow-300"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoadTo100Section;
