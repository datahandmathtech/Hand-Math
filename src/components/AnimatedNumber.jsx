import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

const AnimatedNumber = ({
  value,
  padZero = 0,
  prefix = '',
  suffix = '',
  formatIndian = false,
  duration = 0.85,
  className,
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prevValue = useRef(0);

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const start = prevValue.current;
    const end = Number(value) || 0;

    const controls = animate(start, end, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        let formatted;
        if (formatIndian) {
          const absStr = Math.abs(rounded).toLocaleString('en-IN');
          formatted = rounded < 0 ? `-${prefix}${absStr}` : `${prefix}${absStr}`;
        } else {
          const raw =
            padZero > 0
              ? String(rounded).padStart(padZero, '0')
              : String(rounded);
          formatted = `${prefix}${raw}`;
        }
        node.textContent = `${formatted}${suffix}`;
      },
      onComplete: () => {
        prevValue.current = end;
      },
    });

    return () => controls.stop();
  }, [value, inView, padZero, prefix, suffix, formatIndian, duration]);

  const initialDisplay = formatIndian
    ? `${value < 0 ? '-' : ''}${prefix}${Math.abs(value).toLocaleString('en-IN')}${suffix}`
    : `${prefix}${padZero > 0 ? String(value).padStart(padZero, '0') : value}${suffix}`;

  return (
    <span ref={ref} className={className}>
      {initialDisplay}
    </span>
  );
};

export default AnimatedNumber;
