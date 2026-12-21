import { cn } from '../utils/cn';

const SectionTag = ({ children, dark = false, className }) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] border',
        dark
          ? 'bg-white/10 text-amberbrand border-white/15 backdrop-blur-md'
          : 'bg-electric-soft text-electric border-electric/15',
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          dark ? 'bg-amberbrand' : 'bg-electric'
        )}
      />
      <span>{children}</span>
    </div>
  );
};

export default SectionTag;
