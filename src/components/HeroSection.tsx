import {useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  MessageCircle,
  Smartphone,
  Sparkles,
  User,
} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {SKILLS_LIST} from '../data/portfolioData';

interface HeroSectionProps {
  onDiscussProject: () => void;
  onExploreServices: () => void;
}

const ORBIT_ICONS = [
  {icon: Globe, label: 'Web', pos: 'top-4 left-6 sm:top-6 sm:left-8', delay: 0},
  {icon: Code2, label: 'React & TS', pos: 'top-2 right-10 sm:top-4 sm:right-12', delay: 0.4},
  {icon: Smartphone, label: 'Responsive', pos: 'top-1/3 -left-2 sm:left-0', delay: 0.8},
  {icon: Database, label: 'Database', pos: 'top-1/3 -right-2 sm:right-1', delay: 1.1},
  {icon: LayoutGrid, label: 'UI Design', pos: 'bottom-10 left-4 sm:bottom-12 sm:left-6', delay: 0.6},
  {icon: Layers, label: 'Architecture', pos: 'bottom-8 right-6 sm:bottom-10 sm:right-8', delay: 1.4},
  {icon: MessageCircle, label: 'WhatsApp', pos: 'top-1/2 left-6 sm:left-10 -translate-y-12', delay: 0.3},
  {icon: Sparkles, label: 'Modern UX', pos: 'bottom-1/3 right-4 sm:right-6', delay: 0.9},
];

export function HeroSection({onDiscussProject, onExploreServices}: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#EFF2F6] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Clean Typography & Tactile Pill CTAs */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#008B7B]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Available for Work</span>
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="font-semibold text-[#101B2D]">Build With Zain</span>
            </div>

            <p className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#101B2D]">
              Hi, I&apos;m <span className="text-[#008B7B]">Zain Malik</span>.
            </p>

            <h1 className="mt-2 font-display text-[clamp(2.25rem,4.3vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-[#101B2D] [text-wrap:balance]">
              Let&apos;s Build Your{' '}
              <span className="text-[#008B7B]">Digital Future.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              I&apos;m a Web Developer at <strong className="font-semibold text-[#101B2D]">WEBIFY Digital Solutions</strong>. I build fast, responsive, and modern websites designed to help businesses establish their online presence and turn visitors into customers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{y: -2}}
                whileTap={{scale: 0.97}}
                onClick={onDiscussProject}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#008B7B] px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_24px_rgba(0,139,123,0.28)] transition-colors duration-200 hover:bg-[#007466] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Let&apos;s Build Together</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{y: -2}}
                whileTap={{scale: 0.97}}
                onClick={onExploreServices}
                className="neu-btn inline-flex min-h-[48px] items-center justify-center rounded-full px-7 py-3 text-sm sm:text-base font-semibold text-[#008B7B] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] focus-visible:ring-offset-2 cursor-pointer"
              >
                View My Work
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Animated Concentric Ripple Rings + Portrait + Floating Tech Icons */}
          <motion.div
            initial={{opacity: 0, scale: 0.94}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative flex h-[340px] w-[340px] sm:h-[430px] sm:w-[430px] items-center justify-center">
              {/* Outer Concentric Soft-Elevated Ring */}
              <motion.div
                aria-hidden="true"
                animate={{scale: [1, 1.025, 1]}}
                transition={{duration: 5.5, repeat: Infinity, ease: 'easeInOut'}}
                className="neu-ring absolute inset-0 rounded-full opacity-85"
              />

              {/* Middle Concentric Soft-Elevated Ring */}
              <motion.div
                aria-hidden="true"
                animate={{scale: [1, 1.03, 1]}}
                transition={{duration: 4.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut'}}
                className="neu-ring absolute inset-8 sm:inset-10 rounded-full opacity-90"
              />

              {/* Inner Concentric Soft-Elevated Ring */}
              <motion.div
                aria-hidden="true"
                animate={{scale: [1, 1.035, 1]}}
                transition={{duration: 3.8, delay: 1.1, repeat: Infinity, ease: 'easeInOut'}}
                className="neu-ring absolute inset-16 sm:inset-20 rounded-full"
              />

              {/* Center Portrait Frame */}
              <div className="relative z-10 h-52 w-52 sm:h-64 sm:w-64 overflow-hidden rounded-full border-4 border-white shadow-[0_18px_40px_rgba(16,27,45,0.16)] bg-[#0B766A]">
                {!portraitError ? (
                  <img
                    src={siteConfig.founderPhotoPath}
                    alt="Zain Malik, Web Developer at WEBIFY Digital Solutions"
                    className="h-full w-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#008B7B] to-[#101B2D] text-white">
                    <User className="h-16 w-16 text-white/80" aria-hidden="true" />
                  </div>
                )}
              </div>

              {/* Floating Orbiting Capability Icons */}
              {ORBIT_ICONS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    aria-hidden="true"
                    animate={{y: [-5, 5, -5]}}
                    transition={{
                      duration: 3.6,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`neu-card-sm absolute z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-[#008B7B] ${item.pos}`}
                    title={item.label}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Clean Monochrome Core Technology Strip (Replaces reference logo row without fake client brands) */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="mt-14 border-t border-slate-300/60 pt-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:justify-between">
            {SKILLS_LIST.slice(0, 6).map((tech) => (
              <span
                key={tech.id}
                className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-400 transition-colors duration-200 hover:text-[#008B7B] select-none"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
