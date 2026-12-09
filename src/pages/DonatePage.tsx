import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroBg from '../assets/hero_background3.webm'
import paypalQr from '../assets/paypal_qr.webp'
import zelleQr from '../assets/zelle_qr.webp'
import FadeIn from '../components/FadeIn/FadeIn'
import SectionHeader from '../components/SectionHeader/SectionHeader'
import { useTranslation } from '../hooks/useTranslation'
import type { TranslationKey } from '../i18n/types'

const PHONE_NUMBER = '+1 (202) 375-8493'

const GIVING_STEPS = ['open', 'scan', 'send'] as const

const PILLARS = [
  { id: 'pathwayAbroad', to: '/programs', eyebrow: 'donate.uses.first' },
  { id: 'inCountryGrowth', to: '/in-country', eyebrow: 'donate.uses.second' },
] as const

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

export default function DonatePage() {
  return (
    <>
      <DonateHeroSection />
      <GiveSection />
      <UsesSection />
    </>
  )
}

function DonateHeroSection() {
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
          {t('donate.hero.eyebrow')}
        </motion.span>
        <motion.h1
          className="font-display font-extrabold text-5xl md:text-6xl text-white mb-6 leading-tight"
          {...stagger(0.3)}
        >
          {t('donate.hero.title')}
        </motion.h1>
        <motion.p className="text-white/70 text-xl leading-relaxed" {...stagger(0.5)}>
          {t('donate.hero.subtitle')}
        </motion.p>
      </div>
    </section>
  )
}

function GiveSection() {
  const { t } = useTranslation()

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div>
              <SectionHeader
                align="left"
                eyebrow={t('donate.give.eyebrow')}
                title={t('donate.give.title')}
              />
              <p className="text-dark/70 leading-relaxed">{t('donate.give.paragraph')}</p>
              <ol className="mt-8 space-y-5">
                {GIVING_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="font-display font-bold text-brand text-2xl leading-none w-6 shrink-0">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-navy text-sm">
                        {t(`donate.give.steps.${step}.title` as TranslationKey)}
                      </p>
                      <p className="text-muted text-sm">
                        {t(`donate.give.steps.${step}.text` as TranslationKey)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div>
              <div
                className="flex items-start gap-3 border-l-4 border-brand bg-brand/5 rounded-r-lg px-4 py-3"
                role="note"
              >
                <Info className="w-5 h-5 shrink-0 text-brand mt-0.5" aria-hidden="true" />
                <div className="text-sm text-navy leading-relaxed space-y-2">
                  <p>
                    <span className="font-bold">{t('donate.give.disclaimerTitle')}: </span>
                    {t('donate.give.disclaimer')}
                  </p>
                  <p>{t('donate.give.disclaimerSoon')}</p>
                </div>
              </div>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-6">
                <QrCard src={zelleQr} alt={t('donate.give.qrAlt')} caption={t('donate.give.scan')}>
                  <p className="text-muted text-sm mt-1">Zelle® · Sabrina Elias</p>
                  <p className="text-muted text-sm mt-4">{t('donate.give.phoneLabel')}</p>
                  <CopyPhone />
                </QrCard>
                <QrCard src={paypalQr} alt={t('donate.give.paypalQrAlt')} caption={t('donate.give.scanPaypal')}>
                  <p className="text-muted text-sm mt-1">PayPal</p>
                </QrCard>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

type QrCardProps = {
  src: string
  alt: string
  caption: string
  children?: React.ReactNode
}

function QrCard({ src, alt, caption, children }: QrCardProps) {
  return (
    <figure className="mx-auto w-full max-w-[15rem] text-center">
      <div className="relative p-5">
        <span className="absolute left-0 top-0 w-6 h-6 border-l-2 border-t-2 border-brand rounded-tl-md" aria-hidden="true" />
        <span className="absolute right-0 top-0 w-6 h-6 border-r-2 border-t-2 border-brand rounded-tr-md" aria-hidden="true" />
        <span className="absolute left-0 bottom-0 w-6 h-6 border-l-2 border-b-2 border-brand rounded-bl-md" aria-hidden="true" />
        <span className="absolute right-0 bottom-0 w-6 h-6 border-r-2 border-b-2 border-brand rounded-br-md" aria-hidden="true" />
        <img src={src} alt={alt} className="block w-full h-auto mix-blend-multiply" />
      </div>
      <figcaption className="mt-5">
        <p className="font-display font-bold text-navy">{caption}</p>
        {children}
      </figcaption>
    </figure>
  )
}

function CopyPhone() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER)
    } catch {
      const field = document.createElement('textarea')
      field.value = PHONE_NUMBER
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2400)
  }

  return (
    <>
      <div className="mt-1 inline-flex items-center gap-2">
        <span className="font-display font-bold text-navy">{PHONE_NUMBER}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={t('donate.give.copyPhone')}
          title={t('donate.give.copyPhone')}
          className="p-1.5 rounded-full text-muted hover:text-brand hover:bg-brand/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {copied ? <Check className="w-4 h-4 text-green" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
        </button>
      </div>
      <div className="fixed inset-x-0 bottom-8 z-50 flex justify-center px-6 pointer-events-none" role="status" aria-live="polite">
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex items-center gap-3 rounded-full bg-navy pl-3 pr-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-navy/20"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand">
                <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              </span>
              {t('donate.give.phoneCopied')}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

function UsesSection() {
  const { t } = useTranslation()

  return (
    <section className="py-20 bg-neutral m-5 rounded-lg">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <FadeIn>
          <SectionHeader
            eyebrow={t('donate.uses.eyebrow')}
            title={t('donate.uses.title')}
            subtitle={t('donate.uses.subtitle')}
          />
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map(({ id, to, eyebrow }, i) => (
            <FadeIn key={id} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-8 h-full flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
                  {t(eyebrow as TranslationKey)}
                </span>
                <h3 className="font-display font-bold text-navy text-xl mb-3">
                  {t(`home.programs.${id}.title` as TranslationKey)}
                </h3>
                <p className="text-dark/70 text-sm leading-relaxed mb-6">
                  {t(`home.programs.${id}.description` as TranslationKey)}
                </p>
                <Link
                  to={to}
                  className="mt-auto text-sm font-semibold text-brand hover:underline"
                >
                  {t('common.learnMore')} →
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
