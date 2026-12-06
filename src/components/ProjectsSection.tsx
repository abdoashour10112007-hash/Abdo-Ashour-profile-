import { ArrowUpLeft, ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { sanitizeHref, usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

export function ProjectsSection() {
  const { locale, portfolio, tText, navigate } = usePortfolio();
  const copy = getUiCopy(locale);
  const isRtl = locale === 'ar';
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="bg-white py-16 transition-colors duration-200 sm:py-24 dark:bg-[#080E20]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
            {copy.projects.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
            {copy.projects.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {copy.projects.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {portfolio.projects.map((project) => {
            const coverSrc = sanitizeHref(project.coverImage);
            const hasFailed = Boolean(failedCovers[project.id]);

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 transition-transform duration-200 hover:-translate-y-1 dark:bg-white"
              >
                {/* 16:9 Project Cover */}
                <button
                  type="button"
                  onClick={() => navigate(`/projects/${project.slug}`)}
                  className="relative aspect-video w-full overflow-hidden bg-[#0B1224] text-start cursor-pointer"
                  aria-label={`${copy.projects.viewCaseStudy}: ${tText(project.title)}`}
                >
                  {coverSrc && !hasFailed ? (
                    <img
                      src={coverSrc}
                      alt={tText(project.title)}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCovers((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1224] to-[#132042] p-6 text-center text-white">
                      <Layers className="h-8 w-8 text-blue-400" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg font-bold">
                        {tText(project.title)}
                      </p>
                    </div>
                  )}
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono-tabular font-semibold text-blue-600">
                        {project.numberLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tText(project.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950">
                      <button
                        type="button"
                        onClick={() => navigate(`/projects/${project.slug}`)}
                        className="text-start hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        {tText(project.title)}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {tText(project.shortDescription)}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <p className="text-xs font-medium text-slate-500">
                      {project.techStack.join(' · ')}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500">
                        {tText(project.stageLabel)}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate(`/projects/${project.slug}`)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{copy.projects.viewCaseStudy}</span>
                        {isRtl ? (
                          <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
