import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  LogIn,
  Navigation,
  Smartphone,
  ShieldCheck,
  Receipt,
  Truck,
  BarChart3,
  Phone,
  Lock,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import SpotlightCard from '../components/SpotlightCard';
import WorkflowSheet from '../components/WorkflowSheet';
import MarqueeStrip from '../components/MarqueeStrip';
import FAQSection from '../components/FAQSection';
import { COMPANY_INFO } from '../data/handmathContent';

const LOGKARO_MODULES = [
  {
    num: '01',
    icon: Navigation,
    title: 'Bookings & Dispatch',
    description:
      'Capture trip routes, pickup times, vehicle assignments, and fare agreements once—handovers happen cleanly without copying into spreadsheets.',
  },
  {
    num: '02',
    icon: Smartphone,
    title: 'Driver Duty & PWA',
    description:
      'Drivers log start/end odometer readings, attendance selfies, trip receipts, and expenses through a lightweight mobile web app.',
  },
  {
    num: '03',
    icon: Receipt,
    title: 'Trip Expenses & Balances',
    description:
      'Track fuel, driver pay, tolls, and customer advances per trip so unpaid balances stay visible even after a trip closes.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Vehicle Compliance Alerts',
    description:
      'Automated advance alerts for RC, PUC, Fitness certificates, Permits, and Insurance renewals across every vehicle in your fleet.',
  },
  {
    num: '05',
    icon: Truck,
    title: 'Fastag & Maintenance',
    description:
      'Monitor Fastag balances, recharge logs, servicing schedules, and spare-part history directly alongside vehicle utilization.',
  },
  {
    num: '06',
    icon: BarChart3,
    title: 'Owner Daily Reports',
    description:
      'See what each vehicle earned today before fixed costs, track pending receipts, and export attendance and settlement reports.',
  },
];

const LOGKARO_MARQUEE = [
  'Bookings & Dispatch',
  'Driver Selfie Punch-In',
  'Odometer Verification',
  'Fuel & Toll Expenses',
  'Balance Due Tracking',
  'RC · PUC · Insurance Alerts',
  'Fastag Logs',
  'Owner Daily Contribution',
];

const LOGKARO_FAQS = [
  {
    question: 'What is LogKaro?',
    answer:
      'LogKaro is Handmath’s fleet operations software, inspired by our founder’s taxi business. It connects bookings, dispatch, driver duties, trip expenses, vehicle compliance, and customer balances in one system.',
  },
  {
    question: 'How do existing fleet owners log in directly?',
    answer:
      'Click "Login to LogKaro" on this page (or from the LogKaro menu in the header) to open https://logkaro.com/login directly in your browser.',
  },
  {
    question: 'Do drivers need a heavy mobile app download?',
    answer:
      'No. LogKaro uses a fast Progressive Web App (PWA) for drivers so they can mark duty, upload odometer readings, and log trip expenses directly from their phone browser.',
  },
  {
    question: 'Can LogKaro show daily vehicle profit and pending balances?',
    answer:
      'Yes. You can see trip revenue minus fuel, driver pay, and trip expenses for each vehicle, along with any balance a customer still owes.',
  },
];

