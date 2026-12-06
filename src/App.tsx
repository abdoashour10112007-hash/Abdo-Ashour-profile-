import { X } from 'lucide-react';
import { useState } from 'react';
import { AboutAndSkillsSection } from './components/AboutAndSkillsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CredentialsSection } from './components/CredentialsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { OwnerDashboard } from './components/OwnerDashboard';
import { Preloader } from './components/Preloader';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ProjectsSection } from './components/ProjectsSection';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { getUiCopy } from './i18n/uiCopy';

function AppRoutes() {
  const { currentPath, locale } = usePortfolio();
  const copy = getUiCopy(locale);
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);

  const normalizedPath = currentPath.replace(/\/+$/, '') || '/';
  const projectMatch = /^\/projects\/([^/]+)$/.exec(normalizedPath);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#050914] dark:text-slate-100">
      <Preloader />
      <Navbar onCvNotice={() => setCvNoticeOpen(true)} />

      {cvNoticeOpen && (
        <div
          role="status"
          className="border-b border-blue-200 bg-blue-50 px-4 py-3 text-xs text-slate-800 dark:border-blue-500/30 dark:bg-[#0B1224] dark:text-slate-200"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <span>
              {copy.hero.cvPending} — {copy.owner.subtitle}
            </span>
            <button
              type="button"
              onClick={() => setCvNoticeOpen(false)}
              className="rounded p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {normalizedPath === '/' ? (
        <main>
          <HeroSection onCvNotice={() => setCvNoticeOpen(true)} />
          <AboutAndSkillsSection />
          <ProjectsSection />
          <CredentialsSection />
          <ContactAndFooter />
        </main>
      ) : projectMatch ? (
        <>
          <ProjectDetailPage slug={decodeURIComponent(projectMatch[1])} />
          <ContactAndFooter />
        </>
      ) : normalizedPath === '/owner' ? (
        <OwnerDashboard />
      ) : (
        <>
          <NotFoundPage />
          <ContactAndFooter />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <AppRoutes />
    </PortfolioProvider>
  );
}
