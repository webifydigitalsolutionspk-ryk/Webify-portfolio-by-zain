import {useState} from 'react';
import {motion} from 'motion/react';
import {Mail, MessageCircle, MapPin, Copy, Check, ArrowUpRight} from 'lucide-react';
import {siteConfig, buildWhatsAppUrl} from '../config/siteConfig';
import {SocialIconSvg} from './SocialIcons';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section id="contact" className="bg-[#EFF2F6] pt-6 pb-16 sm:pt-8 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#008B7B]">Contact</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] [text-wrap:balance]">
              Connect Directly With WEBIFY Digital Solutions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Prefer a direct conversation? Reach out via email, WhatsApp, or connect on social
              channels.
            </p>
          </div>

          <motion.a
            whileHover={{y: -2}}
            whileTap={{scale: 0.97}}
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 self-start rounded-full bg-[#008B7B] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_22px_rgba(0,139,123,0.28)] transition-colors duration-200 hover:bg-[#007466] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Email Card */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            whileHover={{y: -4}}
            className="neu-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="neu-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[#008B7B]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">Email Address</h3>
              <p className="mt-1 text-sm text-slate-500">Send project briefs or questions anytime.</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-3 block break-all text-sm font-semibold text-[#101B2D] hover:text-[#008B7B] transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>

            <div className="mt-5 border-t border-slate-300/60 pt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008B7B] hover:text-[#007466] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            whileHover={{y: -4}}
            className="neu-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="neu-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[#008B7B]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">WhatsApp</h3>
              <p className="mt-1 text-sm text-slate-500">Quick discussions for new projects.</p>
              <p className="mt-3 text-sm font-semibold text-[#101B2D] tabular-nums">
                {siteConfig.whatsappDisplay}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-300/60 pt-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008B7B] hover:text-[#007466]"
              >
                <span>Open WhatsApp chat</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Location & Social Card */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.4, delay: 0.19, ease: [0.16, 1, 0.3, 1]}}
            whileHover={{y: -4}}
            className="neu-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="neu-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[#008B7B]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">Location</h3>
              <p className="mt-1 text-sm text-slate-500">Serving local &amp; remote businesses.</p>
              <p className="mt-3 text-sm font-semibold text-[#101B2D]">{siteConfig.location}</p>
            </div>

            <div className="mt-5 border-t border-slate-300/60 pt-4">
              <div className="flex flex-wrap items-center gap-2.5" aria-label="Social Media Profiles">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="neu-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-colors hover:text-[#008B7B]"
                  >
                    <SocialIconSvg id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
