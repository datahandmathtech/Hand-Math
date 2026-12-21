import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Calculator, Car, Factory, PackageCheck } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import AnimatedNumber from '../components/AnimatedNumber';
import ConversationCTA from '../components/ConversationCTA';
import KeepExploring from '../components/KeepExploring';
import { REPORT_EXAMPLES } from '../data/handmathContent';
import { cn } from '../utils/cn';

const formatINR = (amount, maxFractionDigits = 2) => {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString('en-IN', {
    maximumFractionDigits: maxFractionDigits,
  });
  return amount < 0 ? `-₹${formatted}` : `₹${formatted}`;
};

const formatReportCurrency = (val, isCount) => {
  if (isCount) return String(val);
  return Number(val).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
};

const TAB_ICONS = {
  taxi: Car,
  factory: Factory,
  trading: PackageCheck,
};

const Reports = () => {
  const [revenue, setRevenue] = useState('6500');
  const [costs, setCosts] = useState('3000');
  const [collected, setCollected] = useState('5000');
  const [activeTabIdx, setActiveTabIdx] = useState(1);

  const parseNonNegative = (str) => {
    if (str === '' || str === null || str === undefined) return null;
    const num = Number(str);
    if (!Number.isFinite(num) || num < 0) return null;
    return num;
  };

  const r = parseNonNegative(revenue);
  const c = parseNonNegative(costs);
  const p = parseNonNegative(collected);
  const isValid = r !== null && c !== null && p !== null;

  const contribution = isValid ? r - c : null;
  const balanceDiff = isValid ? r - p : null;
  const collectionPercent =
    isValid && r > 0 ? Math.min(100, Math.round((p / r) * 100)) : 0;

  const resetCalculator = () => {
    setRevenue('6500');
    setCosts('3000');
    setCollected('5000');
  };

  const activeExample = REPORT_EXAMPLES[activeTabIdx];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Owner reports"
        description="Owner reports — Handmath builds custom software and reporting systems for businesses across India."
        url="/reports"
      />

      {/* Interactive Calculator Hero */}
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
              <SectionTag>Owner reports</SectionTag>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
                <AnimatedText
                  text="Earned and collected"
                  accentText="are different."
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Enter revenue, direct costs and receipts for the same sale or job. Contribution shows what remains towards fixed costs and profit. The balance shows what the customer still owes. Your entries stay in this browser.
              </p>
            </motion.div>

            {/* Interactive Calculator Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div
                id="calc"
                className="rounded-[32px] bg-gradient-to-br from-blue-50 via-white to-indigo-50/80 border border-slate-200/90 p-5 sm:p-7 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.12)]"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-electric">
                    <Calculator size={15} />
                    Try your figures · ₹
                  </span>
                  <motion.button
                    type="button"
                    id="reset"
                    whileTap={{ scale: 0.95 }}
                    onClick={resetCalculator}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-electric hover:text-electric-deep px-3 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs transition-colors"
                  >
                    <RotateCcw size={13} />
                    Reset example
                  </motion.button>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4">
                  {/* Inputs */}
                  <div className="space-y-3">
                    <label className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
                      <span className="text-sm sm:text-base font-semibold text-navy">
                        Sales revenue
                      </span>
                      <div className="relative w-40 sm:w-48">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
                          ₹
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={revenue}
                          onChange={(e) => setRevenue(e.target.value)}
                          className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none text-right font-mono font-bold text-navy tabular-nums transition-colors"
                        />
                      </div>
                    </label>

                    <label className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
                      <span className="text-sm sm:text-base font-semibold text-navy">
                        Direct costs
                      </span>
                      <div className="relative w-40 sm:w-48">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
                          ₹
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={costs}
                          onChange={(e) => setCosts(e.target.value)}
                          className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none text-right font-mono font-bold text-navy tabular-nums transition-colors"
                        />
                      </div>
                    </label>

                    <label className="flex items-center justify-between gap-4 py-2 border-b border-slate-100">
                      <span className="text-sm sm:text-base font-semibold text-navy">
                        Collected
                      </span>
                      <div className="relative w-40 sm:w-48">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
                          ₹
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={collected}
                          onChange={(e) => setCollected(e.target.value)}
                          className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none text-right font-mono font-bold text-navy tabular-nums transition-colors"
                        />
                      </div>
                    </label>
                  </div>

                  {/* Outputs */}
                  <div className="rounded-2xl bg-navy text-white p-5 space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <small className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
                          Contribution before fixed costs
                        </small>
                        <output
                          aria-live="polite"
                          className="block text-3xl sm:text-4xl font-heading font-bold text-amberbrand tabular-nums mt-1"
                        >
                          {isValid ? (
                            Number.isInteger(contribution) ? (
                              <AnimatedNumber
                                value={contribution}
                                prefix="₹"
                                formatIndian
                                duration={0.45}
                              />
                            ) : (
                              formatINR(contribution)
                            )
                          ) : (
                            'Enter positive values or zero'
                          )}
                        </output>
                      </div>

                      {isValid && (
                        <div className="text-right">
                          <span className="block text-[11px] text-slate-400 uppercase tracking-wider">
                            Collection status
                          </span>
                          <motion.p
                            key={balanceDiff}
                            initial={{ opacity: 0.6 }}
                            animate={{ opacity: 1 }}
                            id="balance"
                            className={cn(
                              'font-mono text-sm sm:text-base font-bold mt-1 tabular-nums',
                              p > r
                                ? 'text-emerald-400'
                                : balanceDiff === 0
                                  ? 'text-emerald-400'
                                  : 'text-white'
                            )}
                          >
                            {p > r
                              ? `Overpayment ${formatINR(p - r)}`
                              : `Balance due ${formatINR(balanceDiff)}`}
                          </motion.p>
                        </div>
                      )}
                    </div>

                    {isValid && r > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                          <span>Collected vs sales revenue</span>
                          <span>{collectionPercent}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                          <motion.div
                            animate={{ width: `${collectionPercent}%` }}
                            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                            className="h-full rounded-full bg-gradient-to-r from-electric to-amberbrand"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Daily Owner Report Switcher */}
      <section id="work" className="py-20 bg-white border-y border-slate-200/70">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionTag>What we build</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                What’s the number you need{' '}
                <span className="text-electric">every day?</span>
              </h2>

              <AnimatePresence mode="wait">
                <motion.p
                  key={activeExample.id}
                  id="context"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed min-h-[5.5rem]"
                >
                  {activeExample.copy}
                </motion.p>
              </AnimatePresence>

              {/* Sliding Industry Switcher Tabs */}
              <div
                className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-offwhite border border-slate-200/90"
                role="group"
                aria-label="Example business"
              >
                {REPORT_EXAMPLES.map((item, idx) => {
                  const active = idx === activeTabIdx;
                  const Icon = TAB_ICONS[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveTabIdx(idx)}
                      className={cn(
                        'relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors z-10',
                        active ? 'text-white' : 'text-navy hover:text-electric'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="reports-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-navy shadow-md -z-10"
                        />
                      )}
                      {Icon && <Icon size={15} />}
                      <span>{item.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Report Card */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExample.id}
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.985 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  aria-live="polite"
                  className="rounded-[32px] bg-offwhite border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.1)]"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <small className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider">
                      Owner’s report · Sample figures
                    </small>
                    <span className="px-3 py-1 rounded-full bg-electric-soft text-electric text-xs font-bold">
                      {activeExample.tabLabel}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-navy mb-5">
                    {activeExample.title}
                  </h3>

                  <div className="rounded-2xl bg-white border border-slate-200/70 divide-y divide-slate-100 overflow-hidden shadow-xs">
                    {activeExample.rows.map((row, idx) => (
                      <motion.div
                        key={row.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={cn(
                          'px-5 py-3.5 flex items-center justify-between gap-4',
                          row.highlight && 'bg-electric-soft/65'
                        )}
                      >
                        <span
                          className={cn(
                            'text-sm sm:text-base',
                            row.highlight
                              ? 'font-bold text-navy'
                              : 'font-medium text-slate-600'
                          )}
                        >
                          {row.label}
                        </span>
                        <span
                          className={cn(
                            'font-mono font-bold tabular-nums',
                            row.highlight
                              ? 'text-lg sm:text-xl text-electric'
                              : 'text-base text-navy'
                          )}
                        >
                          {formatReportCurrency(row.value, row.isCount)}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <ConversationCTA />

      <KeepExploring />
    </motion.main>
  );
};

export default Reports;
