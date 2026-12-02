import {motion} from 'motion/react';
import {PROCESS_STEPS} from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#EFF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm font-semibold text-[#008B7B]">Development Process</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] [text-wrap:balance]">
            A Clear Five-Step Workflow From Idea to Launch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every project follows an organized, transparent structure so you always know what is
            being designed, built, and tested next.
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Animated Desktop horizontal connector line */}
          <motion.div
            aria-hidden="true"
            initial={{scaleX: 0}}
            whileInView={{scaleX: 1}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="hidden lg:block origin-left absolute top-9 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#008B7B]/40 via-[#008B7B] to-[#008B7B]/40"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -5}}
                className="neu-card relative flex flex-col rounded-2xl p-6 transition-shadow duration-200"
              >
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#008B7B] font-display text-sm font-bold text-white shadow-[0_6px_16px_rgba(0,139,123,0.28)] tabular-nums">
                  {item.step}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#101B2D]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
