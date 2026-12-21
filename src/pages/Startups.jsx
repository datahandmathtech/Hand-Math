import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Globe, BarChart3 } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import FilmShowcaseCard from '../components/FilmShowcaseCard';
import SpotlightCard from '../components/SpotlightCard';
import FAQSection from '../components/FAQSection';
import ConversationCTA from '../components/ConversationCTA';
import { FILMS } from '../data/handmathContent';

const STARTUP_CARDS = [
  {
    num: '01',
    icon: Compass,
    title: 'Your first workflow',
    description:
      'Sketch the steps from an enquiry to delivery and payment. Agree on who owns each step and what needs recording.',
  },
  {
    num: '02',
    icon: Globe,
    title: 'Your digital presence',
    description:
      'Discuss your name, website structure, essential pages and how customers should reach you. Prioritise the launch essentials.',
  },
  {
    num: '03',
    icon: BarChart3,
    title: 'Your first owner report',
    description:
      'Choose the figures worth reviewing each week, such as leads received, orders won and money outstanding.',
  },
];

const STARTUP_FAQS = [
  {
    question: 'What is free?',
    answer:
      'Handmath charges no fee for the guidance and services agreed under the startup programme. We confirm what we’ll deliver with you. Third-party expenses such as domains, hosting and advertising are separate.',
  },
  {
    question: 'Who should get in touch?',
    answer:
      'Founders of newly registered startups anywhere in India. Tell us when you registered, what you sell and where you need help. No registration documents are required for this first enquiry.',
  },
  {
    question: 'Do I need to buy software?',
    answer:
      'You can ask for guidance before choosing any software. A shared register may be enough for your first few orders.',
  },
];

const Startups = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Free startup support"
        description="Free startup support — Handmath builds custom software and reporting systems for businesses across India."
        url="/startups"
      />

      {/* Entry Banner */}
      <section className="relative pt-36 sm:pt-40 pb-14 bg-offwhite border-b border-slate-200/70 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <div className="container relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <SectionTag>Startup support · Across India</SectionTag>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
              <AnimatedText text="Just registered?" accentText="Start here." />
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
              Handmath provides completely free guidance and services to newly registered startups. Bring your idea, your first business challenge and any work you’ve already done. We’ll agree on the support you need before we start.
            </p>
          </motion.div>
        </div>
      </section>

      {/* First Conversation + Film */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>Your first conversation</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                Walk us through your first sale.
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Suppose a customer calls tomorrow. Where will you record the enquiry? Who follows up? How will you know if you’ve been paid? That single conversation tells us which tools you need first.
              </p>
              <div className="pt-1">
                <RouterLink to="/contact?startup=1" className="btn-primary group">
                  <span>Request free startup support</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <FilmShowcaseCard {...FILMS.firstCustomer} />
            </div>
          </div>
        </div>
      </section>

      {/* What We Can Work On Together */}
      <section className="py-20 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <div className="max-w-2xl mb-10 space-y-3">
            <SectionTag>Startup programme</SectionTag>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
              What we can work on together
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STARTUP_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <SpotlightCard
                  key={card.num}
                  delay={idx * 0.08}
                  className="bg-white border border-slate-200/80 shadow-[0_14px_40px_-16px_rgba(11,21,40,0.08)] hover:border-electric/40"
                >
                  <article className="p-7 flex flex-col gap-4 h-full group">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-electric-soft text-electric flex items-center justify-center group-hover:bg-electric group-hover:text-white transition-colors">
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                        {card.num}
                      </span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-navy">
                      {card.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {card.description}
                    </p>
                  </article>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <FAQSection
        faqs={STARTUP_FAQS}
        title="Before you apply"
        defaultOpenIndex={0}
      />

      <ConversationCTA
        headingBefore="Let’s discuss "
        headingAccent="your business."
        subtitle=""
        ctaLabel="Request free support"
        to="/contact?startup=1"
      />
    </motion.main>
  );
};

export default Startups;
