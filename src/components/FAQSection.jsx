import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../utils/cn';
import SEO from './SEO';

const FAQSection = ({
  faqs,
  title = 'Practical questions',
  subtitle,
  defaultOpenIndex = null,
}) => {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-20">
      <SEO schema={faqSchema} />

      <div className="container max-w-4xl">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-slate-600 mt-2">{subtitle}</p>}
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  'rounded-2xl border overflow-hidden transition-all duration-200',
                  isOpen
                    ? 'bg-white border-electric/30 shadow-[0_14px_35px_-16px_rgba(30,79,240,0.2)]'
                    : 'bg-white/90 border-slate-200/80 hover:border-slate-300'
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                >
                  <span
                    className={cn(
                      'font-heading font-bold text-base sm:text-lg transition-colors',
                      isOpen ? 'text-electric' : 'text-navy'
                    )}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200',
                      isOpen
                        ? 'bg-electric text-white rotate-180'
                        : 'bg-slate-100 text-slate-600'
                    )}
                  >
                    <ChevronDown size={17} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
