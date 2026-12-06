import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

export function Navbar({ onCvNotice }: { onCvNotice: () => void }) {
  const { locale, toggleLocale, theme, toggleTheme, portfolio, tText, navigate } = usePortfolio();
  const copy = getUiCopy(locale);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasCv = Boolean(portfolio.profile.cvPdfUrl);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    navigate(target);
  };

  const handleCvAction = () => {
    setMobileOpen(false);
    if (hasCv) {
      window.location.assign('/api/cv/download');
    } else {
      onCvNotice();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#050914]/90">
      {/* 3-Zone Top Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="font-display text-base font-bold tracking-tight text-slate-950 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:text-white dark:hover:text-blue-400"
        >
          {tText(portfolio.profile.displayName, 'ABDO ASHOUR')}
        </button>

        {/* Zone 2: Concise single-line navigation links + bilingual toggle */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button
            type="button"
            onClick={() => handleNavClick('#about')}
            className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.nav.about}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('#projects')}
            className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.nav.projects}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('#credentials')}
            className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.nav.credentials}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.nav.contact}
          </button>
          <button
            type="button"
            onClick={toggleLocale}
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={locale === 'en' ? 'Switch language to Arabic' : 'التبديل إلى الإنجليزية'}
          >
            {copy.nav.switchLang}
          </button>
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors cursor-pointer dark:border-slate-800 dark:bg-[#0B1224] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label={theme === 'dark' ? copy.nav.toLightMode : copy.nav.toDarkMode}
            title={theme === 'dark' ? copy.nav.toLightMode : copy.nav.toDarkMode}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleCvAction}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.nav.downloadCv}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden cursor-pointer dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#080E20]">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('#about')}
              className="min-h-11 rounded-lg px-3 py-2 text-start text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60 cursor-pointer"
            >
              {copy.nav.about}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#projects')}
              className="min-h-11 rounded-lg px-3 py-2 text-start text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60 cursor-pointer"
            >
              {copy.nav.projects}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#credentials')}
              className="min-h-11 rounded-lg px-3 py-2 text-start text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60 cursor-pointer"
            >
              {copy.nav.credentials}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="min-h-11 rounded-lg px-3 py-2 text-start text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60 cursor-pointer"
            >
              {copy.nav.contact}
            </button>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleLocale();
                    setMobileOpen(false);
                  }}
                  className="min-h-11 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-blue-600 hover:bg-slate-100 dark:border-slate-700 dark:text-blue-300 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {copy.nav.switchLang}
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>{copy.nav.lightLabel}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                      <span>{copy.nav.darkLabel}</span>
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={handleCvAction}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{copy.nav.downloadCv}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
