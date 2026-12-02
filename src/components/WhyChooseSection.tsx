import {motion} from 'motion/react';
import {
  Sparkles,
  Smartphone,
  Briefcase,
  Wrench,
  MessageSquare,
  HeartHandshake,
} from 'lucide-react';
import {WHY_CHOOSE_ITEMS} from '../data/portfolioData';

const PILLAR_ICONS = [
  Sparkles,
  Smartphone,
  Briefcase,
  Wrench,
  MessageSquare,
  HeartHandshake,
];

export function WhyChooseSection() {
  return (
    <section className="bg-[#EFF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] [text-wrap:balance]">
            Why Choose <span className="text-[#008B7B]">WEBIFY?</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            We combine clean aesthetics with practical engineering so your website works reliably
            for your customers and your team.
          </p>
        </motion.div>

        {/* Clean Soft-Elevated 2-Column / 3-Column Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.06, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -4}}
                className="neu-card rounded-2xl p-6 sm:p-7 transition-shadow duration-200"
              >
                <div className="neu-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[#008B7B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
