import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Car,
  Factory,
  Boxes,
  Bus,
  Wrench,
  Plane,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import WorkflowSheet from '../components/WorkflowSheet';
import SpotlightCard from '../components/SpotlightCard';
import ConversationCTA from '../components/ConversationCTA';
import KeepExploring from '../components/KeepExploring';
import { INDUSTRIES_USE_CASES } from '../data/handmathContent';

const INDUSTRY_ICONS = {
  '01': Car,
  '02': Factory,
  '03': Boxes,
  '04': Bus,
  '05': Wrench,
  '06': Plane,
};

const Industries = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Industries"
        description="Industries — Handmath builds custom software and reporting systems for businesses across India."
        url="/industries"
      />

      {/* Hero */}
      <section className="relative pt-36 sm:pt-40 pb-20 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>Industries</SectionTag>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
                <AnimatedText
                  text="Different businesses."
                  accentText="Different numbers."
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Here are six examples of how we would approach an owner’s question. Choose the one closest to your workflow.
              </p>
              <div className="pt-1">
                <RouterLink to="/contact" className="btn-primary group">
                  <span>Describe your industry</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <WorkflowSheet
                tag="Illustrative workflow"
                title="From work to report"
                rows={[
                  { label: 'Staff records', value: 'Daily activity', tone: 'blue' },
                  { label: 'Manager reviews', value: 'Exceptions', tone: 'amber' },
                  { label: 'Owner sees', value: 'Final numbers', tone: 'accent' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Example Use Cases */}
      <section className="py-20 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <div className="max-w-2xl mb-10 space-y-3">
            <SectionTag>Sector playbooks</SectionTag>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
              Example use cases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_USE_CASES.map((item, idx) => {
              const Icon = INDUSTRY_ICONS[item.num] || Factory;
              const inner = (
                <SpotlightCard
                  delay={idx * 0.05}
                  className="h-full bg-white border border-slate-200/80 hover:border-electric/40 hover:shadow-[0_24px_50px_-16px_rgba(30,79,240,0.18)]"
                >
                  <div className="h-full flex flex-col justify-between p-7 group">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-electric-soft text-electric flex items-center justify-center group-hover:bg-electric group-hover:text-white group-hover:scale-105 transition-all duration-300">
                          <Icon size={22} />
                        </div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                          {item.num}
                        </span>
                      </div>

                      <h3 className="text-2xl font-heading font-bold text-navy mb-3 group-hover:text-electric transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-electric">
                      <span>{item.cta}</span>
                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </SpotlightCard>
              );

              return item.href ? (
                <a
                  key={item.num}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full"
                >
                  {inner}
                </a>
              ) : (
                <RouterLink key={item.num} to={item.to} className="block h-full">
                  {inner}
                </RouterLink>
              );
            })}
          </div>
        </div>
      </section>

      <ConversationCTA />

      <KeepExploring />
    </motion.main>
  );
};

export default Industries;
