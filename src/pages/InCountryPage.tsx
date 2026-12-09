import { motion } from 'framer-motion'
import heroBg from '../assets/hero_background2.webm'
import FadeIn from '../components/FadeIn/FadeIn'
import SectionHeader from '../components/SectionHeader/SectionHeader'
import { useTranslation } from '../hooks/useTranslation'
import { cn } from '../utils/cn'
import {
  inCountryHighlightDescKey,
  inCountryHighlightLabelKey,
  IN_COUNTRY_HIGHLIGHT_KEYS,
} from '../i18n/programsKeys'
import type { TranslationKey } from '../i18n/types'

const IN_COUNTRY_HIGHLIGHTS = [
  IN_COUNTRY_HIGHLIGHT_KEYS.educationGrants,
  IN_COUNTRY_HIGHLIGHT_KEYS.programDevelopment,
  IN_COUNTRY_HIGHLIGHT_KEYS.missionFunded,
] as const

const GRANT_STEPS = [
  { id: 'application', chip: 'bg-teal-100 text-teal-800', dot: 'bg-teal-500', border: 'border-teal-200' },
  { id: 'selection', chip: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500', border: 'border-blue-200' },
  { id: 'awards', chip: 'bg-slate-100 text-slate-700', dot: 'bg-slate-500', border: 'border-slate-200' },
  { id: 'postAward', chip: 'bg-orange-100 text-orange-800', dot: 'bg-orange-500', border: 'border-orange-200' },
  { id: 'employment', chip: 'bg-purple-100 text-purple-800', dot: 'bg-purple-500', border: 'border-purple-200' },
] as const

const GRANT_PHASES = [
  { id: 'interest', span: 'lg:col-span-2' },
  { id: 'financialSupport', span: 'lg:col-span-1' },
  { id: 'followUp', span: 'lg:col-span-2' },
] as const

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

export default function InCountryPage() {
  return (
    <>
      <PageHeaderSection />
      <GrantJourneySection />
      <InCountrySection />
    </>
  )
}

function PageHeaderSection() {
  const { t } = useTranslation()

  return (
    <section className="relative py-40 px-6 text-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={heroBg}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-navy/60" />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.span
          className="inline-block text-xs font-semibold uppercase tracking-widest text-white/40 mb-6"
          {...stagger(0.1)}
        >
          {t('programs.inCountryHero.eyebrow')}
        </motion.span>
        <motion.h1
          className="font-display font-extrabold text-5xl md:text-6xl text-white mb-6 leading-tight"
          {...stagger(0.3)}
        >
          {t('programs.inCountryHero.title')}
        </motion.h1>
        <motion.p className="text-white/70 text-xl leading-relaxed" {...stagger(0.5)}>
          {t('programs.inCountryHero.subtitle')}
        </motion.p>
      </div>
    </section>
  )
}

function GrantJourneySection() {
  const { t } = useTranslation()

  return (
    <section className="py-16 bg-neutral m-5 rounded-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn>
          <SectionHeader
            eyebrow={t('programs.inCountryJourney.eyebrow')}
            title={t('programs.inCountryJourney.title')}
            subtitle={t('programs.inCountryJourney.subtitle')}
          />
        </FadeIn>
        <FadeIn delay={0.15}>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
            role="region"
            aria-label={t('programs.inCountryJourney.mapAria')}
          >
            {GRANT_STEPS.map((step) => (
              <div key={step.id} className={cn('rounded-xl border bg-white p-5', step.border)}>
                <span className={cn('inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5', step.chip)}>
                  {t(`programs.inCountryJourney.steps.${step.id}.label` as TranslationKey)}
                </span>
                <div className="flex items-start gap-2.5">
                  <span className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', step.dot)} aria-hidden="true" />
                  <span className="text-sm text-dark/80 leading-snug">
                    {t(`programs.inCountryJourney.steps.${step.id}.text` as TranslationKey)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:grid grid-cols-5 gap-4 mt-6" aria-hidden="true">
            {GRANT_PHASES.map((phase) => (
              <div key={phase.id} className={cn('text-center', phase.span)}>
                <div className="h-2 border-x border-b border-green/40 rounded-b-md" />
                <span className="inline-block mt-2 text-xs font-semibold uppercase tracking-widest text-green">
                  {t(`programs.inCountryJourney.phases.${phase.id}` as TranslationKey)}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function InCountrySection() {
  const { t } = useTranslation()

  return (
    <section className="py-20 bg-green/5 border-t-4 border-green m-5 rounded-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <p className="text-dark/70 leading-relaxed text-lg">
              {t('programs.inCountry.secondaryDescription')}
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="bg-white rounded-2xl p-8 border border-green/20">
              <div className="space-y-5">
                {IN_COUNTRY_HIGHLIGHTS.map((id) => (
                  <div key={id} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-green/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-navy text-sm">{t(inCountryHighlightLabelKey(id))}</p>
                      <p className="text-muted text-sm">{t(inCountryHighlightDescKey(id))}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
