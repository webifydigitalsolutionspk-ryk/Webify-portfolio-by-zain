import type {ReactNode} from 'react';
import {motion} from 'motion/react';
import {SKILLS_LIST, type SkillItem} from '../data/portfolioData';

function SkillMark({id}: {id: SkillItem['id']}): ReactNode {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M8 8h8l-.5 4H9l.3 2.5L12 15.5l2.7-1 .3-2.5" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M7.5 8h9l-.5 3.5h-6l.3 2.5 2.7 1 2.7-1 .3-2.5" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 11v5a2 2 0 0 1-2 2H7" />
          <path d="M17 11.5c-.5-.6-1.3-.8-2-.5-.8.3-1 1.2-.3 1.8l1.6 1.2c.8.6.6 1.8-.3 2.2-.8.3-1.7.1-2.2-.6" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 16V8l7 9.5" />
          <path d="M15 8v5" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h4.5M9.75 10.5v6.5" />
          <path d="M17 11.2c-.5-.5-1.2-.7-1.9-.5-.7.2-1 1.1-.3 1.7l1.5 1.1c.8.6.6 1.8-.3 2.1-.7.3-1.6.1-2.1-.5" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 10c1-2.5 2.8-3.5 5-2.5 1.2.5 2 1.8 3.2 2.2 1.3.4 2.5-.2 3.8-1.7-1 2.5-2.8 3.5-5 2.5-1.2-.5-2-1.8-3.2-2.2-1.3-.4-2.5.2-3.8 1.7Z" />
          <path d="M5 16c1-2.5 2.8-3.5 5-2.5 1.2.5 2 1.8 3.2 2.2 1.3.4 2.5-.2 3.8-1.7-1 2.5-2.8 3.5-5 2.5-1.2-.5-2-1.8-3.2-2.2-1.3-.4-2.5.2-3.8 1.7Z" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M13 3L5 14h6.5L11 21l8-11h-6.5L13 3Z" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        </svg>
      );
    case 'git':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <circle cx="17" cy="12" r="2.2" />
          <path d="M7 8.2v7.6M9.2 7.2c2.5.8 5.2 2 5.8 3.5" />
        </svg>
      );
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[#EFF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#101B2D] p-7 sm:p-10 lg:p-12 text-white shadow-[0_24px_60px_-15px_rgba(16,27,45,0.28)]">
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-[#2DD4BF]">Skills &amp; Technologies</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Modern Stack for Reliable Web Products
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              We build with proven, maintainable frontend, styling, database, and version-control
              technologies engineered for long-term stability.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {SKILLS_LIST.map((skill, idx) => (
              <motion.div
                key={skill.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -4}}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-200 hover:border-[#008B7B]/70 hover:bg-white/[0.08]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#2DD4BF] transition-colors duration-200 group-hover:bg-[#008B7B] group-hover:text-white">
                  <SkillMark id={skill.id} />
                </div>

                <h3 className="mt-4 font-display text-base font-semibold tracking-wide text-white">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{skill.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
