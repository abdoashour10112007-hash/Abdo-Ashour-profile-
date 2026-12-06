import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FolderGit2,
  Image as ImageIcon,
  Images,
  Layers,
  LayoutGrid,
  Linkedin,
  Maximize2,
  Share2,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { sanitizeHref, usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';
import type { ProjectItem } from '../types/portfolio';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const { locale, portfolio, tText, navigate } = usePortfolio();
  const copy = getUiCopy(locale);
  const isRtl = locale === 'ar';

  const project: ProjectItem | undefined = portfolio.projects.find((p) => p.slug === slug);
  const [coverFailed, setCoverFailed] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryLayout, setGalleryLayout] = useState<'carousel' | 'grid'>('carousel');
  const [activeSlide, setActiveSlide] = useState(0);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCoverFailed(false);
    setLightboxIndex(null);
    setActiveSlide(0);
    setCopyStatus('idle');
  }, [slug]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (project) {
      document.title = `${tText(project.title)} — ABDO ASHOUR`;
    }
    return () => {
      document.title = 'ABDO ASHOUR — Software Developer & AI Enthusiast';
    };
  }, [project, tText]);

  const coverSrc = project ? sanitizeHref(project.coverImage) : '';
  const validScreenshots = (project?.screenshots ?? [])
    .map((shot) => ({
      id: shot.id,
      url: sanitizeHref(shot.url),
      caption: tText(shot.caption),
    }))
    .filter((shot) => Boolean(shot.url));

  const lightboxImages: { url: string; caption: string }[] = [];
  if (project && coverSrc && !coverFailed) {
    lightboxImages.push({ url: coverSrc, caption: tText(project.title) });
  }
  for (const shot of validScreenshots) {
    if (!lightboxImages.some((item) => item.url === shot.url)) {
      lightboxImages.push({ url: shot.url, caption: shot.caption || tText(project?.title) });
    }
  }

  useEffect(() => {
    if (lightboxIndex === null) return;
    const total = lightboxImages.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (total > 1 && e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : isRtl ? (prev - 1 + total) % total : (prev + 1) % total
        );
      } else if (total > 1 && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : isRtl ? (prev + 1) % total : (prev - 1 + total) % total
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, lightboxImages.length, isRtl]);

  if (!project) {
    return <NotFoundPage />;
  }

  const githubHref = sanitizeHref(project.githubUrl);
  const demoHref = sanitizeHref(project.liveDemoUrl);
  const features = project.keyFeatures[locale] || project.keyFeatures.en;

  const safeSlide =
    validScreenshots.length > 0 ? ((activeSlide % validScreenshots.length) + validScreenshots.length) % validScreenshots.length : 0;
  const currentScreenshot = validScreenshots[safeSlide];

  const openLightboxByUrl = (url: string) => {
    const idx = lightboxImages.findIndex((item) => item.url === url);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const handlePrevSlide = () => {
    if (validScreenshots.length <= 1) return;
    setActiveSlide((prev) => (prev - 1 + validScreenshots.length) % validScreenshots.length);
  };

  const handleNextSlide = () => {
    if (validScreenshots.length <= 1) return;
    setActiveSlide((prev) => (prev + 1) % validScreenshots.length);
  };

  const projectUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/projects/${encodeURIComponent(project.slug)}`
      : `/projects/${encodeURIComponent(project.slug)}`;
  const shareText = `${tText(project.title)} — ABDO ASHOUR`;
  const linkedinShareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(projectUrl)}`;
  const twitterShareHref = `https://twitter.com/intent/tweet?url=${encodeURIComponent(projectUrl)}&text=${encodeURIComponent(shareText)}`;

  const handleCopyUrl = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(projectUrl);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = projectUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setCopyStatus(copied ? 'copied' : 'error');
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2500);
  };

  return (
    <main className="bg-slate-50 py-12 text-slate-900 transition-colors duration-200 sm:py-16 dark:bg-[#050914] dark:text-slate-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer dark:text-blue-400 dark:hover:text-blue-300"
        >
          {isRtl ? (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copy.projects.backToPortfolio}</span>
        </button>

        {/* Header */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono-tabular font-semibold text-blue-600 dark:text-blue-400">
              {project.numberLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{tText(project.category)}</span>
            <span aria-hidden="true">·</span>
            <span>{tText(project.stageLabel)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-5xl dark:text-white">
            {tText(project.title)}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {tText(project.fullDescription)}
          </p>

          {/* GitHub & Live Demo Links / Honest Placeholders */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {githubHref ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>{copy.projects.openGithub}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#0B1224] dark:text-slate-400">
                <FolderGit2 className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>{copy.projects.githubPlaceholder}</span>
              </span>
            )}

            {demoHref ? (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-600/30 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors dark:border-blue-500/40 dark:bg-[#0B1224] dark:text-blue-300 dark:hover:bg-[#111B33]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{copy.projects.openDemo}</span>
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#0B1224] dark:text-slate-400">
                <ExternalLink className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>{copy.projects.demoPlaceholder}</span>
              </span>
            )}
          </div>
        </header>

        {/* Large Cover Image */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1224] dark:border-slate-800">
          {coverSrc && !coverFailed ? (
            <button
              type="button"
              onClick={() => openLightboxByUrl(coverSrc)}
              aria-label={`${copy.projects.inspectImage}: ${tText(project.title)}`}
              className="group relative block w-full cursor-pointer text-start"
            >
              <img
                src={coverSrc}
                alt={tText(project.title)}
                referrerPolicy="no-referrer"
                onError={() => setCoverFailed(true)}
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span className="pointer-events-none absolute end-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.projects.inspectImage}</span>
              </span>
            </button>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center p-8 text-center">
              <Layers className="h-10 w-10 text-blue-400" aria-hidden="true" />
              <p className="mt-3 font-display text-xl font-bold text-white">
                {tText(project.title)}
              </p>
            </div>
          )}
        </div>

        {/* Problem & Solution Light Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8">
            <h2 className="font-display text-lg font-bold text-slate-950">
              {copy.projects.problemTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {tText(project.problemStatement)}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8">
            <h2 className="font-display text-lg font-bold text-slate-950">
              {copy.projects.solutionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {tText(project.proposedSolution)}
            </p>
          </div>
        </div>

        {/* Key Features & Stack */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8 lg:col-span-8">
            <h2 className="font-display text-lg font-bold text-slate-950">
              {copy.projects.featuresTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8 lg:col-span-4 dark:bg-slate-50">
            <h2 className="font-display text-lg font-bold text-slate-950">
              {copy.projects.stackTitle}
            </h2>
            <ul className="mt-4 space-y-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-display text-sm font-semibold text-slate-800 dark:bg-white"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              {tText(project.techStackNote)}
            </p>
          </div>
        </div>

        {/* Project Screenshots Gallery — Hybrid Deep Navy Frame */}
        <section className="mt-10 rounded-2xl border border-slate-800 bg-[#0B1224] p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-lg font-bold text-white">
                {copy.projects.screenshotsTitle}
              </h2>
              {validScreenshots.length > 0 && (
                <span className="font-mono-tabular rounded-md border border-slate-700 bg-[#050914] px-2 py-0.5 text-xs font-medium text-blue-300">
                  {validScreenshots.length}
                </span>
              )}
            </div>

            {validScreenshots.length > 1 && (
              <div
                role="group"
                aria-label={copy.projects.screenshotsTitle}
                className="inline-flex items-center rounded-lg border border-slate-800 bg-[#050914] p-1"
              >
                <button
                  type="button"
                  onClick={() => setGalleryLayout('carousel')}
                  aria-pressed={galleryLayout === 'carousel'}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    galleryLayout === 'carousel'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.projects.galleryViewCarousel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryLayout('grid')}
                  aria-pressed={galleryLayout === 'grid'}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    galleryLayout === 'grid'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.projects.galleryViewGrid}</span>
                </button>
              </div>
            )}
          </div>

          {validScreenshots.length === 0 ? (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#050914] p-5 text-sm text-slate-300">
              <ImageIcon className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>{copy.projects.noScreenshots}</span>
            </div>
          ) : validScreenshots.length === 1 ? (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => openLightboxByUrl(validScreenshots[0].url)}
                className="group relative block w-full overflow-hidden rounded-xl border border-slate-800 bg-[#050914] text-start cursor-pointer"
              >
                <img
                  src={validScreenshots[0].url}
                  alt={validScreenshots[0].caption || tText(project.title)}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                />
                {validScreenshots[0].caption && (
                  <p className="px-4 py-3 text-xs text-slate-300">
                    {validScreenshots[0].caption}
                  </p>
                )}
              </button>
            </div>
          ) : galleryLayout === 'carousel' && currentScreenshot ? (
            <div className="mt-5 space-y-4">
              {/* Active Carousel Slide */}
              <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#050914]">
                <button
                  type="button"
                  onClick={() => openLightboxByUrl(currentScreenshot.url)}
                  aria-label={`${copy.projects.inspectImage}: ${currentScreenshot.caption || tText(project.title)}`}
                  className="group block w-full cursor-pointer text-start"
                >
                  <img
                    src={currentScreenshot.url}
                    alt={currentScreenshot.caption || tText(project.title)}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="pointer-events-none absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.projects.inspectImage}</span>
                  </span>
                </button>

                {/* Previous / Next Overlay Controls */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label={copy.projects.previousImage}
                  className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-blue-600 cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label={copy.projects.nextImage}
                  className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-blue-600 cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>

                {/* Caption & Counter Bar */}
                <div className="flex items-center justify-between gap-4 border-t border-slate-800/80 bg-[#050914] px-4 py-3">
                  <p className="truncate text-xs text-slate-300">
                    {currentScreenshot.caption || tText(project.title)}
                  </p>
                  <span className="font-mono-tabular shrink-0 text-xs font-semibold text-blue-400">
                    {safeSlide + 1} / {validScreenshots.length}
                  </span>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="flex gap-3 overflow-x-auto pb-1">
                {validScreenshots.map((shot, idx) => {
                  const isActive = idx === safeSlide;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`${shot.caption || tText(project.title)} (${idx + 1})`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative w-28 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer sm:w-32 ${
                        isActive
                          ? 'border-blue-500 ring-2 ring-blue-500/40'
                          : 'border-slate-800 opacity-65 hover:opacity-100 hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={shot.url}
                        alt={shot.caption || tText(project.title)}
                        referrerPolicy="no-referrer"
                        className="aspect-video w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              className={`mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                validScreenshots.length >= 3 ? 'lg:grid-cols-3' : ''
              }`}
            >
              {validScreenshots.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => openLightboxByUrl(shot.url)}
                  className="group relative overflow-hidden rounded-xl border border-slate-800 bg-[#050914] text-start cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={shot.url}
                      alt={shot.caption || tText(project.title)}
                      referrerPolicy="no-referrer"
                      className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    <span className="font-mono-tabular absolute start-2.5 top-2.5 rounded-md border border-white/10 bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {shot.caption && (
                    <p className="px-4 py-2.5 text-xs text-slate-300">
                      {shot.caption}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}

          <p className="mt-5 text-xs text-slate-400">
            {copy.projects.stageNotice}
          </p>
        </section>

        {/* Share Section */}
        <section
          aria-labelledby="project-share-heading"
          className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 transition-colors duration-200 sm:p-8 dark:border-slate-800 dark:bg-[#0B1224] dark:text-slate-100"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <h2 id="project-share-heading" className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {copy.projects.shareTitle}
                </h2>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {copy.projects.shareSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyUrl}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  copyStatus === 'copied'
                    ? 'border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-[#050914] dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400'
                }`}
              >
                {copyStatus === 'copied' ? (
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copyStatus === 'copied' ? copy.projects.linkCopied : copy.projects.copyLink}</span>
              </button>

              <a
                href={linkedinShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0A66C2] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004182] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>{copy.projects.shareLinkedin}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={twitterShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>{copy.projects.shareTwitter}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {copyStatus === 'error' && (
            <p role="status" className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400">
              {copy.projects.copyFailed}
            </p>
          )}
        </section>
      </div>

      {/* Screenshot Lightbox */}
      {lightboxIndex !== null && lightboxImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-[#050914] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/90 text-white hover:bg-blue-600 cursor-pointer"
              aria-label={copy.certificates.closeViewer}
            >
              <X className="h-5 w-5" />
            </button>

            {lightboxImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + lightboxImages.length) % lightboxImages.length
                    )
                  }
                  aria-label={copy.projects.previousImage}
                  className="absolute start-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-white hover:bg-blue-600 cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % lightboxImages.length
                    )
                  }
                  aria-label={copy.projects.nextImage}
                  className="absolute end-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-white hover:bg-blue-600 cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </>
            )}

            <img
              src={lightboxImages[lightboxIndex].url}
              alt={lightboxImages[lightboxIndex].caption || tText(project.title)}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto rounded-xl object-contain"
            />

            <div className="flex items-center justify-between gap-4 px-3 py-2 text-xs text-slate-300">
              <span className="truncate">
                {lightboxImages[lightboxIndex].caption || tText(project.title)}
              </span>
              {lightboxImages.length > 1 && (
                <span className="font-mono-tabular shrink-0 font-semibold text-blue-400">
                  {lightboxIndex + 1} / {lightboxImages.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
