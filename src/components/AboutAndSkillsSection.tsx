import {
  Braces,
  Code2,
  Cpu,
  Database,
  Layout,
  Palette,
  Server,
  Terminal,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

function SkillIcon({ iconKey }: { iconKey: string }) {
  const cls = 'h-4 w-4 text-blue-600 shrink-0';
  switch (iconKey) {
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'braces':
      return <Braces className={cls} aria-hidden="true" />;
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
}

export function AboutAndSkillsSection() {
  const { locale, portfolio, tText } = usePortfolio();
  const copy = getUiCopy(locale);
  const paragraphs = portfolio.profile.aboutParagraphs[locale] || portfolio.profile.aboutParagraphs.en;

  return (
    <>
      {/* ABOUT ME — Hybrid Contrast Editorial Showcase */}
      <section id="about" className="bg-white py-16 transition-colors duration-200 sm:py-24 dark:bg-[#080E20]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-900 sm:p-10 lg:p-12 dark:bg-white">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-blue-600">
                  {copy.about.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
                  {copy.about.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {tText(portfolio.profile.aboutLead)}
                </p>

                {/* Hybrid Deep Navy Accent Box in Light Mode / Crisp Slate in Dark Mode */}
                <div className="mt-8 rounded-xl border border-slate-800 bg-[#0B1224] p-5 text-white dark:border-slate-200 dark:bg-slate-50 dark:text-slate-900">
                  <p className="text-xs font-medium text-blue-300 dark:text-slate-500">
                    {copy.about.educationBadge}
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-white dark:text-slate-900">
                    {tText(portfolio.profile.faculty)}
                  </p>
                  <p className="mt-1 text-sm text-slate-300 dark:text-slate-600">
                    {tText(portfolio.profile.university)} · {tText(portfolio.profile.location)}
                  </p>
                  <p className="mt-2 font-mono-tabular text-xs font-medium text-blue-400 dark:text-blue-700">
                    {tText(portfolio.profile.academicStatus)} · {copy.education.graduationLabel}{' '}
                    {portfolio.profile.expectedGraduation}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-8 lg:col-span-7">
                <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
                  {portfolio.profile.aboutPillars.map((pillar, idx) => (
                    <div key={pillar.id} className="space-y-1.5">
                      <p className="font-mono-tabular text-xs font-semibold text-blue-600">
                        0{idx + 1}.
                      </p>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {tText(pillar.title)}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600">
                        {tText(pillar.description)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section id="skills" className="bg-slate-50 py-16 transition-colors duration-200 sm:py-24 dark:bg-[#050914]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {copy.skills.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              {copy.skills.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {copy.skills.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {portfolio.skillCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-slate-900"
              >
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {tText(category.title)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {tText(category.subtitle)}
                  </p>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {category.items.map((skill) => {
                    const level = skill.levelLabel ? tText(skill.levelLabel).trim() : '';
                    return (
                      <li
                        key={skill.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50">
                            <SkillIcon iconKey={skill.iconKey} />
                          </div>
                          <span className="font-display text-sm font-semibold text-slate-900">
                            {skill.name}
                          </span>
                        </div>
                        {level && (
                          <span className="text-xs font-medium text-slate-500">
                            {level}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
