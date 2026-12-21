import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Box, CheckCircle2, XCircle } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import WorkflowSheet from '../components/WorkflowSheet';
import SpotlightCard from '../components/SpotlightCard';
import LiveWebsiteDemosSection from '../components/LiveWebsiteDemosSection';
import FAQSection from '../components/FAQSection';
import ConversationCTA from '../components/ConversationCTA';
import KeepExploring from '../components/KeepExploring';
import { SERVICE_PAGES } from '../data/handmathContent';

const ServiceOfferingPage = ({ serviceKey }) => {
  const page = SERVICE_PAGES[serviceKey];
  if (!page) return null;

  return (
    <main>
      <SEO
        title={page.seoTitle}
        description={page.seoDescription}
        url={`/${serviceKey}`}
      />

      {/* Hero Split */}
      <section className="relative pt-36 sm:pt-40 pb-20 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.45, 0.78, 0.45] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-20 right-0 w-[480px] h-[480px] bg-electric/12 rounded-full blur-[110px]"
        />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <SectionTag>{page.tag}</SectionTag>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
                <AnimatedText
                  text={page.headlineBefore.trim()}
                  accentText={page.headlineAccent}
                />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
              >
                {page.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-1 flex flex-wrap items-center gap-4"
              >
                <RouterLink
                  to={`/contact?service=${encodeURIComponent(page.contactService)}`}
                  className="btn-primary group"
                >
                  <span>{page.ctaLabel}</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>

                {serviceKey === 'websites' && (
                  <a href="#live-demos" className="btn-secondary group">
                    <Box size={16} className="text-electric" />
                    <span>Explore Live 3D Demos</span>
                    <ArrowDown
                      size={15}
                      className="text-electric transition-transform group-hover:translate-y-0.5"
                    />
                  </a>
                )}
              </motion.div>
            </div>

            <div className="lg:col-span-6">
              <WorkflowSheet
                tag={page.workflow.tag}
                title={page.workflow.title}
                rows={page.workflow.rows}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Live Interactive 3D Website Demos directly on /websites */}
      {serviceKey === 'websites' && <LiveWebsiteDemosSection />}

      {/* Deliverables & Capabilities (6 Cards) */}
      {page.deliverables && (
        <section className="py-20 bg-white border-t border-slate-200/70">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              className="max-w-3xl mb-12 space-y-3"
            >
              <SectionTag>What we deliver</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
                {page.deliverablesTitle}
              </h2>
              {page.deliverablesSubtitle && (
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {page.deliverablesSubtitle}
                </p>
              )}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {page.deliverables.map((item, idx) => (
                <SpotlightCard
                  key={item.num}
                  delay={idx * 0.05}
                  className="bg-offwhite border border-slate-200/80 hover:bg-white hover:border-electric/40 hover:shadow-[0_24px_50px_-16px_rgba(30,79,240,0.16)]"
                >
                  <article className="p-7 flex flex-col gap-3.5 h-full">
                    <span className="inline-flex w-fit font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                      {item.num}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="py-20 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="max-w-2xl mb-10 space-y-3"
          >
            <SectionTag>Process</SectionTag>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
              {page.stepsTitle}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.steps.map((step, idx) => (
              <SpotlightCard
                key={step.num}
                delay={idx * 0.08}
                className="bg-white border border-slate-200/80 shadow-[0_14px_40px_-16px_rgba(11,21,40,0.08)] hover:border-electric/40 hover:shadow-[0_24px_50px_-16px_rgba(30,79,240,0.16)]"
              >
                <article className="p-7 flex flex-col gap-4 h-full">
                  <span className="inline-flex w-fit font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                    {step.num}
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </p>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Before vs After Operational Shift */}
      {page.beforeAfter && (
        <section className="py-20 bg-white">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              className="max-w-3xl mb-10 space-y-3"
            >
              <SectionTag>{page.beforeAfter.tag}</SectionTag>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
                {page.beforeAfter.title}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl bg-offwhite border border-slate-200/80 p-7 sm:p-8 space-y-5"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  <XCircle size={15} className="text-rose-500" />
                  {page.beforeAfter.beforeTitle}
                </span>
                <ul className="space-y-3.5">
                  {page.beforeAfter.beforeItems.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-3xl bg-navy text-white border border-white/10 p-7 sm:p-8 space-y-5 shadow-xl"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amberbrand">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  {page.beforeAfter.afterTitle}
                </span>
                <ul className="space-y-3.5">
                  {page.beforeAfter.afterItems.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-emerald-400 mt-1 shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <FAQSection faqs={page.faqs} title="Practical questions" />

      <ConversationCTA />

      <KeepExploring />
    </main>
  );
};

export default ServiceOfferingPage;
