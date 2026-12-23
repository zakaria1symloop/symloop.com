// ============================================================================
// SYMLOOP — ServicesGrid
// Clean, premium, no-gradient capability grid for the homepage.
// 8 service categories, solution-first language, AI-led positioning.
// Animation: scroll-triggered stagger reveal via Framer Motion.
// ============================================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { ArrowUpRight } from 'lucide-react';
import { CARD_CSS, OpenFrame, SERVICE_ART, useCardArt } from './CardArt';

// NOTE: services point to destination pages.
// `href` overrides slug-based routing (used for bespoke pages like /services/ai/).
// `slug` falls back to existing dynamic [slug].jsx pages — preserves working SEO.
// As bespoke pages ship for each service, we replace `slug` with `href`.
const SERVICES = [
  { key: 'ai',           href: '/services/ai/' },        // bespoke page
  { key: 'engineering',  href: '/services/software-engineering/' },          // bespoke page
  { key: 'mobile',       href: '/services/mobile/' },     // bespoke page
  { key: 'cloud',        href: '/services/cloud/' },         // bespoke page
  { key: 'iot',          href: '/services/iot/' },         // bespoke page
  { key: 'security',     href: '/services/cybersecurity/' },   // bespoke page
  { key: 'consulting',   href: '/services/consulting/' },        // bespoke page
  { key: 'product',      href: '/services/product/' },         // bespoke page
];

const buildHref = (service) => {
  if (service.href) return service.href;
  return service.slug ? `/services/${service.slug}/` : '/services/';
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function ServicesGrid() {
  const { t } = useTranslation('common');
  const cards = useCardArt();
  const { locale } = useRouter();
  const isRtl = locale === 'ar';

  return (
    <section
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative bg-black border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="max-w-3xl mb-16 lg:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/40">
              {t('home.services.eyebrow', { defaultValue: '01 — Services' })}
            </span>
            <span className="h-px w-12 bg-white/20" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight text-white leading-[1.1]"
          >
            {t('home.services.title', {
              defaultValue: 'Engineering services for organizations that build for outcomes.',
            })}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-base lg:text-lg text-white/55 leading-relaxed max-w-2xl"
          >
            {t('home.services.subtitle', {
              defaultValue: 'Eight capabilities, delivered end-to-end by a senior engineering team. Software, AI, mobile, cloud, IoT, security — under one roof.',
            })}
          </motion.p>
        </motion.div>

        {/* Grid: each card in the logo's open frame, with a drawing of what is being built (CardArt.jsx) */}
        <style dangerouslySetInnerHTML={{ __html: CARD_CSS }} />
        <motion.ul
          ref={cards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5"
        >
          {SERVICES.map((service) => (
            <motion.li key={service.key} variants={fadeUp}>
              <Link href={buildHref(service)} className="cf group focus:outline-none">
                <OpenFrame />
                {/* phones: the drawing sits beside the text, so eight cards stay short */}
                <div className="grid h-full grid-cols-[96px_1fr] items-center gap-x-5 p-5 sm:flex sm:flex-col sm:items-stretch sm:p-6 lg:p-7">
                  <div className="ca h-[72px] text-white sm:mb-7 sm:h-[136px]" aria-hidden="true">{SERVICE_ART[service.key]}</div>
                  <div className="flex flex-1 flex-col">
                    <h3 className="text-lg sm:text-xl lg:text-[22px] font-normal text-white leading-snug mb-2 sm:mb-3">
                      {t(`home.services.items.${service.key}.title`, {
                        defaultValue: service.key,
                      })}
                    </h3>

                    <p className="text-[13.5px] sm:text-sm text-white/65 leading-relaxed mb-3 sm:mb-6">
                      {t(`home.services.items.${service.key}.description`, {
                        defaultValue: '',
                      })}
                    </p>

                    <div className="mt-auto flex items-center gap-1.5 text-sm text-white/80 group-hover:text-[#E9CD86] transition-colors duration-200">
                      <span>
                        {t('home.services.cta', { defaultValue: 'Explore' })}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
