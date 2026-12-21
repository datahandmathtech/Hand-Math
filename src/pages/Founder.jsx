import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Quote } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import RoadTo100Section from '../components/RoadTo100Section';
import FilmShowcaseCard from '../components/FilmShowcaseCard';
import ConversationCTA from '../components/ConversationCTA';
import { FILMS } from '../data/handmathContent';

const Founder = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Founder’s Desk"
        description="Founder’s Desk — Handmath builds custom software and reporting systems for businesses across India."
        url="/founder"
      />

      {/* Entry Header */}
      <section className="relative pt-36 sm:pt-40 pb-14 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <div className="container relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <SectionTag>Founder’s Desk</SectionTag>
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-heading font-extrabold text-navy tracking-tight leading-[1.08]">
              <AnimatedText
                text="From the desk of"
                accentText="Rahul Gupta."
                accentNoWrap
              />
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              My goal is to understand 100 businesses in one year and build software around the way each one works. Here’s where we stand.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Road to 100 Band */}
      <RoadTo100Section ctaLabel="Read my letter" scrollToLetter showClientName />

      {/* Founder Letter */}
      <section id="letter" className="py-12 sm:py-14 bg-offwhite">
        <div className="container max-w-5xl">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="rounded-[28px] bg-white border border-slate-200/90 p-6 sm:p-9 shadow-[0_24px_60px_-22px_rgba(11,21,40,0.12)] space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <SectionTag>A letter from Rahul Gupta</SectionTag>
              <Quote size={22} className="text-electric/30" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-heading font-bold text-navy tracking-tight leading-[1.15]">
              I want to remember what it felt like to write the first name.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              I could have waited until we had ten clients or fifty before putting a number on this page. But today we have one, and I’m proud to tell you who it is.
            </p>

            {/* Client 01 Highlight Card (Compact) */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-2xl bg-gradient-to-r from-amber-50/90 via-white to-blue-50/40 border-l-4 border-amberbrand px-5 py-4 border border-slate-200/70 shadow-xs space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-navy">
                    Unnati Arts
                  </h3>
                  <span className="text-xs sm:text-sm font-semibold text-electric">
                    (Marble &amp; Stone Manufacturing)
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-amberbrand-deep">
                  CLIENT 01 OF 100
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-navy/85 leading-relaxed">
                Custom ERP built from enquiry and quotation to piece-level factory tracking, mobile approvals, dispatch challans, vendor/cash ledgers, and instant team alerts.
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                Thank you for trusting Handmath with the way you work.
              </p>
            </motion.div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              What I enjoy most is sitting across from an owner and asking, “Can you walk me through one order?” A few minutes in, I usually have a page full of questions. Who can change the price? Where does a delayed order show up? When do you know what you actually earned?
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every owner has a way of answering those questions. My job is to understand it well enough to turn it into software their team can use on the shop floor, with the final numbers clearly in the owner’s hands.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              There are 99 names still to come. I believe we’ll get there. And when we do, I want the hundredth owner to have as much of my attention as the first.
            </p>

            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <motion.div
                  initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
                  whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className="font-signature text-4xl sm:text-5xl text-electric leading-none inline-block whitespace-nowrap"
                >
                  Rahul Gupta
                </motion.div>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1.5">
                  Founder &amp; Business Systems Architect, Handmath
                </p>
              </div>

              <RouterLink to="/build" className="btn-primary group text-sm py-3 px-6">
                <span>Want to be Client 02? Walk me through one order</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </RouterLink>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Dual Sample Films */}
      <section className="py-16 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <FilmShowcaseCard {...FILMS.question} />
            <FilmShowcaseCard {...FILMS.firstCustomer} />
          </div>
        </div>
      </section>

      {/* Founder's Notes · Startups */}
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
              <SectionTag>Founder’s notes · Startups</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                What I’d set up before the first sale
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Give every enquiry a name, a next action and a person responsible. At the end of the week, check which conversations went quiet and why. That’s a useful first system for almost any new business.
              </p>
              <div className="pt-1">
                <RouterLink to="/startups" className="btn-primary group">
                  <span>Get startup support</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="group relative rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.14)]">
                <img
                  src="/media/start.webp"
                  loading="lazy"
                  alt="Founders planning their first customer workflow"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-navy/85 backdrop-blur-md text-white text-xs font-medium">
                  Illustrative photo
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ConversationCTA
        headingBefore="Let’s discuss "
        headingAccent="your business."
        subtitle=""
        ctaLabel="Talk to Handmath"
      />
    </motion.main>
  );
};

export default Founder;
