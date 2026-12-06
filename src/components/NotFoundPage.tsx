import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

export function NotFoundPage() {
  const { locale, navigate } = usePortfolio();
  const copy = getUiCopy(locale);
  const isRtl = locale === 'ar';

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-20 sm:px-6 dark:bg-[#050914]">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12 dark:border-slate-800 dark:bg-[#0B1224]">
        <p className="font-mono-tabular text-sm font-semibold tracking-widest text-blue-600 dark:text-blue-400">
          {copy.notFound.code}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {copy.notFound.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {copy.notFound.description}
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            {isRtl ? (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copy.notFound.backHome}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
