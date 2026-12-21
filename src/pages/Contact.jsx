import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import FAQSection from '../components/FAQSection';
import { COMPANY_INFO, CONTACT_SERVICES } from '../data/handmathContent';
import { cn } from '../utils/cn';

const CONTACT_FAQS = [
  {
    question: 'What happens after I open the draft?',
    answer:
      'Your email app opens with the details you entered. Review and send it there. If no app opens, use the email address above.',
  },
  {
    question: 'What happens after my enquiry?',
    answer:
      'We discuss your current process, scope the first useful version and agree on deliverables, timing and pricing before development.',
  },
];

const Contact = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isStartupMode = searchParams.get('startup') === '1';
  const serviceParam = searchParams.get('service');

  const defaultService = isStartupMode
    ? 'Free startup support'
    : CONTACT_SERVICES.includes(serviceParam)
      ? serviceParam
      : 'Custom software';

  const queryKey = `${isStartupMode}-${serviceParam || ''}`;
  const [serviceOverride, setServiceOverride] = useState({
    key: queryKey,
    value: null,
  });
  const service =
    serviceOverride.key === queryKey && serviceOverride.value
      ? serviceOverride.value
      : defaultService;

  const setService = (val) => {
    setServiceOverride({ key: queryKey, value: val });
  };

  const [person, setPerson] = useState('');
  const [company, setCompany] = useState('');
  const [need, setNeed] = useState('');
  const [preparedDraft, setPreparedDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const toggleStartupMode = (enableStartup) => {
    if (enableStartup) {
      setSearchParams({ startup: '1' });
    } else {
      setSearchParams({});
    }
    setServiceOverride({ key: '', value: null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `${service} enquiry — ${company}`;
    const body = `Hello Rahul,\n\n${company}\n${need}\n\n${person}`;
    const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPreparedDraft({ subject, body, mailtoUrl });
    window.location.href = mailtoUrl;
  };

  const copyDraft = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${COMPANY_INFO.email}\nSubject: ${preparedDraft.subject}\n\n${preparedDraft.body}`
      );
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
        title="Contact"
        description="Contact — Handmath builds custom software and reporting systems for businesses across India."
        url="/contact"
      />

      <section className="relative pt-36 sm:pt-40 pb-16 bg-offwhite overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-6"
            >
              <SectionTag>Contact Handmath</SectionTag>

              <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-navy tracking-tight leading-[1.08]">
                {isStartupMode ? (
                  <AnimatedText text="Request free startup support" />
                ) : (
                  <AnimatedText
                    text="What would you like to"
                    accentText="simplify?"
                  />
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {isStartupMode
                  ? 'Tell us when you registered and what you are building. Please leave out sensitive information.'
                  : 'Tell us about one task that takes too much time or one number that’s hard to find. We work with business owners across India.'}
              </p>

              {/* Direct Call & WhatsApp Card */}
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-3 hover:border-electric/35 transition-colors">
                <p className="text-sm font-medium text-slate-600">
                  Call or message directly
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-base font-bold text-navy hover:text-electric transition-colors"
                  >
                    <Phone size={17} className="text-electric shrink-0" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>

                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <MessageCircle size={13} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-2 hover:border-electric/35 transition-colors">
                <p className="text-sm font-medium text-slate-600">
                  Prefer email? Write directly to
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 text-base font-bold text-electric hover:underline break-all"
                >
                  <Mail size={17} className="shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="rounded-[32px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.1)] space-y-5"
              >
                {/* Sliding Mode Toggle */}
                <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-offwhite border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => toggleStartupMode(false)}
                    className={cn(
                      'relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors z-10',
                      !isStartupMode ? 'text-white' : 'text-slate-600 hover:text-navy'
                    )}
                  >
                    {!isStartupMode && (
                      <motion.span
                        layoutId="contact-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-navy -z-10"
                      />
                    )}
                    Business enquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleStartupMode(true)}
                    className={cn(
                      'relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors z-10',
                      isStartupMode
                        ? 'text-white'
                        : 'text-slate-600 hover:text-electric'
                    )}
                  >
                    {isStartupMode && (
                      <motion.span
                        layoutId="contact-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-electric -z-10"
                      />
                    )}
                    <Sparkles size={14} />
                    Free startup support
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-heading font-bold text-navy mb-2"
                  >
                    Interested in
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none px-4 py-3 text-sm sm:text-base text-navy transition-colors"
                  >
                    {CONTACT_SERVICES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-person"
                      className="block text-sm font-heading font-bold text-navy mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-person"
                      name="person"
                      required
                      maxLength={80}
                      autoComplete="name"
                      value={person}
                      onChange={(e) => setPerson(e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none px-4 py-3 text-sm sm:text-base text-navy transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-heading font-bold text-navy mb-2"
                    >
                      Business and city
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      required
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none px-4 py-3 text-sm sm:text-base text-navy transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-need"
                    className="block text-sm font-heading font-bold text-navy mb-2"
                  >
                    What would you like to track or simplify?
                  </label>
                  <textarea
                    id="contact-need"
                    name="need"
                    rows={4}
                    required
                    maxLength={550}
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    placeholder={
                      isStartupMode
                        ? 'Registration month, what you do and what you need help with'
                        : ''
                    }
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-electric focus:outline-none p-4 text-sm sm:text-base text-navy placeholder:text-slate-400 transition-colors"
                  />
                </div>

                <div className="pt-1 space-y-3">
                  <button type="submit" className="btn-primary group w-full sm:w-auto">
                    <span>Open email draft</span>
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>

                  <small className="block text-xs sm:text-sm text-slate-500 leading-relaxed">
                    You’ll review and send the message in your email app. You can also write directly to{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-electric font-medium hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    or call{' '}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-navy font-semibold hover:text-electric"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    .
                  </small>
                </div>

                {preparedDraft && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-2xl bg-electric-soft border border-electric/20 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-electric">
                        Email draft ready
                      </span>
                      <button
                        type="button"
                        onClick={copyDraft}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-navy bg-white px-3 py-1.5 rounded-full border border-slate-200 hover:border-electric/40"
                      >
                        {copied ? <Check size={13} /> : <Copy size={13} />}
                        {copied ? 'Copied' : 'Copy message'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-600">
                      If your email client did not open automatically, copy the prepared message above or write to{' '}
                      <a
                        href={preparedDraft.mailtoUrl}
                        className="text-electric font-semibold underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      .
                    </p>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <FAQSection faqs={CONTACT_FAQS} title="Practical questions" />
    </motion.main>
  );
};

export default Contact;
