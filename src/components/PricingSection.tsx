import {motion} from 'motion/react';
import {
  CheckCircle2,
  MinusCircle,
  MessageCircle,
  ArrowUpRight,
  Clock,
  Wrench,
} from 'lucide-react';
import {PRICING_PACKAGES, TARGET_INDUSTRIES, type PricingPackage} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../config/siteConfig';

interface PricingSectionProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

function getHeaderStyle(id: PricingPackage['id']) {
  switch (id) {
    case 'standard':
      return 'bg-gradient-to-br from-[#008B7B] via-[#007A6C] to-[#006156] text-white';
    case 'premium':
      return 'bg-gradient-to-br from-[#101B2D] via-[#162640] to-[#1D3254] text-white';
    case 'basic':
    default:
      return 'bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#E6ECF4] text-[#101B2D] border-b border-slate-200/70';
  }
}

export function PricingSection({onSelectPackage}: PricingSectionProps) {
  return (
    <section id="packages" className="overflow-x-hidden bg-[#EFF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold text-[#008B7B]">Website Development Packages</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] [text-wrap:balance]">
            Transparent PKR Packages Built for Growing Businesses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Tailored website development solutions for businesses across industries—designed to
            strengthen your digital presence, simplify content management, and convert visitors into
            paying customers.
          </p>

          {/* Universal Industries Typographic Strip */}
          <p className="mt-5 text-xs sm:text-sm leading-relaxed text-slate-500">
            {TARGET_INDUSTRIES.map((industry, idx) => (
              <span key={industry}>
                <span className="font-medium text-slate-600">{industry}</span>
                {idx < TARGET_INDUSTRIES.length - 1 && (
                  <span className="mx-2 text-slate-400" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
            <span className="mx-2 text-slate-400" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-[#008B7B]">Small &amp; Medium Businesses</span>
          </p>
        </motion.div>

        {/* Three Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:items-center lg:gap-7 xl:gap-8">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isHighlighted = Boolean(pkg.highlighted);
            const isLightHeader = pkg.id === 'basic';

            return (
              <motion.article
                key={pkg.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.12}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -6}}
                className={`flex flex-col overflow-hidden rounded-3xl transition-shadow duration-300 ${
                  isHighlighted
                    ? 'neu-card relative z-10 ring-2 ring-[#008B7B]/40 shadow-[0_24px_56px_-14px_rgba(0,139,123,0.24)] lg:scale-[1.03]'
                    : 'neu-card'
                } ${
                  pkg.id === 'premium'
                    ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-md lg:col-span-1 lg:max-w-none'
                    : ''
                }`}
              >
                {/* Gradient Header */}
                <div className={`px-6 py-7 sm:px-7 ${getHeaderStyle(pkg.id)}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold tracking-tight">{pkg.name}</h3>
                    {pkg.badge && (
                      <span className="inline-flex items-center rounded-full bg-emerald-400 px-3 py-1 text-[11px] font-bold tracking-wide text-[#0B221D] shadow-sm whitespace-nowrap shrink-0">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-sm leading-snug ${
                      isLightHeader ? 'text-slate-600' : 'text-white/85'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
                      {pkg.pricePkr}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isLightHeader ? 'text-slate-500' : 'text-white/75'
                      }`}
                    >
                      PKR · One-time
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  {/* Feature List */}
                  <ul className="space-y-3" aria-label={`${pkg.name} package features`}>
                    {pkg.features.map((feature) => (
                      <li key={feature.label} className="flex items-start gap-2.5 text-sm">
                        {feature.included ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#008B7B]"
                            aria-hidden="true"
                          />
                        ) : (
                          <MinusCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            feature.included ? 'text-slate-700 font-medium' : 'text-slate-500'
                          }
                        >
                          {feature.label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Maintenance & Delivery Specs + Inquiry & WhatsApp Actions */}
                  <div className="mt-7 pt-5 border-t border-slate-300/60">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-xl bg-white/70 px-3 py-2.5 border border-white">
                        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                          <Wrench className="h-3.5 w-3.5 text-[#008B7B]" aria-hidden="true" />
                          <span>Maintenance</span>
                        </div>
                        <p className="mt-1 font-display font-bold text-[#101B2D] tabular-nums">
                          {pkg.maintenance}
                        </p>
                      </div>

                      <div className="rounded-xl bg-white/70 px-3 py-2.5 border border-white">
                        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                          <Clock className="h-3.5 w-3.5 text-[#008B7B]" aria-hidden="true" />
                          <span>Delivery</span>
                        </div>
                        <p className="mt-1 font-display font-bold text-[#101B2D] tabular-nums">
                          {pkg.delivery}
                        </p>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{y: -1}}
                      whileTap={{scale: 0.98}}
                      onClick={() => onSelectPackage(pkg)}
                      className={`mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] focus-visible:ring-offset-2 cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#008B7B] text-white shadow-[0_10px_24px_rgba(0,139,123,0.28)] hover:bg-[#007466]'
                          : pkg.id === 'premium'
                            ? 'bg-[#101B2D] text-white shadow-[0_10px_22px_rgba(16,27,45,0.2)] hover:bg-[#192A45]'
                            : 'neu-btn text-[#008B7B] hover:text-[#007466]'
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </motion.button>

                    <div className="mt-3 text-center">
                      <a
                        href={buildWhatsAppUrl(pkg.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#008B7B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Or chat directly on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
