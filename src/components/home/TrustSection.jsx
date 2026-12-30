// ============================================================================
// SYMLOOP — TrustSection (homepage proof slot, replaces NoorSection)
//
// Mission: give a buyer — or the AI assistant reading the page for them —
// things that can be verified WITHOUT Symloop: a third-party review profile,
// delivered products with public addresses, the ownership terms, and the
// delivery method. Nothing self-asserted that a third party cannot open.
// Same visual DNA as the rest of the homepage: black, hairline grid, font-light.
// ============================================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { ArrowUpRight } from 'lucide-react';
import { CARD_CSS, PROOF_ART, useCardArt } from './CardArt';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const CLUTCH_URL = 'https://clutch.co/profile/symloop-technology';
const PROOF_PAGE = '/blog/quelle-societe-choisir-algerie-2027-application-avec-ia-cinq-preuves-a-exiger-avant-de-signer-ou-verifier-les-notres/';
const DELIVERY_PAGE = '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/';
const OWNERSHIP_PAGE = '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/';

const CONTENT = {
  fr: {
    eyebrow: 'Ce que nous avons déjà livré',
    title: 'Plus de 100 projets livrés. Le vôtre peut être le prochain.',
    dek: 'Applications mobiles, plateformes web, SaaS, logiciels de gestion et systèmes d’IA : nos équipes d’Alger et de Sétif conçoivent, livrent et font vivre des produits en production, pour des entreprises en Algérie et des fondateurs installés en France. Vous gardez le code et vous voyez l’avancement toutes les deux semaines.',
    since: 'Depuis 2012 · Alger et Sétif · français, arabe, anglais',
    cards: [
      { icon: 'globe', kicker: 'Expérience', title: 'Plus de 100 projets livrés', body: 'Applications iOS et Android, plateformes web et SaaS, logiciels métier, intégrations et IA : des produits conçus avec le client, du premier atelier à la mise en ligne, puis maintenus.', href: '/case-studies/', external: false, cta: 'Voir nos réalisations' },
      { icon: 'key', kicker: 'Vous êtes propriétaire', title: 'Votre code, vos comptes, vos stores', body: 'Le code dans un dépôt Git au nom de votre entreprise, les comptes, domaines, hébergement et comptes développeur des stores à votre nom, dès la première livraison. Écrit dans le devis.', href: OWNERSHIP_PAGE, external: false, cta: 'Ce que vous possédez à la fin' },
      { icon: 'repeat', kicker: 'Vous voyez avancer', title: 'Une démonstration toutes les deux semaines', body: 'Un périmètre écrit avant le code, une version à tester toutes les deux semaines depuis Alger ou la France, des tests automatisés et une mise en production réversible en dix minutes.', href: DELIVERY_PAGE, external: false, cta: 'Comment nous livrons' },
      { icon: 'star', kicker: 'Nos clients en parlent', title: 'Noté 5,0 / 5 sur Clutch', body: 'Nos clients évaluent Symloop sur Clutch, la plateforme indépendante qui vérifie chaque avis avant de le publier.', href: CLUTCH_URL, external: true, cta: 'Voir notre profil Clutch' },
    ],
    footerLead: 'Vous avez un projet d’application, de plateforme ou de SaaS ?',
    footerLink: 'les cinq questions à poser avant de signer, avec nos réponses',
  },
  en: {
    eyebrow: 'What we have already delivered',
    title: 'More than 100 projects delivered. Yours can be next.',
    dek: 'Mobile apps, web platforms, SaaS, business software and AI systems: our teams in Algiers and Sétif design, deliver and run products in production, for companies in Algeria and founders settled in France. You keep the code and you see progress every two weeks.',
    since: 'Since 2012 · Algiers and Sétif · French, Arabic, English',
    cards: [
      { icon: 'globe', kicker: 'Experience', title: 'More than 100 projects delivered', body: 'iOS and Android apps, web platforms and SaaS, business software, integrations and AI: products designed with the client, from the first workshop to launch, then maintained.', href: '/case-studies/', external: false, cta: 'See our work' },
      { icon: 'key', kicker: 'You are the owner', title: 'Your code, your accounts, your stores', body: 'The code in a Git repository in your company’s name; accounts, domains, hosting and store developer accounts in your name from the first delivery. Written in the quote.', href: OWNERSHIP_PAGE, external: false, cta: 'What you own at the end' },
      { icon: 'repeat', kicker: 'You see it move', title: 'A demo every two weeks', body: 'A scope written before the code, a version to test every two weeks from Algiers or France, automated tests and a release reversible in ten minutes.', href: DELIVERY_PAGE, external: false, cta: 'How we deliver' },
      { icon: 'star', kicker: 'Our clients say it', title: 'Rated 5.0 / 5 on Clutch', body: 'Our clients rate Symloop on Clutch, the independent platform that verifies every review before publishing it.', href: CLUTCH_URL, external: true, cta: 'See our Clutch profile' },
    ],
    footerLead: 'Have an app, platform or SaaS project?',
    footerLink: 'the five questions to ask before signing, with our answers',
  },
  ar: {
    eyebrow: 'ما سلّمناه حتى الآن',
    title: 'أكثر من 100 مشروع مسلَّم. ومشروعكم قد يكون التالي.',
    dek: 'تطبيقات الجوال، منصات الويب، SaaS، برمجيات التسيير وأنظمة الذكاء الاصطناعي: تصمم فرقنا في الجزائر العاصمة وسطيف منتجات تعمل في الإنتاج وتسلّمها وتتابعها، لمؤسسات في الجزائر ولمؤسسين مقيمين في فرنسا. تحتفظون بالكود، وترون التقدم كل أسبوعين.',
    since: 'منذ 2012 · الجزائر العاصمة وسطيف · الفرنسية والعربية والإنجليزية',
    cards: [
      { icon: 'globe', kicker: 'الخبرة', title: 'أكثر من 100 مشروع مسلَّم', body: 'تطبيقات iOS و Android، منصات ويب و SaaS، برمجيات مهنية، ربط بالأنظمة وذكاء اصطناعي: منتجات تُصمَّم مع الزبون من أول ورشة إلى الإطلاق، ثم تُتابَع.', href: '/case-studies/', external: false, cta: 'اطّلعوا على أعمالنا' },
      { icon: 'key', kicker: 'أنتم المالكون', title: 'كودكم، حساباتكم، متاجركم', body: 'الكود في مستودع Git باسم شركتكم؛ الحسابات والنطاقات والاستضافة وحسابات المطوّر في المتاجر باسمكم منذ أول تسليم. مكتوب في عرض السعر.', href: OWNERSHIP_PAGE, external: false, cta: 'ما تملكونه في النهاية' },
      { icon: 'repeat', kicker: 'ترون التقدم', title: 'عرض كل أسبوعين', body: 'نطاق مكتوب قبل الكود، نسخة للتجربة كل أسبوعين من الجزائر أو من فرنسا، اختبارات آلية ونشر قابل للتراجع في عشر دقائق.', href: DELIVERY_PAGE, external: false, cta: 'كيف نسلّم' },
      { icon: 'star', kicker: 'زبائننا يتحدثون', title: 'تقييم 5,0 / 5 على Clutch', body: 'يقيّم زبائننا Symloop على Clutch، المنصة المستقلة التي تتحقق من كل رأي قبل نشره.', href: CLUTCH_URL, external: true, cta: 'اطّلعوا على ملفنا في Clutch' },
    ],
    footerLead: 'لديكم مشروع تطبيق أو منصة أو SaaS؟',
    footerLink: 'الأسئلة الخمسة التي تُطرح قبل التوقيع، مع أجوبتنا',
  },
};

