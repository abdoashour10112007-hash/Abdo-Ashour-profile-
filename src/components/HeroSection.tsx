import { ArrowDownRight, ArrowUpLeft, Download, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { sanitizeHref, usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

export function HeroSection({ onCvNotice }: { onCvNotice: () => void }) {
  const { locale, portfolio, tText, navigate } = usePortfolio();
  const copy = getUiCopy(locale);
  const isRtl = locale === 'ar';
  const [portraitLoadError, setPortraitLoadError] = useState(false);

  const portraitUrl = sanitizeHref(portfolio.profile.portraitUrl);
  const linkedinUrl = sanitizeHref(portfolio.profile.linkedinUrl);
  const hasCv = Boolean(portfolio.profile.cvPdfUrl);

  const handleCvClick = () => {
    if (hasCv) {
      window.location.assign('/api/cv/download');
    } else {
      onCvNotice();
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 pt-12 pb-16 transition-colors duration-200 sm:pt-16 sm:pb-24 dark:bg-[#050914]">
      {/* Subtle animated architectural background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ opacity: [0.18, 0.3, 0.18], scale: [1, 1.04, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-blue-600/10 blur-3xl dark:bg-blue-600/15"
        />
        <motion.div
          animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-violet-700/10 blur-3xl dark:bg-violet-700/15"
        />
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #64748b 1px, transparent 1px), linear-gradient(to bottom, #64748b 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-300">
                {tText(portfolio.profile.availabilityIndicator)}
              </p>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-6xl dark:text-white">
                {tText(portfolio.profile.displayName)}
              </h1>

              <p className="mt-3 font-serif-editorial text-xl font-medium text-slate-700 sm:text-2xl dark:text-slate-200">
                {tText(portfolio.profile.heroHeadlineRole)}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
                {tText(portfolio.profile.heroIntro)}
              </p>
            </div>

            {/* Action Row */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('#projects')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.exploreProjects}</span>
                {isRtl ? (
                  <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleCvClick}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-blue-500 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0B1224] dark:text-white dark:hover:border-blue-500/60 dark:hover:bg-[#111B33]"
              >
                <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>{hasCv ? copy.hero.downloadCv : copy.hero.cvPending}</span>
              </button>

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-400 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-transparent dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{copy.hero.linkedin}</span>
                </a>
              )}

              <a
                href={`mailto:${portfolio.profile.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-400 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-transparent dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>{copy.hero.emailMe}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Hybrid Dark Navy Monogram Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0B1224] via-[#0F1830] to-[#080D1B] p-6 text-white sm:p-8">
              {portraitUrl && !portraitLoadError ? (
                <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-800">
                  <img
                    src={portraitUrl}
                    alt={tText(portfolio.profile.fullName)}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitLoadError(true)}
                    className="h-full w-full object-cover object-top lg:h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5">
                    <p className="font-display text-sm font-semibold text-white">
                      {tText(portfolio.profile.fullName)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {tText(portfolio.profile.location)} · {tText(portfolio.profile.university)}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{copy.hero.portraitLabel}</span>
                    <span className="font-mono-tabular">LUXOR · EG</span>
                  </div>

                  <div className="my-8 flex flex-col items-center justify-center text-center">
                    <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#050914] shadow-inner">
                      <div
                        aria-hidden="true"
                        className="absolute inset-2 rounded-xl border border-violet-500/20"
                      />
                      <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                        AA
                      </span>
                    </div>
                    <p className="mt-5 font-display text-lg font-semibold text-white">
                      {tText(portfolio.profile.fullName)}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {tText(portfolio.profile.academicStatus)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                    <span>{tText(portfolio.profile.faculty)}</span>
                    <span className="text-blue-400">{copy.hero.portraitHint}</span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Summary Strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          {copy.hero.metrics.map((item) => (
            <div key={item.label} className="bg-white px-5 py-4 dark:bg-[#0B1224]">
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-950 tabular-nums dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
