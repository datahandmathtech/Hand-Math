import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Award, Info, LogIn } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import AnimatedNumber from '../components/AnimatedNumber';
import ConversationCTA from '../components/ConversationCTA';
import { WORK_PROJECTS } from '../data/handmathContent';
import { cn } from '../utils/cn';

const FILTER_TABS = ['All projects', 'Software', 'Websites'];

const ProjectWorkflowDisclosure = ({ text }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="pt-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 text-sm font-bold text-electric hover:text-electric-deep transition-colors"
      >
        <Info size={16} />
        <span>Behind the workflow</span>
        <ChevronDown
          size={15}
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden"
          >
            <p className="mt-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm text-slate-600 leading-relaxed">
              {text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All projects');

  const visibleProjects = WORK_PROJECTS.filter((project) =>
    activeFilter === 'All projects' ? true : project.type === activeFilter
  );

  return (
    <main>
      <SEO
        title="Our work"
        description="Our work — Handmath builds custom software and reporting systems for businesses across India."
        url="/work"
      />

      {/* Header */}
      <section className="relative pt-36 sm:pt-40 pb-12 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <div className="container relative z-10">
          <div className="max-w-3xl space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <SectionTag>Selected projects</SectionTag>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
              <AnimatedText text="Our software" accentText="and websites." />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed"
            >
              Explore the business problem behind each project. These concept previews use sample figures and illustrative images in place of production screenshots.
            </motion.p>

            {/* Sliding Filter Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="pt-3 inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/80 shadow-sm"
              id="filter"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(tab)}
                    className={cn(
                      'relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors z-10',
                      active ? 'text-white' : 'text-navy hover:text-electric'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-navy shadow-md -z-10"
                      />
                    )}
                    {tab}
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Showcase Cards */}
      <section className="py-10">
        <div className="container space-y-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              if (project.isFirstClient) {
                return (
                  <motion.section
                    key={project.id}
                    id={project.id}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                    whileHover={{ y: -4 }}
                    className="rounded-[28px] bg-gradient-to-br from-navy via-navy-light to-navy-dark text-white p-6 sm:p-8 lg:p-10 border border-white/10 shadow-2xl overflow-hidden relative"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.65, 0.35] }}
                      transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amberbrand/15 blur-[90px]"
                    />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-3.5">
                        <SectionTag dark>{project.tag}</SectionTag>
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight">
                            {project.title}
                          </h2>
                          {project.industry && (
                            <span className="text-sm font-semibold text-amberbrand">
                              ({project.industry})
                            </span>
                          )}
                        </div>
                        {project.builtSummary && (
                          <p className="text-white/95 text-sm sm:text-base font-medium leading-relaxed max-w-2xl">
                            {project.builtSummary}
                          </p>
                        )}
                        <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                          {project.description}
                        </p>
                        <RouterLink
                          to={project.to}
                          className="group inline-flex items-center gap-2 text-amberbrand text-sm font-bold hover:text-white transition-colors pt-1"
                        >
                          <span>{project.linkLabel}</span>
                          <ArrowUpRight
                            size={16}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </RouterLink>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 hover:bg-white/[0.13] transition-colors">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amberbrand mb-2">
                            <Award size={15} />
                            <span>Road to 100</span>
                          </div>
                          <div className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-2 tabular-nums">
                            <AnimatedNumber value={1} padZero={2} />{' '}
                            <span className="text-amberbrand">of 100</span>
                          </div>
                          <p className="text-sm text-slate-200 leading-relaxed">
                            Our first client is on board. We have 99 more businesses to meet.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.section>
                );
              }

              const mockBg =
                project.mock?.tone === 'emerald'
                  ? 'from-emerald-50 via-white to-teal-50/70'
                  : project.mock?.tone === 'amber'
                    ? 'from-amber-50 via-white to-orange-50/70'
                    : 'from-blue-50 via-white to-indigo-50/70';

              return (
                <motion.section
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 22,
                    delay: idx * 0.04,
                  }}
                  whileHover={{ y: -4 }}
                  className="rounded-[32px] bg-white border border-slate-200/80 p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-20px_rgba(11,21,40,0.08)] hover:shadow-[0_28px_60px_-20px_rgba(30,79,240,0.16)] transition-shadow duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-5">
                      <SectionTag>{project.tag}</SectionTag>
                      <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
                        {project.title}
                      </h2>
                      <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                        {project.description}
                      </p>

                      {project.behindWorkflow && (
                        <ProjectWorkflowDisclosure text={project.behindWorkflow} />
                      )}

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary group"
                          >
                            <span>{project.ctaLabel}</span>
                            <ArrowUpRight
                              size={17}
                              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </a>
                        ) : (
                          <RouterLink to={project.to} className="btn-primary group">
                            <span>{project.ctaLabel}</span>
                            <ArrowUpRight
                              size={17}
                              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </RouterLink>
                        )}

                        {project.secondaryHref && (
                          <a
                            href={project.secondaryHref}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-secondary group"
                          >
                            <LogIn size={16} className="text-electric" />
                            <span>{project.secondaryCtaLabel}</span>
                            <ArrowUpRight
                              size={16}
                              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div
                        className={cn(
                          'group rounded-[28px] p-5 sm:p-7 bg-gradient-to-br border border-slate-200/80 shadow-inner',
                          mockBg
                        )}
                      >
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-slate-500">
                            {project.mock.badge}
                          </span>
                          <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                        </div>

                        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-sm">
                          <h3 className="text-xl sm:text-2xl font-heading font-bold text-navy">
                            {project.mock.titlePrefix}{' '}
                            {project.mock.titleAccent && (
                              <span className="text-electric">
                                {project.mock.titleAccent}
                              </span>
                            )}
                          </h3>
                          {project.mock.subtitle && (
                            <p className="text-sm text-slate-500 mt-1 mb-4">
                              {project.mock.subtitle}
                            </p>
                          )}

                          {project.mock.image && (
                            <div className="my-4 space-y-2 overflow-hidden rounded-xl">
                              <img
                                loading="lazy"
                                src={project.mock.image}
                                alt={project.mock.imageAlt}
                                className="w-full h-44 object-cover rounded-xl border border-slate-200/70 transition-transform duration-700 group-hover:scale-105"
                              />
                              <p className="text-sm font-bold text-navy">
                                {project.mock.caption}
                              </p>
                            </div>
                          )}

                          <div className="divide-y divide-slate-100 mt-2">
                            {project.mock.rows.map((row, rowIdx) => (
                              <motion.div
                                key={row.label}
                                initial={{ opacity: 0, x: -8 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 'some' }}
                                transition={{ delay: rowIdx * 0.05 }}
                                className="py-3 flex items-center justify-between gap-4"
                              >
                                <span className="text-sm text-slate-600 font-medium">
                                  {row.label}
                                </span>
                                <span
                                  className={cn(
                                    'font-mono font-bold tabular-nums',
                                    row.accent
                                      ? 'text-lg text-electric'
                                      : 'text-base text-navy'
                                  )}
                                >
                                  {row.value}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.section>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      <ConversationCTA
        headingBefore="Let’s discuss "
        headingAccent="your business."
        subtitle=""
        ctaLabel="Talk to Handmath"
      />
    </main>
  );
};

export default Work;