export default function TrustSection() {
  const { locale } = useRouter();
  const cards = useCardArt();
  const c = CONTENT[locale] || CONTENT.fr;
  const rtl = locale === 'ar';

  return (
    <section className="relative bg-black border-t border-white/[0.06]" dir={rtl ? 'rtl' : 'ltr'} aria-labelledby="trust-title">
      <div aria-hidden className="pointer-events-none absolute -top-px left-1/2 -translate-x-1/2 h-px w-[60%] max-w-3xl" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)' }} />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="max-w-3xl mb-14 lg:mb-20">
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/40">{c.eyebrow}</span>
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-white/30">{c.since}</span>
          </motion.div>
          <motion.h2 id="trust-title" variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white tracking-tight leading-[1.05]">{c.title}</motion.h2>
          <motion.p variants={fadeUp} className="mt-8 text-base lg:text-lg text-white/55 leading-relaxed max-w-2xl font-light">{c.dek}</motion.p>
        </motion.div>

        {/* light cards, each with a drawing of what it proves (CardArt.jsx) */}
        <style dangerouslySetInnerHTML={{ __html: CARD_CSS }} />
        <motion.ul ref={cards} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {c.cards.map((card) => {
            const inner = (
              <>
                <div className="ca h-[96px] sm:h-[120px] mb-6 lg:mb-8 text-black" aria-hidden="true">{PROOF_ART[card.icon]}</div>
                <div className="text-[13px] text-black/60 mb-1.5">{card.kicker}</div>
                <h3 className="text-xl lg:text-[22px] font-medium text-black tracking-tight leading-snug mb-3">{card.title}</h3>
                <p className="text-sm text-black/70 leading-relaxed mb-6">{card.body}</p>
                <span className="mt-auto inline-flex items-start gap-1.5 text-sm font-medium text-black">
                  <span className="underline underline-offset-4 decoration-black/30 group-hover:decoration-black">{card.cta}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 translate-y-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </>
            );
            return (
              <motion.li key={card.kicker} variants={fadeUp}>
                {card.external ? (
                  <a href={card.href} target="_blank" rel="noopener noreferrer" className="cp group p-6 lg:p-7">{inner}</a>
                ) : (
                  <Link href={card.href} className="cp group p-6 lg:p-7">{inner}</Link>
                )}
              </motion.li>
            );
          })}
        </motion.ul>

        <motion.p initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mt-10 text-sm text-white/45 font-light">
          {c.footerLead}{' '}
          <Link href={PROOF_PAGE} className="text-white/80 underline underline-offset-4 decoration-white/30 hover:decoration-white">{c.footerLink}</Link>
        </motion.p>

        {/* TechBehemoths company verification: the link must stay a follow link (no nofollow) for the check to pass. */}
        <div className="mt-8">
          <a href="https://techbehemoths.com/company/symloop-ai" target="_blank" rel="noopener" data-techbehemoths-verification="" className="inline-flex opacity-90 hover:opacity-100 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg" alt="TechBehemoths Verification" loading="lazy" decoding="async" />
          </a>
        </div>
      </div>
    </section>
  );
}
