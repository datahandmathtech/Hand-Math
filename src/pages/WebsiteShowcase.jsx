import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
  X,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  Box,
  FolderPlus,
} from 'lucide-react';
import { WEBSITE_SHOWCASE_SLOTS } from '../data/websiteShowcase';
import { cn } from '../utils/cn';

const FILTER_TABS = [
  { id: 'all', label: 'All 10 Websites' },
  { id: 'live', label: 'Live Demos' },
  { id: '3D E-Commerce', label: '3D E-Commerce' },
  { id: 'slots', label: 'Upcoming Slots (02–10)' },
];

const DEVICE_MODES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, widthClass: 'w-full h-full' },
  { id: 'tablet', label: 'Tablet (768px)', icon: Tablet, widthClass: 'w-[768px] max-w-full h-full' },
  { id: 'mobile', label: 'Mobile (390px)', icon: Smartphone, widthClass: 'w-[390px] max-w-full h-full' },
];

const WebsiteShowcase = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [previewSite, setPreviewSite] = useState(null);
  const [deviceMode, setDeviceMode] = useState('desktop');

  const liveSites = useMemo(
    () => WEBSITE_SHOWCASE_SLOTS.filter((s) => s.status === 'live'),
    []
  );
  const featuredLive = liveSites[0];

  const filteredSlots = useMemo(() => {
    if (activeTab === 'all') return WEBSITE_SHOWCASE_SLOTS;
    if (activeTab === 'live') return WEBSITE_SHOWCASE_SLOTS.filter((s) => s.status === 'live');
    if (activeTab === 'slots') return WEBSITE_SHOWCASE_SLOTS.filter((s) => s.status !== 'live');
    return WEBSITE_SHOWCASE_SLOTS.filter((s) => s.category === activeTab);
  }, [activeTab]);

  const openPreviewModal = (site) => {
    setDeviceMode('desktop');
    setPreviewSite(site);
  };

  useEffect(() => {
    const tidio = document.getElementById('tidio-chat');
    if (previewSite) {
      document.body.classList.add('preview-modal-open');
      try {
        window.tidioChatApi?.hide?.();
      } catch {
        // ignore if tidio API unavailable
      }
      if (tidio) tidio.style.display = 'none';
    } else {
      document.body.classList.remove('preview-modal-open');
      try {
        window.tidioChatApi?.show?.();
      } catch {
        // ignore
      }
      if (tidio) tidio.style.display = '';
    }
    return () => {
      document.body.classList.remove('preview-modal-open');
      if (tidio) tidio.style.display = '';
    };
  }, [previewSite]);

  return (
    <div className="min-h-screen bg-offwhite pb-20">
      {/* Hero Header */}
      <section className="relative overflow-hidden pt-36 pb-12 sm:pt-40">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/10 blur-[150px]" />

        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-black/5 bg-white/80 px-4 py-2 text-xs font-bold tracking-widest text-navy uppercase shadow-sm backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>Hand Math Web Studio</span>
            <span className="text-navy/30">&bull;</span>
            <span className="text-electric">{liveSites.length} Live / 10 Website Slots</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mx-auto max-w-4xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-6xl md:text-7xl"
          >
            3D &amp; Bespoke{' '}
            <span className="bg-gradient-to-r from-electric to-purple-600 bg-clip-text text-transparent">
              Website Portfolio
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-base font-normal text-navy/65 sm:text-lg"
          >
            A dedicated 10-project interactive showcase built by Hand Math IT Solutions — featuring
            live 3D WebGL storefronts, animated brand experiences, and instant device previews.
          </motion.p>
        </div>
      </section>

      {/* Featured Live Website Spotlight (#01 Royal Udaipur Pickles) */}
      {featuredLive && (
        <section className="container mx-auto mb-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card overflow-hidden border border-electric/15 bg-white/95 p-6 shadow-[0_24px_70px_-15px_rgba(37,99,235,0.12)] sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Visual Browser Frame Preview */}
              <div className="lg:col-span-6">
                <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl">
                  {/* Mock Browser Top Chrome */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-slate-900 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-medium text-white/75">
                      Slot #{featuredLive.slotNumber} &middot; {featuredLive.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Live
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={featuredLive.previewImage}
                      alt={`${featuredLive.title} live website preview`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy shadow">
                        360° Three.js WebGL Bottle Studio
                      </span>
                      <button
                        onClick={() => openPreviewModal(featuredLive)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-electric px-4 py-1.5 text-xs font-bold text-white shadow-lg transition hover:scale-105"
                      >
                        <Box className="h-3.5 w-3.5" />
                        <span>Interactive Preview</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Details & Actions */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    Featured Live Website #01
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-electric">
                    {featuredLive.category}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  {featuredLive.title}
                </h2>
                <p className="mt-1 text-sm font-semibold text-electric">{featuredLive.client}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy/70 sm:text-base">
                  {featuredLive.description}
                </p>

                {/* Highlights */}
                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {featuredLive.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl bg-offwhite px-3 py-2 text-xs font-semibold text-navy"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {featuredLive.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-navy/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Primary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => openPreviewModal(featuredLive)}
                    className="btn-primary inline-flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <Monitor className="h-4 w-4" />
                    <span>Launch Live 3D Preview</span>
                  </button>

                  <a
                    href={featuredLive.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline inline-flex items-center gap-2 text-sm"
                  >
                    <span>Open Fullscreen Tab</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* 10-Website Portfolio Grid Section */}
      <section className="container mx-auto px-6">
        <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h3 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              10-Website Collection Grid
            </h3>
            <p className="mt-1 text-sm text-navy/60">
              Live demos and pre-configured slots ready for upcoming client launches.
            </p>
          </div>

          {/* Animated Filter Pills */}
          <div className="relative flex flex-wrap gap-1 rounded-full border border-black/5 bg-black/5 p-1.5 backdrop-blur-sm">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative z-10 cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm',
                    active ? 'text-white' : 'text-navy/60 hover:text-navy'
                  )}
                >
                  {active && (
                    <motion.div
                      layoutId="website-tab-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-navy shadow-md"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of 10 Slots */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSlots.map((site) => {
              const isLive = site.status === 'live';
              return (
                <motion.div
                  layout
                  key={site.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    'group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300',
                    isLive
                      ? 'border-electric/25 bg-white shadow-[0_18px_45px_-12px_rgba(37,99,235,0.14)] hover:-translate-y-1'
                      : 'border-slate-200/80 bg-white/75 hover:border-electric/30 hover:bg-white hover:shadow-lg'
                  )}
                >
                  <div>
                    {/* Top Row: Slot Number & Status */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold tracking-wider text-navy/45">
                        SLOT #{site.slotNumber} / 10
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider',
                          site.badgeColor
                        )}
                      >
                        {isLive && (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        )}
                        {isLive ? 'Live Demo' : 'Ready Slot'}
                      </span>
                    </div>

                    {/* Preview Thumbnail or Blueprint Placeholder */}
                    {isLive && site.previewImage ? (
                      <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-100 bg-slate-900">
                        <img
                          src={site.previewImage}
                          alt={site.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                        <span className="absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-navy">
                          {site.category}
                        </span>
                      </div>
                    ) : (
                      <div
                        className={cn(
                          'relative mb-5 flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-gradient-to-br p-5 text-center',
                          site.accentGradient
                        )}
                      >
                        <div className="absolute inset-0 bg-white/88 backdrop-blur-sm" />
                        <div className="relative z-10 flex flex-col items-center">
                          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-navy/5 text-electric">
                            <Layers className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider text-navy/70">
                            {site.category}
                          </span>
                          <span className="mt-1 text-[11px] font-medium text-navy/50">
                            Template Ready &bull; Drop in /public/demos/{site.slug}/
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Title & Description */}
                    <h4 className="font-heading text-xl font-bold text-navy transition-colors group-hover:text-electric">
                      {site.title}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-navy/55">{site.client}</p>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-navy/65">
                      {site.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {site.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-slate-200 bg-offwhite px-2.5 py-0.5 text-[11px] font-semibold text-navy/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4">
                    {isLive ? (
                      <>
                        <button
                          onClick={() => openPreviewModal(site)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-electric px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Live 3D Preview</span>
                        </button>
                        <a
                          href={site.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-offwhite p-2.5 text-navy transition hover:border-electric hover:text-electric"
                          title="Open Fullscreen in New Tab"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </>
                    ) : (
                      <RouterLink
                        to="/contact"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-offwhite px-4 py-2.5 text-xs font-bold text-navy/75 transition hover:border-electric hover:bg-electric/5 hover:text-electric"
                      >
                        <FolderPlus className="h-3.5 w-3.5" />
                        <span>Build &amp; Publish to Slot #{site.slotNumber}</span>
                      </RouterLink>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Quick Developer Guide for Slots #02-#10 */}
        <div className="mt-14 rounded-3xl border border-electric/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-bold tracking-widest text-electric uppercase">
                Scalable 10-Website Architecture
              </span>
              <h4 className="mt-1 font-heading text-xl font-bold text-navy">
                How to Add Websites #02 through #10
              </h4>
              <p className="mt-1.5 max-w-2xl text-sm text-navy/65">
                Build each project with <code className="rounded bg-offwhite px-1.5 py-0.5 font-mono text-xs text-navy">base: &apos;./&apos;</code>,
                copy its <code className="rounded bg-offwhite px-1.5 py-0.5 font-mono text-xs text-navy">dist/</code> into{' '}
                <code className="rounded bg-offwhite px-1.5 py-0.5 font-mono text-xs text-navy">public/demos/&lt;slug&gt;/</code>,
                and flip <code className="rounded bg-offwhite px-1.5 py-0.5 font-mono text-xs text-navy">status: &apos;live&apos;</code> in{' '}
                <code className="rounded bg-offwhite px-1.5 py-0.5 font-mono text-xs text-navy">src/data/websiteShowcase.js</code>.
              </p>
            </div>
            <RouterLink
              to="/contact"
              className="btn-primary shrink-0 text-center text-sm"
            >
              Request Custom 3D Website
            </RouterLink>
          </div>
        </div>
      </section>

      {/* Interactive Live Device Switcher Preview Modal (Portaled above Tidio) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {previewSite && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ zIndex: 2147483647 }}
                className="fixed inset-0 flex flex-col bg-slate-950/95 backdrop-blur-md"
              >
            {/* Top Studio Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-900 px-4 py-3 text-white sm:px-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  LIVE
                </span>
                <div>
                  <h4 className="font-heading text-sm font-bold sm:text-base">
                    {previewSite.title}
                  </h4>
                  <p className="hidden text-[11px] text-white/60 sm:block">
                    {previewSite.client} &mdash; Interactive 3D &amp; Responsive Preview
                  </p>
                </div>
              </div>

              {/* Device Viewport Toggle */}
              <div className="flex items-center gap-1 rounded-full bg-white/10 p-1">
                {DEVICE_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const active = deviceMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setDeviceMode(mode.id)}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition',
                        active
                          ? 'bg-electric text-white shadow'
                          : 'text-white/70 hover:text-white'
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden md:inline">{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Fullscreen & Close */}
              <div className="flex items-center gap-2">
                <a
                  href={previewSite.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  <span>New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => setPreviewSite(null)}
                  className="cursor-pointer rounded-full bg-white/10 p-2 text-white transition hover:bg-rose-500"
                  aria-label="Close Live Preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Live Responsive Iframe Viewport */}
            <div className="flex flex-1 items-center justify-center overflow-auto p-3 sm:p-6">
              <div
                className={cn(
                  'relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl transition-all duration-300',
                  DEVICE_MODES.find((d) => d.id === deviceMode)?.widthClass
                )}
              >
                <iframe
                  src={previewSite.demoUrl}
                  title={`${previewSite.title} Live Interactive Preview`}
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default WebsiteShowcase;
