import { ArrowUp, CheckCircle2, FolderGit2, Linkedin, Mail, MapPin, Send, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import { sanitizeHref, usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

export function ContactAndFooter() {
  const { locale, portfolio, tText, navigate } = usePortfolio();
  const copy = getUiCopy(locale);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const linkedinHref = sanitizeHref(portfolio.profile.linkedinUrl);
  const githubHref = sanitizeHref(portfolio.profile.githubUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      subject.trim().length < 2 ||
      message.trim().length < 10
    ) {
      setStatusMessage({ type: 'error', text: copy.contact.errorMsg });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || copy.contact.errorMsg);
      }
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatusMessage({ type: 'success', text: copy.contact.successMsg });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : copy.contact.errorMsg,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="bg-white py-16 transition-colors duration-200 sm:py-24 dark:bg-[#080E20]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                  {copy.contact.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
                  {copy.contact.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {copy.contact.subtitle}
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-slate-200 pt-8 dark:border-slate-800">
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  className="flex items-center gap-3.5 text-sm text-slate-800 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-800 dark:bg-[#0B1224] dark:text-blue-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{copy.contact.emailLabel}</p>
                    <p className="font-medium break-all">{portfolio.profile.email}</p>
                  </div>
                </a>

                {linkedinHref && (
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-sm text-slate-800 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-800 dark:bg-[#0B1224] dark:text-blue-400">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{copy.contact.linkedinLabel}</p>
                      <p className="font-medium">Abdo Ashour</p>
                    </div>
                  </a>
                )}

                {githubHref ? (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-sm text-slate-800 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-800 dark:bg-[#0B1224] dark:text-blue-400">
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{copy.contact.githubLabel}</p>
                      <p className="font-medium">GitHub Profile</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3.5 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-[#0B1224] dark:text-slate-500">
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{copy.contact.githubLabel}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{copy.contact.githubPending}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3.5 text-sm text-slate-800 dark:text-slate-200">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-violet-600 dark:border-slate-800 dark:bg-[#0B1224] dark:text-violet-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{copy.contact.locationLabel}</p>
                    <p className="font-medium">{tText(portfolio.profile.location)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-900 sm:p-8 dark:bg-white"
              >
                <h3 className="font-display text-xl font-bold text-slate-950">
                  {copy.contact.formTitle}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      {copy.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.contact.namePlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      {copy.contact.emailInputLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.contact.emailPlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700">
                    {copy.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    minLength={2}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={copy.contact.subjectPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    {copy.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.contact.messagePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`mt-4 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-medium ${
                      statusMessage.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-rose-200 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {statusMessage.type === 'success' && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? copy.contact.sendingBtn : copy.contact.submitBtn}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-slate-100 py-8 text-xs text-slate-600 transition-colors duration-200 dark:border-slate-800 dark:bg-[#050914] dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p>{copy.footer.copyright}</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.footer.backToTop}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/owner')}
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.footer.ownerPortal}</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
