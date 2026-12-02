import {motion} from 'motion/react';
import {CheckCircle2} from 'lucide-react';
import {ABOUT_HIGHLIGHTS} from '../data/portfolioData';
import {siteConfig} from '../config/siteConfig';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#EFF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="neu-card rounded-3xl p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Column: Brand Emblem & Intro */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <div className="neu-ring flex h-20 w-20 shrink-0 items-center justify-center rounded-full p-2">
                  <img
                    src={siteConfig.logoPath}
                    alt="WEBIFY Digital Solutions emblem"
                    className="h-full w-full rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#008B7B]">
                    About {siteConfig.businessName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Zain Malik · {siteConfig.location}
                  </p>
                </div>
              </div>

              <h2 className="mt-6 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] [text-wrap:balance]">
                More Than Just Website Development.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Led by Web Developer Zain Malik, WEBIFY Digital Solutions is a digital service brand
                focused on creating professional online experiences for restaurants, cafes, small
                businesses, startups, and entrepreneurs. We bridge clean visual craft with practical
                business outcomes.
              </p>
            </div>

            {/* Right Column: 5 Animated Structured Highlights */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-slate-300/60 border-t border-b border-slate-300/60">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{opacity: 0, x: 12}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.2}}
                    transition={{duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
                    className="flex items-start gap-3.5 py-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#008B7B]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#101B2D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
