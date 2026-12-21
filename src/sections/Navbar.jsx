import { useState, useEffect, useRef } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Code2,
  Workflow,
  Layout,
  TrendingUp,
  BarChart3,
  Building2,
  Hammer,
  Sparkles,
  LogIn,
} from 'lucide-react';
import { cn } from '../utils/cn';
import { COMPANY_INFO, SERVICES_NAV } from '../data/handmathContent';
import ScrollProgressBar from '../components/ScrollProgressBar';

const SERVICE_ICONS = {
  '/software': Code2,
  '/automation': Workflow,
  '/websites': Layout,
  '/growth': TrendingUp,
  '/reports': BarChart3,
  '/industries': Building2,
  '/build': Hammer,
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isServiceRoute = SERVICES_NAV.some((item) => item.path === location.pathname);

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesOpen(true);
  };

  const closeDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const closeAllMenus = () => {
    setServicesOpen(false);
    setIsMobileMenuOpen(false);
  };

  const primaryLinks = [
    { name: 'Our work', path: '/work' },
    { name: 'LogKaro', href: COMPANY_INFO.logkaroUrl, external: true },
    { name: 'Startups', path: '/startups' },
    { name: 'Founder’s Desk', path: '/founder' },
    { name: 'Our story', path: '/story' },
  ];

  return (
    <header id="top" className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      <ScrollProgressBar />

      {/* Startup Announcement Bar */}
      <RouterLink
        to="/startups"
        onClick={closeAllMenus}
        className="pointer-events-auto flex items-center justify-center gap-2 bg-navy text-white text-xs sm:text-[13px] py-2 px-4 text-center hover:bg-navy-light transition-colors border-b border-white/10"
      >
        <span className="inline-flex h-2 w-2 rounded-full bg-amberbrand animate-pulse shrink-0" />
        <span className="text-slate-200">Newly registered startup?</span>
        <span className="font-bold text-amberbrand inline-flex items-center gap-1">
          Get free guidance and services →
        </span>
      </RouterLink>

      {/* Floating Glass Navbar */}
      <div className="px-4 sm:px-6 lg:px-8 pt-3 transition-all duration-300">
        <nav
          aria-label="Primary navigation"
          className={cn(
            'mx-auto w-full max-w-7xl pointer-events-auto rounded-full transition-all duration-300 px-4 sm:px-6 lg:px-7',
            isScrolled
              ? 'bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_14px_40px_-15px_rgba(11,21,40,0.16)] py-2.5'
              : 'bg-white/90 backdrop-blur-xl border border-slate-200/75 shadow-[0_8px_28px_-12px_rgba(11,21,40,0.08)] py-3'
          )}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand */}
            <RouterLink
              to="/"
              onClick={closeAllMenus}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <img
                src="/logo.png"
                alt="Handmath"
                className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
              />
              <span className="font-heading font-bold text-xl tracking-tight text-navy">
                Handmath
              </span>
            </RouterLink>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Services Mega Dropdown */}
              <div
                className="relative"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  className={cn(
                    'relative px-3.5 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-1.5 transition-colors',
                    isServiceRoute || servicesOpen
                      ? 'text-electric'
                      : 'text-navy/75 hover:text-navy'
                  )}
                >
                  {(isServiceRoute || servicesOpen) && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-electric-soft -z-10"
                    />
                  )}
                  <span>Services</span>
                  <ChevronDown
                    size={14}
                    className={cn(
                      'transition-transform duration-200',
                      servicesOpen && 'rotate-180'
                    )}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-[calc(100%+14px)] left-0 w-[620px] rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200/80 shadow-[0_32px_70px_-20px_rgba(11,21,40,0.22)] p-3 z-50"
                    >
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICES_NAV.map((item) => {
                          const Icon = SERVICE_ICONS[item.path] || Sparkles;
                          const isActive = location.pathname === item.path;
                          const isBuilder = item.path === '/build';
                          return (
                            <RouterLink
                              key={item.path}
                              to={item.path}
                              onClick={closeAllMenus}
                              className={cn(
                                'group flex items-start gap-3.5 p-3.5 rounded-2xl transition-all border',
                                isBuilder &&
                                  'col-span-2 bg-electric-soft/50 border-electric/15 hover:bg-electric-soft',
                                !isBuilder &&
                                  (isActive
                                    ? 'bg-electric-soft/70 border-electric/20'
                                    : 'border-transparent hover:bg-slate-50 hover:border-slate-200/70')
                              )}
                            >
                              <div
                                className={cn(
                                  'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-200 group-hover:scale-105',
                                  isActive || isBuilder
                                    ? 'bg-electric text-white border-electric'
                                    : 'bg-slate-50 text-electric border-slate-200/80 group-hover:bg-electric group-hover:text-white group-hover:border-electric'
                                )}
                              >
                                <Icon size={18} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-heading font-bold text-sm text-navy group-hover:text-electric transition-colors">
                                    {item.name}
                                  </span>
                                  <ArrowUpRight
                                    size={14}
                                    className="text-slate-400 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                                  />
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                                  {item.desc}
                                </p>
                              </div>
                            </RouterLink>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {primaryLinks.map((item) => {
                if (item.external) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={closeAllMenus}
                      className="px-3.5 py-2 rounded-full text-sm font-semibold text-navy/75 hover:text-navy hover:bg-slate-100/70 transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight size={14} className="opacity-60" />
                    </a>
                  );
                }

                const isActive = location.pathname === item.path;
                return (
                  <RouterLink
                    key={item.path}
                    to={item.path}
                    onClick={closeAllMenus}
                    className={cn(
                      'relative px-3.5 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap',
                      isActive
                        ? 'text-electric'
                        : 'text-navy/75 hover:text-navy hover:bg-slate-100/70'
                    )}
                  >
                    {isActive && !servicesOpen && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-electric-soft -z-10"
                      />
                    )}
                    {item.name}
                  </RouterLink>
                );
              })}
            </div>

            {/* Desktop CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <a
                href={COMPANY_INFO.logkaroLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white text-navy font-semibold text-xs hover:border-electric/40 hover:text-electric transition-all whitespace-nowrap"
              >
                <LogIn size={14} />
                <span>LogKaro Login</span>
              </a>

              <RouterLink
                to="/contact"
                onClick={closeAllMenus}
                className="group inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-electric text-white font-semibold text-xs sm:text-sm hover:bg-electric-deep hover:-translate-y-0.5 transition-all shadow-md shadow-electric/25 whitespace-nowrap"
              >
                <span>Let’s talk</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </RouterLink>

              <button
                type="button"
                aria-controls="mobile-nav"
                aria-expanded={isMobileMenuOpen}
                aria-label="Menu"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-10 h-10 rounded-full bg-slate-100 text-navy flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden pointer-events-auto mt-2 mx-auto max-w-7xl rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="p-5 max-h-[75vh] overflow-y-auto space-y-3">
                {/* Mobile Services Accordion */}
                <div className="border-b border-slate-100 pb-3">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between py-2 text-base font-heading font-bold text-navy"
                  >
                    <span>Services</span>
                    <ChevronDown
                      size={18}
                      className={cn(
                        'transition-transform',
                        mobileServicesOpen && 'rotate-180 text-electric'
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2 space-y-1.5">
                          {SERVICES_NAV.map((item) => {
                            const Icon = SERVICE_ICONS[item.path] || Sparkles;
                            return (
                              <RouterLink
                                key={item.path}
                                to={item.path}
                                onClick={closeAllMenus}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-electric-soft transition-colors"
                              >
                                <div className="w-8 h-8 rounded-lg bg-electric-soft text-electric flex items-center justify-center shrink-0">
                                  <Icon size={16} />
                                </div>
                                <span className="text-sm font-semibold text-navy">
                                  {item.name}
                                </span>
                              </RouterLink>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Primary Mobile Links */}
                <div className="space-y-1">
                  {primaryLinks.map((item) =>
                    item.external ? (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeAllMenus}
                        className="flex items-center justify-between py-2.5 px-2 rounded-xl text-base font-heading font-bold text-navy hover:bg-slate-50"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight size={16} className="text-slate-400" />
                      </a>
                    ) : (
                      <RouterLink
                        key={item.path}
                        to={item.path}
                        onClick={closeAllMenus}
                        className={cn(
                          'block py-2.5 px-2 rounded-xl text-base font-heading font-bold',
                          location.pathname === item.path
                            ? 'bg-electric-soft text-electric'
                            : 'text-navy hover:bg-slate-50'
                        )}
                      >
                        {item.name}
                      </RouterLink>
                    )
                  )}

                  <a
                    href={COMPANY_INFO.logkaroLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeAllMenus}
                    className="flex items-center justify-between py-2.5 px-3 mt-2 rounded-xl text-sm font-bold bg-navy text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LogIn size={16} />
                      LogKaro Login
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
