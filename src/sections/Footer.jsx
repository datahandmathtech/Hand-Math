import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  MessageCircle,
  LogIn,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/handmathContent';
import { cn } from '../utils/cn';

const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Custom software', to: '/software' },
      { label: 'Automation & APIs', to: '/automation' },
      { label: 'Websites & UI/UX', to: '/websites' },
      { label: 'Digital growth', to: '/growth' },
      { label: 'Owner reports', to: '/reports' },
    ],
  },
  {
    title: 'Products & Work',
    links: [
      { label: 'Our work', to: '/work' },
      { label: 'LogKaro', href: COMPANY_INFO.logkaroUrl, external: true },
      { label: 'LogKaro Login', href: COMPANY_INFO.logkaroLoginUrl, external: true },
      { label: 'Industries', to: '/industries' },
      { label: 'Build my software', to: '/build' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Road to 100', to: '/#road' },
      { label: 'Free startup support', to: '/startups' },
      { label: 'Founder’s Desk', to: '/founder' },
      { label: 'Our story', to: '/story' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

const Footer = () => {
  const location = useLocation();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070F1F] text-slate-300 border-t border-slate-800/80 overflow-hidden">
      {/* Subtle Top Gradient Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-electric/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 w-[460px] h-[260px] bg-electric/10 rounded-full blur-[120px]"
      />

      <div className="container relative z-10 py-14 sm:py-16">
        {/* Main Grid: Brand + Direct Contact on Left, 3 Clean Columns on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-12 border-b border-white/10">
          {/* Brand & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3.5">
              <RouterLink
                to="/"
                className="inline-flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-xl shadow-md hover:opacity-95 transition-opacity"
              >
                <img
                  src="/logo.png"
                  alt="Handmath"
                  className="h-7 w-auto object-contain"
                />
                <span className="font-heading font-bold text-base text-navy">
                  Handmath
                </span>
              </RouterLink>

              <RouterLink
                to="/#road"
                className="inline-flex items-center gap-2 text-xs font-mono font-medium text-amberbrand hover:text-white transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amberbrand animate-pulse" />
                <span>Road to 100 · 01 / 100</span>
              </RouterLink>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              We turn the way you run your business into software your team can use and reports you can act on.
            </p>

            {/* Clean Contact List (No Bulky Pills) */}
            <div className="space-y-2.5 text-sm">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-amberbrand transition-colors font-medium"
                >
                  <Phone size={15} className="text-electric" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>

                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors text-xs font-semibold uppercase tracking-wider"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-amberbrand transition-colors font-medium break-all"
                >
                  <Mail size={15} className="text-electric shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Copy email"
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-400 pt-1 max-w-md leading-relaxed">
                <MapPin size={14} className="text-slate-500 mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.office}</span>
              </div>
            </div>
          </motion.div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((column, colIdx) => (
              <motion.div
                key={column.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.05 * colIdx }}
                className="space-y-4"
              >
                <h4 className="font-heading font-semibold text-xs uppercase tracking-[0.16em] text-slate-400">
                  {column.title}
                </h4>

                <ul className="space-y-2.5">
                  {column.links.map((item) => {
                    if (item.external) {
                      return (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1.5 text-sm text-amberbrand hover:text-white font-medium transition-colors"
                          >
                            <LogIn size={13} className="shrink-0" />
                            <span>{item.label}</span>
                            <ArrowUpRight
                              size={13}
                              className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                          </a>
                        </li>
                      );
                    }

                    const isCurrent =
                      item.to === '/'
                        ? location.pathname === '/' && !location.hash
                        : location.pathname === item.to;

                    return (
                      <li key={item.label}>
                        <RouterLink
                          to={item.to}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={cn(
                            'group inline-flex items-center gap-1.5 text-sm transition-colors',
                            isCurrent
                              ? 'text-white font-semibold'
                              : 'text-slate-400 hover:text-white'
                          )}
                        >
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            {item.label}
                          </span>
                          {isCurrent && (
                            <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
                          )}
                        </RouterLink>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clean Single-Row Legal & Utility Bottom Bar */}
        <div className="pt-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="font-semibold text-slate-200">
              © {currentYear} {COMPANY_INFO.legalName}
            </span>
            <span className="hidden sm:inline text-slate-700">·</span>
            <span className="font-mono text-slate-400">
              CIN {COMPANY_INFO.cin}
            </span>
            <span className="text-slate-700">·</span>
            <span className="font-mono text-slate-400">
              GSTIN {COMPANY_INFO.gstin}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-amberbrand transition-colors self-start md:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
