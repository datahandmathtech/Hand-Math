import { useState, useMemo } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Copy,
  Check,
  RotateCcw,
  CheckSquare,
  Square,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import {
  BUILD_MODULES,
  BUILD_SECTORS,
  COMPANY_INFO,
} from '../data/handmathContent';
import { cn } from '../utils/cn';

const INITIAL_SELECTED = BUILD_MODULES.filter((m) => m.defaultChecked).map(
  (m) => m.value
);

const BuildSoftware = () => {
  const [sector, setSector] = useState('Other');
  const [selectedModules, setSelectedModules] = useState(INITIAL_SELECTED);
  const [question, setQuestion] = useState('');
  const [budget, setBudget] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleModule = (val) => {
    setSelectedModules((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const resetChoices = () => {
    setSector('Other');
    setSelectedModules(INITIAL_SELECTED);
    setQuestion('');
    setBudget('');
  };

  const sectorObj =
    BUILD_SECTORS.find((s) => s.name === sector) || BUILD_SECTORS[5];

  const { briefText, mailtoHref, headline } = useMemo(() => {
    const trimmedQuestion = question.trim();
    const effectiveQuestion = trimmedQuestion || sectorObj.suggestedQuestion;
    const budgetNum = budget === '' ? NaN : Number(budget);
    const hasBudget = Number.isFinite(budgetNum) && budgetNum >= 0;

    const text = [
      `${sector} software enquiry`,
      '',
      'Team workflow',
      selectedModules.length ? selectedModules.join(' → ') : 'To discuss',
      '',
      trimmedQuestion ? 'Owner question' : 'Suggested owner question',
      effectiveQuestion,
      '',
      'Planning budget',
      hasBudget ? `₹${budgetNum.toLocaleString('en-IN')}` : 'To discuss',
    ].join('\n');

    return {
      headline: `${sector} · ${selectedModules.length} areas`,
      briefText: text,
      mailtoHref: `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        'Project brief'
      )}&body=${encodeURIComponent(text)}`,
    };
  }, [sector, selectedModules, question, budget, sectorObj]);

  const downloadBrief = () => {
    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Handmath-Brief.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Build my software"
        description="Build my software — Handmath builds custom software and reporting systems for businesses across India."
        url="/build"
      />

      {/* Entry Header */}
      <section className="relative pt-36 sm:pt-40 pb-12 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <div className="container relative z-10 max-w-4xl space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <SectionTag>Build my software</SectionTag>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
              <AnimatedText text="Start with" accentText="your business." />
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
              Select the jobs your team handles. We’ll turn your choices into a project brief you can download or discuss with Rahul. No sign-up needed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Configurator & Live Brief */}
      <section className="pb-24 pt-4 bg-offwhite">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Configurator Form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              onSubmit={(e) => e.preventDefault()}
              className="lg:col-span-7 rounded-[32px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(11,21,40,0.08)] space-y-7"
            >
              {/* Business Type with sliding layoutId highlight */}
              <div>
                <label
                  htmlFor="sector"
                  className="block text-sm font-heading font-bold text-navy mb-3"
                >
                  Business type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {BUILD_SECTORS.map((item) => {
                    const active = sector === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSector(item.name)}
                        className={cn(
                          'relative px-4 py-2.5 rounded-2xl text-sm font-semibold border text-left transition-colors overflow-hidden z-10',
                          active
                            ? 'text-white border-navy'
                            : 'bg-slate-50 text-navy border-slate-200 hover:border-electric/40 hover:bg-electric-soft/40'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="build-sector-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-navy -z-10"
                          />
                        )}
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modules Fieldset */}
              <fieldset className="space-y-3">
                <legend className="text-sm font-heading font-bold text-navy mb-1">
                  What should your team manage?
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BUILD_MODULES.map((mod) => {
                    const checked = selectedModules.includes(mod.value);
                    return (
                      <motion.label
                        key={mod.value}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          'flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all select-none',
                          checked
                            ? 'bg-electric-soft border-electric/35 text-navy shadow-xs'
                            : 'bg-slate-50/70 border-slate-200/80 text-slate-700 hover:border-slate-300'
                        )}
                      >
                        <input
                          type="checkbox"
                          value={mod.value}
                          checked={checked}
                          onChange={() => toggleModule(mod.value)}
                          className="sr-only"
                        />
                        <motion.span
                          animate={{ scale: checked ? [0.85, 1.15, 1] : 1 }}
                          transition={{ duration: 0.2 }}
                          className="shrink-0"
                        >
                          {checked ? (
                            <CheckSquare size={19} className="text-electric" />
                          ) : (
                            <Square size={19} className="text-slate-400" />
                          )}
                        </motion.span>
                        <span className="text-sm font-semibold">{mod.value}</span>
                      </motion.label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Owner Question */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="question"
                    className="text-sm font-heading font-bold text-navy"
                  >
                    Which number do you need most?
                  </label>
                  <button
                    type="button"
                    onClick={() => setQuestion(sectorObj.suggestedQuestion)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-electric hover:underline"
                  >
                    <Sparkles size={12} />
                    Use {sector.toLowerCase()} example
                  </button>
                </div>
                <textarea
                  id="question"
                  rows={3}
                  maxLength={280}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="For example, what did each vehicle earn after expenses?"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none p-4 text-sm sm:text-base text-navy placeholder:text-slate-400 transition-colors"
                />
              </div>

              {/* Planning Budget */}
              <div>
                <label
                  htmlFor="budget"
                  className="block text-sm font-heading font-bold text-navy mb-2"
                >
                  Planning budget in ₹ (optional)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-slate-400">
                    ₹
                  </span>
                  <input
                    id="budget"
                    type="number"
                    min="0"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Your budget"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none pl-9 pr-4 py-3 text-sm sm:text-base font-mono text-navy placeholder:text-slate-400 transition-colors"
                  />
                </div>
              </div>

              <div className="pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={resetChoices}
                  className="inline-flex items-center gap-2 text-sm font-bold text-electric hover:text-electric-deep transition-colors"
                >
                  <RotateCcw size={15} />
                  Reset choices
                </motion.button>
              </div>
            </motion.form>

            {/* Right Live Project Brief */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="lg:col-span-5 lg:sticky lg:top-32 rounded-[32px] bg-navy text-white p-6 sm:p-8 shadow-2xl border border-white/10 space-y-5 relative overflow-hidden"
            >
              <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45" />
              <div className="relative z-10 space-y-5">
                <SectionTag dark>Your live project brief</SectionTag>

                <motion.h2
                  key={headline}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="headline"
                  className="text-2xl sm:text-3xl font-heading font-bold tracking-tight"
                >
                  {headline}
                </motion.h2>

                <pre
                  id="brief"
                  aria-live="polite"
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 text-sm font-body text-slate-200 whitespace-pre-wrap break-words leading-relaxed"
                >
                  {briefText}
                </pre>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    id="discuss"
                    href={mailtoHref}
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-amberbrand text-navy font-bold text-sm hover:bg-white transition-all hover:-translate-y-0.5 shadow-lg"
                  >
                    <span>Email this brief</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    id="save"
                    onClick={downloadBrief}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 transition-colors"
                  >
                    <Download size={16} />
                    Download brief
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={copyBrief}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-200 font-semibold text-sm border border-white/10 transition-colors"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied' : 'Copy'}
                  </motion.button>
                </div>

                <small className="block text-xs text-slate-300 leading-relaxed">
                  Budget is your planning figure. We’ll estimate the cost after reviewing the scope. Email opens your draft for review.
                </small>

                <RouterLink
                  to="/startups"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-amberbrand hover:text-white transition-colors pt-2 border-t border-white/10 w-full"
                >
                  Newly registered? Explore free support →
                </RouterLink>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default BuildSoftware;
