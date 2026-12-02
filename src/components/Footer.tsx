import {NAV_ITEMS, SERVICES_LIST} from '../data/portfolioData';
import {siteConfig} from '../config/siteConfig';
import {SocialIconSvg} from './SocialIcons';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({onSelectService}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#101B2D] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Description */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={siteConfig.logoPath}
                alt="WEBIFY Digital Solutions logo"
                className="h-11 w-11 rounded-full bg-white object-cover border border-white/20"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {siteConfig.businessName}
                </p>
                <p className="text-xs text-slate-400">{siteConfig.tagline}</p>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Creating modern, responsive, and business-focused websites, web applications, and
              digital tools for restaurants, cafes, startups, and growing brands.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#008B7B] hover:bg-[#008B7B] hover:text-white"
                >
                  <SocialIconSvg id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-[#2DD4BF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 md:grid-cols-1">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-slate-400 transition-colors hover:text-[#2DD4BF] cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
