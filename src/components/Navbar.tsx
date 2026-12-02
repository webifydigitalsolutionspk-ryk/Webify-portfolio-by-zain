import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {NAV_ITEMS} from '../data/portfolioData';
import {siteConfig} from '../config/siteConfig';

interface NavbarProps {
  onSelectInquiry: () => void;
}

export function Navbar({onSelectInquiry}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#EFF2F6]/92 backdrop-blur-md border-b border-white/70 shadow-[0_6px_20px_rgba(16,27,45,0.06)]'
          : 'bg-[#EFF2F6]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] rounded-lg py-1"
          aria-label="WEBIFY Digital Solutions Home"
        >
          <img
            src={siteConfig.logoPath}
            alt="WEBIFY logo"
            className="h-9 w-9 rounded-full object-cover border border-white shadow-sm bg-white"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-xl font-extrabold tracking-tight text-[#101B2D]">
            {siteConfig.brandName}
            <span className="text-[#008B7B]">.</span>
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="group relative py-1 text-sm font-medium text-slate-600 hover:text-[#101B2D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] rounded"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-[#008B7B] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Soft Circular Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{y: -1}}
            whileTap={{scale: 0.97}}
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectInquiry();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#008B7B] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(0,139,123,0.24)] transition-colors duration-200 hover:bg-[#007466] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="neu-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[#101B2D] transition-all md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-white/70 bg-[#EFF2F6]/98 backdrop-blur-md px-4 pb-5 pt-3 shadow-lg md:hidden"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-700 transition-colors hover:bg-white/70 hover:text-[#101B2D]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectInquiry();
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#008B7B] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#007466] cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
