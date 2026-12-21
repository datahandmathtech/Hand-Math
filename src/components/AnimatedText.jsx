import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const AnimatedText = ({
  text,
  accentText = '',
  className,
  accentClassName = 'text-electric',
  accentNoWrap = false,
  delay = 0.05,
}) => {
  const words = text.split(' ').filter(Boolean);
  const accentWords = accentText ? accentText.split(' ').filter(Boolean) : [];

  return (
    <span className={cn('inline', className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
        >
          <motion.span
            initial={{ y: '115%', opacity: 0, rotate: 2 }}
            animate={{ y: '0%', opacity: 1, rotate: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
      {accentWords.length > 0 && (
        <span className={accentNoWrap ? 'inline-block whitespace-nowrap' : 'inline'}>
          {accentWords.map((word, idx) => (
            <span
              key={`accent-${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
            >
              <motion.span
                initial={{ y: '115%', opacity: 0, rotate: 2 }}
                animate={{ y: '0%', opacity: 1, rotate: 0 }}
                transition={{
                  duration: 0.55,
                  delay: delay + (words.length + idx) * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn('inline-block', accentClassName)}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      )}
    </span>
  );
};

export default AnimatedText;
