import { Link as RouterLink } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Workflow,
  Layout,
  TrendingUp,
  Truck,
  BarChart3,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import WorkflowSheet from '../components/WorkflowSheet';
import RoadTo100Section from '../components/RoadTo100Section';
import FilmShowcaseCard from '../components/FilmShowcaseCard';
import ConversationCTA from '../components/ConversationCTA';
import SpotlightCard from '../components/SpotlightCard';
import MarqueeStrip from '../components/MarqueeStrip';
import { FILMS, HOME_CAPABILITIES } from '../data/handmathContent';

const CAPABILITY_ICONS = {
  '01': Code2,
  '02': Workflow,
  '03': Layout,
  '04': TrendingUp,
  '05': Truck,
  '06': BarChart3,
};

const HOME_MARQUEE_ITEMS = [
  'Custom Software',
  'Automation & APIs',
  'Websites & UI/UX',
  'Digital Growth',
  'LogKaro Fleet CRM',
  'Owner Reports',
  'Free Startup Support',
  'Road to 100 · Client #01 On Board',
];

const heroStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const Home = () => {
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 600], [0, -32]);

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Handmath Technologies India Private Limited',
    url: 'https://handmathtechnologiesindia.com/',
    logo: 'https://handmathtechnologiesindia.com/logo.png',
    telephone: '+91-9257109728',
    email: 'handmathtechnologies@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '20-A, Vijetri Vihar, Adarsh Nagar, Udaipur Shastri Circle',
      addressLocality: 'Udaipur',
      addressRegion: 'Rajasthan',
      postalCode: '313001',
      addressCountry: 'IN',
    },
  };

  return (
    <main>
      <SEO
        title="Home"
        description="Home — Handmath builds custom software and reporting systems for businesses across India."
        url="/"
        schema={homeSchema}
      />

      {/* Hero Section */}
      <section className="relative pt-36 sm:pt-40 pb-20 lg:pb-28 overflow-hidden bg-offwhite">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-70" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.75, 0.4] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-0 w-[620px] h-[620px] rounded-full bg-electric/12 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
          transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut', delay: 1.2 }}
          className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-amberbrand/15 blur-[110px]"
        />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <motion.div
              variants={heroStagger}
              initial="hidden"
              animate="visible"
              className="lg:col-span-6 space-y-6"
            >
              <motion.div variants={heroItem}>
                <SectionTag>Custom software for India</SectionTag>
              </motion.div>

              <motion.h1
                variants={heroItem}
                className="text-4xl sm:text-5xl lg:text-[64px] font-heading font-extrabold text-navy tracking-tight leading-[1.04]"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    Understand
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    the business.
                  </motion.span>
                </span>
                <span className="text-electric block">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '105%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                    >
                      Then build
                    </motion.span>
                  </span>
                  <span className="relative inline-block whitespace-nowrap">
                    <motion.span
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                    >
                      software.
                    </motion.span>
                    <svg
                      viewBox="0 0 360 20"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute left-0 -bottom-1.5 w-full h-3.5 overflow-visible"
                    >
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        fill="none"
                        stroke="#FFC42F"
                        strokeWidth="8"
                        strokeLinecap="round"
                        d="M4 13 Q140 2 354 9"
                      />
                    </svg>
                  </span>
                </span>
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="text-base sm:text-xl text-slate-600 max-w-xl leading-relaxed"
              >
                We turn the way you run your business into software your team can use and reports you can act on.
              </motion.p>

              <motion.div
                variants={heroItem}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <RouterLink to="/build" className="btn-primary group">
                  <span>Build my software</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
                <RouterLink to="/work" className="btn-secondary group">
                  <span>See our work</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </motion.div>

              <motion.div variants={heroItem} className="pt-2">
                <a
                  href="#road"
                  className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-slate-200/90 shadow-sm text-xs sm:text-sm font-semibold text-navy hover:border-electric/40 hover:text-electric transition-all hover:-translate-y-0.5"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-amberbrand ring-4 ring-amberbrand/20 shrink-0 animate-pulse" />
                  <span>Road to 100 · 1 client on board · 99 to go</span>
                  <ArrowDown
                    size={14}
                    className="text-electric transition-transform group-hover:translate-y-0.5"
                  />
                </a>
              </motion.div>
            </motion.div>

            {/* Hero Visual Showcase with Scroll Parallax */}
            <motion.div
              style={{ y: visualY }}
              initial={{ opacity: 0, scale: 0.94, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[32px] bg-white p-3 sm:p-4 border border-slate-200/90 shadow-[0_32px_80px_-24px_rgba(11,21,40,0.18)]">
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-slate-100 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono font-medium text-slate-400">
                    workflow → software → closing numbers
                  </span>
                </div>

                <div className="rounded-2xl overflow-hidden bg-slate-50">
                  <img
                    src="/media/business.webp"
                    alt="A business owner and software designer mapping a workflow together"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Floating Micro Telemetry Badge 1 */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-4 rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-3 border border-slate-200 shadow-xl"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy">Built around one real order</p>
                  <p className="text-[11px] text-slate-500">Rules · Screens · Closing report</p>
                </div>
              </motion.div>

              {/* Floating Micro Telemetry Badge 2 */}
              <motion.div
                animate={{ y: [5, -6, 5] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2.5 absolute -top-4 -right-3 rounded-2xl bg-navy text-white px-4 py-2.5 border border-white/10 shadow-xl"
              >
                <span className="w-2 h-2 rounded-full bg-amberbrand animate-pulse" />
                <span className="text-xs font-mono font-bold">
                  01 / 100 · Road to 100
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <MarqueeStrip items={HOME_MARQUEE_ITEMS} />

      {/* Road to 100 */}
      <RoadTo100Section />

      {/* Newly Registered Startups */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>For newly registered startups</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                Your first steps are on us.
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Tell us what you’ve registered and what you want to launch. Handmath offers free guidance and services to newly registered startups across India. Together we’ll decide what to set up first.
              </p>
              <div className="pt-1">
                <RouterLink to="/startups" className="btn-primary group">
                  <span>Explore free support</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="group relative rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.14)] bg-slate-100">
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

      {/* Founder's Desk & Video */}
      <section className="py-20 sm:py-24 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>Founder’s Desk · Rahul Gupta</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                I’m proud to start at one.
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Our first client is already on the Road to 100. I want to share why we’re counting from day one, and what I want every business owner to experience when they work with us.
              </p>
              <div className="pt-1">
                <RouterLink to="/founder" className="btn-primary group">
                  <span>Visit the Founder’s Desk</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <FilmShowcaseCard {...FILMS.question} />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Bento Grid */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-12 space-y-4"
          >
            <SectionTag>Capabilities</SectionTag>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
              What can we build with you?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.num] || Sparkles;
              const cardContent = (
                <SpotlightCard
                  delay={idx * 0.06}
                  className="h-full bg-offwhite border border-slate-200/80 hover:bg-white hover:border-electric/40 hover:shadow-[0_24px_50px_-16px_rgba(30,79,240,0.18)]"
                >
                  <div className="h-full flex flex-col justify-between p-7 group">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 text-electric flex items-center justify-center shadow-sm group-hover:bg-electric group-hover:text-white group-hover:border-electric group-hover:scale-110 transition-all duration-300">
                          <Icon size={22} />
                        </div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                          {cap.num}
                        </span>
                      </div>

                      <h3 className="text-2xl font-heading font-bold text-navy mb-3 group-hover:text-electric transition-colors">
                        {cap.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-200/70 flex items-center justify-between text-sm font-bold text-electric">
                      <span>{cap.cta}</span>
                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </SpotlightCard>
              );

              return cap.href ? (
                <a
                  key={cap.num}
                  href={cap.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full"
                >
                  {cardContent}
                </a>
              ) : (
                <RouterLink key={cap.num} to={cap.to} className="block h-full">
                  {cardContent}
                </RouterLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* For Business Owners */}
      <section className="py-20 sm:py-24 bg-offwhite">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>For business owners</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                From daily entries to{' '}
                <span className="text-electric">the final numbers.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                A sale can cover its costs while the invoice is still unpaid. Try the calculator with your own figures.
              </p>
              <div className="pt-1">
                <RouterLink to="/reports" className="btn-primary group">
                  <span>Try the calculator</span>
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
                title="Sample order report"
                rows={[
                  { label: 'Revenue', value: '₹6,500', mono: true },
                  { label: 'Direct costs', value: '₹3,000', mono: true },
                  { label: 'Contribution', value: '₹3,500', mono: true },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Work Preview */}
      <section className="py-20 sm:py-24 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>Our work</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                What happens after a customer says yes?
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                For a manufacturer, an order may mean reserving materials. For a service firm, it means assigning people. We design each handover around what your team needs to do next.
              </p>
              <div className="pt-1">
                <RouterLink to="/work" className="btn-primary group">
                  <span>Explore our work</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <WorkflowSheet
                tag="ILLUSTRATIVE WORKFLOW"
                title="Order 024 · Custom furniture"
                accentTone="emerald"
                rows={[
                  { label: 'Measurements', value: 'Confirmed', tone: 'emerald' },
                  { label: 'Advance', value: 'Received', tone: 'blue' },
                  { label: 'Materials', value: 'Reserved', tone: 'indigo' },
                  { label: 'Next step', value: 'Production', tone: 'accent' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <ConversationCTA />
    </main>
  );
};

export default Home;
