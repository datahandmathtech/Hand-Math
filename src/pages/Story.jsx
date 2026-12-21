import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Quote, HelpCircle, Users, FileCheck2 } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTag from '../components/SectionTag';
import AnimatedText from '../components/AnimatedText';
import FilmShowcaseCard from '../components/FilmShowcaseCard';
import SpotlightCard from '../components/SpotlightCard';
import ConversationCTA from '../components/ConversationCTA';
import { FILMS } from '../data/handmathContent';

const STORY_PRINCIPLES = [
  {
    num: '01',
    icon: HelpCircle,
    title: 'The owner’s question',
    description:
      'I ask which decisions take too many calls, which numbers arrive late and where a mistake costs you money.',
  },
  {
    num: '02',
    icon: Users,
    title: 'The team’s routine',
    description:
      'I want to see how an employee handles a normal day and what changes when a customer cancels or a payment is short.',
  },
  {
    num: '03',
    icon: FileCheck2,
    title: 'The closing report',
    description:
      'I work backwards from the final figure so every total can be traced to the entries that produced it.',
    cta: 'Explore owner reports',
    to: '/reports',
  },
];

const Story = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Our story"
        description="Our story — Handmath builds custom software and reporting systems for businesses across India."
        url="/story"
      />

      {/* Intro Split */}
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
              <SectionTag>Our story</SectionTag>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.06]">
                <AnimatedText
                  text="Every owner has"
                  accentText="a way of working."
                />
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Handmath began with a question. How do you take the decisions an owner makes by instinct and turn them into a system the whole team can use?
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We start with a real transaction. We follow it from the first conversation to the final payment, then design the screens, rules and reports around what we learn.
              </p>
              <div className="pt-1">
                <RouterLink to="/founder" className="btn-primary group">
                  <span>Meet Rahul Gupta</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-[32px] bg-gradient-to-br from-blue-50 via-white to-indigo-50/80 border border-slate-200/80 p-8 sm:p-10 shadow-[0_24px_60px_-20px_rgba(11,21,40,0.12)]">
                <motion.div
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                >
                  <Quote size={34} className="text-electric/30 mb-4" />
                </motion.div>
                <blockquote className="text-xl sm:text-2xl font-heading font-bold text-navy leading-snug">
                  “Show me how you run your business. Tell me what you want to know at the end of the day. That’s where we’ll start.”
                </blockquote>
                <div className="mt-8 pt-6 border-t border-slate-200/70">
                  <motion.div
                    initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
                    animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                    transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="font-signature text-4xl text-electric leading-none inline-block"
                  >
                    Rahul Gupta
                  </motion.div>
                  <p className="text-sm text-slate-500 mt-1.5 font-medium">
                    Founder &amp; Business Systems Architect
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I bring to every project */}
      <section className="py-20 bg-white border-y border-slate-200/70">
        <div className="container">
          <div className="max-w-2xl mb-10 space-y-3">
            <SectionTag>Approach</SectionTag>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight">
              What I bring to every project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORY_PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              const inner = (
                <SpotlightCard
                  delay={idx * 0.08}
                  className="h-full bg-offwhite border border-slate-200/80 hover:bg-white hover:border-electric/40"
                >
                  <div className="h-full flex flex-col justify-between p-7 group">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-electric flex items-center justify-center group-hover:bg-electric group-hover:text-white transition-colors">
                          <Icon size={20} />
                        </div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-electric bg-electric-soft px-3 py-1 rounded-full">
                          {item.num}
                        </span>
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-navy group-hover:text-electric transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {item.cta && (
                      <div className="pt-6 mt-6 border-t border-slate-200/70 flex items-center justify-between text-sm font-bold text-electric">
                        <span>{item.cta}</span>
                        <ArrowUpRight
                          size={17}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              );

              return item.to ? (
                <RouterLink key={item.num} to={item.to} className="block h-full">
                  {inner}
                </RouterLink>
              ) : (
                <article key={item.num} className="h-full">
                  {inner}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ConversationCTA />

      {/* Founder's Desk Video Band */}
      <section className="py-20 bg-electric-soft/55 border-t border-slate-200/70">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTag>Founder’s Desk · Rahul Gupta</SectionTag>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-navy tracking-tight leading-[1.08]">
                I’m proud to start at one.
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Unnati Arts is the first name on our Road to 100. I want to share why we’re counting from day one, and what I want every business owner to experience when they work with us.
              </p>
              <div className="pt-1">
                <RouterLink to="/founder" className="btn-primary group">
                  <span>Visit the Founder’s Desk</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </RouterLink>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <FilmShowcaseCard {...FILMS.question} />
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default Story;
