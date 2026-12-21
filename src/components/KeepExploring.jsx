import { Link as RouterLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionTag from './SectionTag';

const LINKS = [
  { label: 'See our work', to: '/work', desc: 'Explore sample concepts & Unnati Arts' },
  { label: 'Create your brief', to: '/build', desc: 'Interactive project brief builder' },
  { label: 'Free startup support', to: '/startups', desc: 'Guidance & services for new founders' },
];

const KeepExploring = () => {
  return (
    <section className="pb-12 pt-4">
      <div className="container">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <SectionTag className="mb-5">Keep exploring</SectionTag>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {LINKS.map((item) => (
              <RouterLink
                key={item.to}
                to={item.to}
                className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/80 hover:bg-electric-soft border border-slate-200/60 hover:border-electric/30 transition-all"
              >
                <div>
                  <span className="font-heading font-bold text-navy group-hover:text-electric transition-colors block">
                    {item.label}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5 block">
                    {item.desc}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-navy group-hover:bg-electric group-hover:text-white group-hover:border-electric transition-colors shrink-0">
                  <ArrowUpRight size={16} />
                </div>
              </RouterLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeepExploring;
