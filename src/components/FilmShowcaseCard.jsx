import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, ChevronDown, FileText } from 'lucide-react';
import { cn } from '../utils/cn';

const FilmShowcaseCard = ({ src, poster, title, meta, transcript }) => {
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[28px] bg-white border border-slate-200/80 p-4 sm:p-5 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.12)] hover:shadow-[0_28px_70px_-20px_rgba(30,79,240,0.18)] transition-shadow duration-300"
    >
      <div className="relative rounded-2xl overflow-hidden bg-navy aspect-video border border-slate-900/10 shadow-inner group">
        <video
          aria-label={title}
          controls
          playsInline
          preload="metadata"
          poster={poster}
          src={src}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="pt-4 px-1">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-electric bg-electric-soft px-3 py-1 rounded-full">
            <Film size={13} />
            <span>{meta}</span>
          </div>
        </div>

        <h3 className="text-xl font-heading font-bold text-navy mt-2">{title}</h3>

        <div className="mt-3 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            aria-expanded={showTranscript}
            className="w-full flex items-center justify-between text-sm font-semibold text-navy hover:text-electric transition-colors py-1"
          >
            <span className="inline-flex items-center gap-2">
              <FileText size={15} className="text-electric" />
              Read the film
            </span>
            <ChevronDown
              size={16}
              className={cn(
                'transition-transform duration-200 text-slate-500',
                showTranscript && 'rotate-180 text-electric'
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {showTranscript && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="pt-2.5 pb-1 text-sm text-slate-600 leading-relaxed">
                  {transcript}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default FilmShowcaseCard;