const LogKaro = () => {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'LogKaro',
    operatingSystem: 'Web, iOS, Android',
    applicationCategory: 'BusinessApplication',
    url: COMPANY_INFO.logkaroUrl,
    description:
      'Fleet operations software inspired by our founder’s taxi business. Connect bookings, drivers, trip expenses, compliance, and owner reports.',
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="LogKaro · Fleet Operations Software"
        description="LogKaro connects bookings, dispatch, driver duties, trip expenses, vehicle compliance, and owner reports. Direct LogKaro portal login available."
        url="/logkaro"
        schema={softwareSchema}
      />

      {/* Hero Section */}
      <section className="relative pt-36 sm:pt-40 pb-20 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.75, 0.4] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] bg-electric/12 rounded-full blur-[120px]"
        />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <SectionTag>Flagship Product · Fleet Management</SectionTag>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
                <AnimatedText
                  text="LogKaro — Software built for"
                  accentText="taxi & fleet owners."
                />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
              >
                Inspired by our founder’s taxi business. A booking changes hands between dispatch, the driver and billing—LogKaro connects every trip, expense and receipt so you can trace a balance back to its source.
              </motion.p>

              {/* Direct Login + Product Actions */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <a
                  href={COMPANY_INFO.logkaroLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group"
                >
                  <LogIn size={17} />
                  <span>Login to LogKaro</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <RouterLink
                  to="/contact?service=LogKaro"
                  className="btn-secondary group"
                >
                  <span>Book a Demo</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500"
              >
                <a
                  href={COMPANY_INFO.logkaroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-electric hover:underline"
                >
                  <span>Visit logkaro.com</span>
                  <ArrowUpRight size={14} />
                </a>
                <span>·</span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-electric transition-colors"
                >
                  <Phone size={14} className="text-electric" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </motion.div>
            </div>

            {/* Dashboard Preview Frame */}
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="rounded-[28px] bg-white p-3 border border-slate-200/90 shadow-[0_32px_80px_-24px_rgba(11,21,40,0.2)]">
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <a
                    href={COMPANY_INFO.logkaroLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-mono font-semibold text-slate-600 hover:text-electric transition-colors"
                  >
                    <Lock size={10} />
                    <span>logkaro.com/login</span>
                  </a>
                </div>

                <div className="rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src="/dashboard-preview.png"
                    alt="LogKaro fleet operations dashboard"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-4 rounded-2xl bg-navy text-white px-4 py-3 border border-white/10 shadow-xl"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-amberbrand animate-pulse" />
                <div>
                  <p className="text-xs font-bold">Car 07 · Daily Contribution</p>
                  <p className="text-[11px] font-mono text-amberbrand">
                    ₹3,500 after trip costs
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <MarqueeStrip items={LOGKARO_MARQUEE} />

      {/* Live Trip & Balance Workflow */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <WorkflowSheet
                tag="CONCEPT PREVIEW · SAMPLE DATA"
                title="LogKaro / Trip 024"
                subtitle="Pickup · 07:30 · Car 07"
                rows={[
                  { label: 'Trip fare', value: '₹4,800', mono: true },
                  { label: 'Collected', value: '₹3,000', mono: true },
                  { label: 'Balance due', value: '₹1,800', mono: true },
                ]}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>How a trip flows</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                A trip can close while{' '}
                <span className="text-electric">collection stays open.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                With a ₹4,800 fare and ₹3,000 received, ₹1,800 remains due. LogKaro separates trip completion from payment settlement so dispatchers, drivers, and accounts work off the same record.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <RouterLink to="/reports" className="btn-primary group">
                  <span>Try Owner Reports Calculator</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6 Core Modules */}
      <section className="py-20 bg-electric-soft/55 border-y border-slate-200/70">
        <div className="container">
          <div className="max-w-2xl mb-12 space-y-3">
            <SectionTag>Inside LogKaro</SectionTag>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
              Built around daily fleet work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOGKARO_MODULES.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <SpotlightCard
                  key={mod.num}
                  delay={idx * 0.05}
                  className="bg-white border border-slate-200/80 shadow-[0_14px_40px_-16px_rgba(11,21,40,0.08)] hover:border-electric/40"
                >
                  <div className="p-7 flex flex-col gap-4 h-full group">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-electric-soft text-electric flex items-center justify-center group-hover:bg-electric group-hover:text-white transition-colors">
                        <Icon size={22} />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                        {mod.num}
                      </span>
                    </div>

                    <h3 className="text-2xl font-heading font-bold text-navy group-hover:text-electric transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <FAQSection faqs={LOGKARO_FAQS} title="LogKaro questions" />

      {/* Direct Login Portal Band */}
      <section className="py-16 pb-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[32px] bg-gradient-to-br from-navy via-navy-light to-navy-dark text-white px-6 py-14 sm:px-12 sm:py-16 text-center overflow-hidden shadow-2xl"
          >
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-electric/30 blur-[100px] rounded-full" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <SectionTag dark>LogKaro Portal</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight">
                Ready to log in or{' '}
                <span className="text-amberbrand">see LogKaro live?</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-300">
                Existing users can sign in directly to the LogKaro dashboard, or call us at{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-amberbrand font-semibold hover:underline"
                >
                  {COMPANY_INFO.phone}
                </a>{' '}
                for a walkthrough.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <a
                  href={COMPANY_INFO.logkaroLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-amberbrand text-navy font-bold text-sm sm:text-base hover:bg-white transition-all hover:-translate-y-0.5 shadow-xl"
                >
                  <LogIn size={18} />
                  <span>Direct LogKaro Login</span>
                  <ArrowUpRight size={18} />
                </a>

                <RouterLink
                  to="/contact?service=LogKaro"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition-colors"
                >
                  <span>Request Setup</span>
                  <ArrowUpRight size={17} />
                </RouterLink>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
};

export default LogKaro;
