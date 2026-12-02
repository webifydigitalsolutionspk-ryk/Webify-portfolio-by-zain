import {useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Globe,
  Utensils,
  ShoppingBag,
  Code2,
  LayoutDashboard,
  Gauge,
  Smartphone,
  Database,
  ArrowRight,
} from 'lucide-react';
import {SERVICES_LIST, type ServiceItem} from '../data/portfolioData';

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
  onDiscussProject: () => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], typeof Globe> = {
  globe: Globe,
  utensils: Utensils,
  shoppingBag: ShoppingBag,
  code2: Code2,
  layoutDashboard: LayoutDashboard,
  gauge: Gauge,
  smartphone: Smartphone,
  database: Database,
};

type ServiceFilter = 'all' | 'web' | 'apps';

export function ServicesSection({onRequestService, onDiscussProject}: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((service) => service.category === filter);

  const leftColServices = visibleServices.filter((_, idx) => idx % 2 === 0);
  const rightColServices = visibleServices.filter((_, idx) => idx % 2 === 1);

  return (
    <section id="services" className="bg-[#EFF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Intro Column (Matching reference "My Services" layout) */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-4 lg:sticky lg:top-24"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#008B7B]">
              Our Services
            </h2>
            <p className="mt-3 font-display text-xl font-bold text-[#101B2D] [text-wrap:balance]">
              Digital Solutions Built for Business Growth
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              Focused web development capabilities tailored for restaurants, cafes, local businesses,
              and modern startups looking to turn visitors into customers.
            </p>

            {/* Animated Filter Tabs */}
            <div
              className="neu-inset mt-6 inline-flex items-center gap-1 rounded-full p-1"
              role="group"
              aria-label="Filter services by category"
            >
              {(
                [
                  {id: 'all', label: 'All (8)'},
                  {id: 'web', label: 'Web & UI'},
                  {id: 'apps', label: 'Apps & Data'},
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={active}
                    className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'text-white' : 'text-slate-600 hover:text-[#101B2D]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-filter-pill"
                        transition={{type: 'spring', stiffness: 420, damping: 32}}
                        className="absolute inset-0 rounded-full bg-[#008B7B] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <motion.button
                type="button"
                whileHover={{y: -2}}
                whileTap={{scale: 0.97}}
                onClick={onDiscussProject}
                className="neu-btn inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#008B7B] transition-all cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Staggered 2-Column Soft-Elevated Cards */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-start">
              {/* Column 1 (Slightly offset upward) */}
              <div className="flex flex-col gap-6">
                <AnimatePresence mode="popLayout">
                  {leftColServices.map((service, idx) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      index={idx}
                      onRequestService={onRequestService}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Column 2 (Signature offset downward like reference) */}
              <div className="flex flex-col gap-6 sm:mt-10">
                <AnimatePresence mode="popLayout">
                  {rightColServices.map((service, idx) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      index={idx + 0.5}
                      onRequestService={onRequestService}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  onRequestService,
}: {
  service: ServiceItem;
  index: number;
  onRequestService: (title: string) => void;
}) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      exit={{opacity: 0, scale: 0.96}}
      viewport={{once: true, amount: 0.15}}
      transition={{duration: 0.4, delay: Math.min(index * 0.06, 0.25), ease: [0.16, 1, 0.3, 1]}}
      whileHover={{y: -4}}
      className="neu-card group flex flex-col items-center rounded-2xl p-6 sm:p-7 text-center transition-shadow duration-200"
    >
      <div className="neu-btn inline-flex h-12 w-12 items-center justify-center rounded-full text-[#008B7B] transition-transform duration-200 group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#101B2D]">
        {service.title}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.description}</p>

      <div className="mt-6">
        <motion.button
          type="button"
          whileTap={{scale: 0.96}}
          onClick={() => onRequestService(service.title)}
          className="neu-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-6 py-2 text-xs font-semibold text-[#008B7B] transition-colors hover:text-[#007466] cursor-pointer"
        >
          <span>Request</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.button>
      </div>
    </motion.article>
  );
}
