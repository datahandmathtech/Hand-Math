import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
  X,
  CheckCircle2,
  Box,
} from 'lucide-react';
import { WEBSITE_SHOWCASE_SLOTS } from '../data/websiteShowcase';
import { cn } from '../utils/cn';

const DEVICE_MODES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, widthClass: 'w-full h-full' },
  { id: 'tablet', label: 'Tablet (768px)', icon: Tablet, widthClass: 'w-[768px] max-w-full h-full' },
  { id: 'mobile', label: 'Mobile (390px)', icon: Smartphone, widthClass: 'w-[390px] max-w-full h-full' },
];

const WebsiteShowcase = () => {
  const [previewSite, setPreviewSite] = useState(null);
  const [deviceMode, setDeviceMode] = useState('desktop');

  const liveSites = WEBSITE_SHOWCASE_SLOTS.filter((s) => s.status === 'live');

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
    <div className="min-h-screen bg-offwhite pb-24">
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
            <span className="text-electric">{liveSites.length} Live Interactive Websites</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mx-auto max-w-4xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-6xl md:text-7xl"
          >
            Live 3D &amp; Bespoke{' '}
            <span className="bg-gradient-to-r from-electric to-purple-600 bg-clip-text text-transparent">
              Websites
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-base font-normal text-navy/65 sm:text-lg"
          >
            Interactive WebGL e-commerce websites designed and engineered by Hand Math IT Solutions —
            click any showcase below to explore live 3D customization across desktop, tablet, and mobile.
          </motion.p>
        </div>
      </section>

      {/* Stacked Featured Live Websites (#01 Royal Udaipur Pickles, #02 KORA ATELIER) */}
      <section className="container mx-auto space-y-10 px-6">
        {liveSites.map((site, idx) => (
          <motion.div
            key={site.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.08 }}
            className="glass-card overflow-hidden border border-electric/15 bg-white/95 p-6 shadow-[0_24px_70px_-15px_rgba(37,99,235,0.12)] sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Visual Browser Frame Preview */}
              <div className="lg:col-span-6">
                <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl">
                  <div className="flex items-center justify-between border-b border-white/10 bg-slate-900 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-medium text-white/75">
                      Website #{site.slotNumber} &middot; {site.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Live
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={site.previewImage}
                      alt={`${site.title} live website preview`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy shadow">
                        {site.previewBadge}
                      </span>
                      <button
                        onClick={() => openPreviewModal(site)}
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
                    Featured Live Website #{site.slotNumber}
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-electric">
                    {site.category}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  {site.title}
                </h2>
                <p className="mt-1 text-sm font-semibold text-electric">{site.client}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy/70 sm:text-base">
                  {site.description}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {site.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl bg-offwhite px-3 py-2 text-xs font-semibold text-navy"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {site.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-navy/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => openPreviewModal(site)}
                    className="btn-primary inline-flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <Monitor className="h-4 w-4" />
                    <span>Launch Live 3D Preview</span>
                  </button>

                  <a
                    href={site.demoUrl}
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
        ))}

        {/* Clean Inquiry Callout */}
        <div className="rounded-3xl border border-electric/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-bold tracking-widest text-electric uppercase">
                Custom 3D &amp; E-Commerce Studio
              </span>
              <h3 className="mt-1 font-heading text-xl font-bold text-navy sm:text-2xl">
                Want a Custom Interactive 3D Website Like These?
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-navy/65">
                From WebGL product studios to custom Shopify, Next.js, and React storefronts, we
                engineer high-converting digital flagships tailored for your brand.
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
