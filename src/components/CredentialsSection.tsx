import {
  Award,
  BookOpen,
  Calendar,
  Eye,
  GraduationCap,
  HeartHandshake,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { sanitizeHref, usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';
import type { CertificateItem } from '../types/portfolio';

export function CredentialsSection() {
  const { locale, portfolio, tText } = usePortfolio();
  const copy = getUiCopy(locale);

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [failedCertImgs, setFailedCertImgs] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    portfolio.certificates.forEach((c) => {
      const label = tText(c.category);
      if (label) map.set(c.category.en, label);
    });
    return Array.from(map.entries());
  }, [portfolio.certificates, tText]);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'ALL') return portfolio.certificates;
    return portfolio.certificates.filter((c) => c.category.en === activeCategory);
  }, [portfolio.certificates, activeCategory]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const openCertificateById = (certId?: string) => {
    if (!certId) return;
    const found = portfolio.certificates.find((c) => c.id === certId);
    if (found) setSelectedCert(found);
  };

  return (
    <section id="credentials" className="bg-slate-50 py-16 transition-colors duration-200 sm:py-24 dark:bg-[#050914]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-20">
        {/* 1. ACHIEVEMENTS & AWARDS */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {copy.achievements.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              {copy.achievements.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {portfolio.achievements.map((ach) => {
              const Icon =
                ach.category === 'competition'
                  ? Trophy
                  : ach.category === 'volunteering'
                    ? HeartHandshake
                    : Users;

              return (
                <article
                  key={ach.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                        {ach.year}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-medium text-blue-600">
                      {tText(ach.organization)}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-950">
                      {tText(ach.title)}
                    </h3>
                    <p className="mt-2 text-xs font-semibold text-slate-700">
                      {tText(ach.teamOrScope)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {tText(ach.description)}
                    </p>
                  </div>

                  {ach.certificateId && (
                    <div className="mt-6 border-t border-slate-200 pt-4">
                      <button
                        type="button"
                        onClick={() => openCertificateById(ach.certificateId)}
                        className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>{copy.achievements.viewCertificate}</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* 2. TEACHING, VOLUNTEERING & EDUCATION TIMELINE */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-600">
                {copy.timeline.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
                {copy.timeline.heading}
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500">
              {copy.timeline.noFabricatedWork}
            </p>
          </div>

          <div className="mt-8 space-y-8">
            {portfolio.timeline.map((item) => {
              const typeLabel = copy.timeline.typeLabels[item.entryType];
              const highlights = item.highlights[locale] || item.highlights.en;
              const ItemIcon =
                item.entryType === 'academic'
                  ? GraduationCap
                  : item.entryType === 'volunteering'
                    ? HeartHandshake
                    : BookOpen;

              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 border-b border-slate-100 pb-8 last:border-b-0 last:pb-0 md:grid-cols-12"
                >
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
                      <ItemIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{typeLabel}</span>
                    </div>
                    <p className="mt-2 font-mono-tabular text-xs text-slate-500">
                      {tText(item.period)}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {tText(item.location)}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {tText(item.role)}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-700">
                      {tText(item.organization)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {tText(item.summary)}
                    </p>
                    {highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                        {highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. CERTIFICATES GALLERY */}
        <div>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                {copy.certificates.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
                {copy.certificates.heading}
              </h2>
            </div>

            {/* Interactive Category Segmented Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0B1224]">
              <button
                type="button"
                onClick={() => setActiveCategory('ALL')}
                className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === 'ALL'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {copy.certificates.allFilter}
              </button>
              {categories.map(([enKey, localizedLabel]) => (
                <button
                  key={enKey}
                  type="button"
                  onClick={() => setActiveCategory(enKey)}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === enKey
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {localizedLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredCertificates.map((cert) => {
              const imgUrl = sanitizeHref(cert.imageUrl);
              const imgFailed = Boolean(failedCertImgs[cert.id]);

              return (
                <article
                  key={cert.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-50 text-start cursor-pointer"
                    aria-label={`${copy.certificates.openViewer}: ${tText(cert.title)}`}
                  >
                    {imgUrl && !imgFailed ? (
                      <img
                        src={imgUrl}
                        alt={tText(cert.title)}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCertImgs((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] p-5">
                        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                          <span>{tText(cert.category)}</span>
                          <span className="font-mono-tabular">{cert.issueDate || '2025'}</span>
                        </div>
                        <div className="my-auto flex flex-col items-center text-center">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-600">
                            <Award className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <p className="mt-3 line-clamp-2 font-display text-sm font-bold text-slate-900">
                            {tText(cert.title)}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            {tText(cert.issuer)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-[11px] text-blue-700">
                          <span>{copy.certificates.placeholderBadge}</span>
                          <span>{copy.certificates.openViewer}</span>
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{tText(cert.category)}</span>
                        {cert.issueDate && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{cert.issueDate}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-950">
                        {tText(cert.title)}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {tText(cert.issuer)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.certificates.openViewer}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal Viewer */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-viewer-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs font-medium text-blue-600">
                  {tText(selectedCert.category)}
                </p>
                <h3 id="cert-viewer-title" className="mt-0.5 font-display text-lg font-bold text-slate-950">
                  {tText(selectedCert.title)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label={copy.certificates.closeViewer}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-6">
              {sanitizeHref(selectedCert.imageUrl) && !failedCertImgs[selectedCert.id] ? (
                <img
                  src={sanitizeHref(selectedCert.imageUrl)}
                  alt={tText(selectedCert.title)}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[60vh] w-auto rounded-xl border border-slate-200 object-contain"
                />
              ) : (
                <div className="mx-auto flex max-w-lg flex-col items-center rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <Award className="h-10 w-10 text-blue-600" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-bold text-slate-950">
                    {tText(selectedCert.title)}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-700">
                    {tText(selectedCert.issuer)}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {tText(selectedCert.notes)}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-900">{copy.certificates.issuerLabel}: </span>
                <span>{tText(selectedCert.issuer)}</span>
              </div>
              {selectedCert.issueDate && (
                <div className="flex items-center gap-1.5 font-mono-tabular">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{selectedCert.issueDate}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
