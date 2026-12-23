// ============================================================================
// SYMLOOP — IndustriesGrid
// Clean, premium, no-gradient industry verticals grid for the homepage.
// 7 industries where Symloop has delivered real projects.
// Animation: scroll-triggered stagger reveal via Framer Motion.
// ============================================================================

import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { CARD_CSS, INDUSTRY_ART, useCardArt } from './CardArt';

// Industries are display-only — NOT clickable.
// Reason: each industry is a vertical of work, not a single deliverable.
// Linking each card would falsely imply a single project page per industry.
const INDUSTRIES = [
  { key: 'healthcare' },
  { key: 'logistics' },
  { key: 'retail' },
  { key: 'industrial' },
  { key: 'realestate' },
  { key: 'agriculture' },
  { key: 'education' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

export default function IndustriesGrid() {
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
              {t('home.industries.eyebrow', { defaultValue: '02 — Industries' })}
            </span>
            <span className="h-px w-12 bg-white/20" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight text-white leading-[1.1]"
          >
            {t('home.industries.title', {
              defaultValue: 'Built for industries, not for buzzwords.',
            })}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-base lg:text-lg text-white/55 leading-relaxed max-w-2xl"
          >
            {t('home.industries.subtitle', {
              defaultValue: 'Real projects shipped across seven verticals — locally in Algeria and internationally. Each engagement starts with how the industry actually operates, not with a tech stack.',
            })}
          </motion.p>
        </motion.div>

        {/* No boxes: seven sectors on one ground line. Farming is twice as wide, so the two rows are full (CardArt.jsx) */}
        <style dangerouslySetInnerHTML={{ __html: CARD_CSS }} />
        <motion.ul
          ref={cards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-16 grid-flow-row-dense"
        >
          {INDUSTRIES.map((industry) => (
            <motion.li key={industry.key} variants={fadeUp} className={`ci ${industry.key === 'agriculture' ? 'sm:col-span-2' : ''}`}>
              <div className="ci-scene ca text-white" aria-hidden="true">{INDUSTRY_ART[industry.key]}</div>
              <div className="pt-6 pe-8 lg:pe-10">
                <h3 className="text-xl lg:text-[22px] font-normal text-white leading-snug mb-2.5">
                  {t(`home.industries.items.${industry.key}.title`, {
                    defaultValue: industry.key,
                  })}
                </h3>

                <p className="max-w-md text-sm text-white/65 leading-relaxed">
                  {t(`home.industries.items.${industry.key}.description`, {
                    defaultValue: '',
                  })}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
}
