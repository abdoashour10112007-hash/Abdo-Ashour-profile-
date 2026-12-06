import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Inbox,
  KeyRound,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { sanitizeHref, usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';
import type {
  AchievementItem,
  CertificateItem,
  ContactMessage,
  PortfolioData,
  ProjectItem,
  TimelineItem,
} from '../types/portfolio';

type OwnerTab = 'profile' | 'projects' | 'skills' | 'achievements' | 'certificates' | 'messages';

export function OwnerDashboard() {
  const { locale, portfolio, authToken, setAuthToken, savePortfolioToServer, refreshPortfolio, navigate } =
    usePortfolio();
  const copy = getUiCopy(locale);

  const [claimed, setClaimed] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<OwnerTab>('profile');
  const [draft, setDraft] = useState<PortfolioData>(portfolio);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    setDraft(portfolio);
  }, [portfolio]);

  const checkStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/status', {
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      });
      if (res.ok) {
        const data = (await res.json()) as { claimed: boolean; authenticated: boolean };
        setClaimed(data.claimed);
        if (!data.authenticated && authToken) {
          setAuthToken(null);
        }
      }
    } catch {
      setClaimed(true);
    }
  }, [authToken, setAuthToken]);

  useEffect(() => {
    void checkStatus();
  }, [checkStatus]);

  const loadMessages = useCallback(async () => {
    if (!authToken) return;
    const res = await fetch('/api/owner/messages', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setMessages((await res.json()) as ContactMessage[]);
    }
  }, [authToken]);

  useEffect(() => {
    if (authToken) {
      void loadMessages();
    }
  }, [authToken, loadMessages]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  };

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Could not claim owner access.');
      }
      setAuthToken(data.token);
      setClaimed(true);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Claim failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Invalid password.');
      }
      setAuthToken(data.token);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const uploadImageFile = async (file: File): Promise<string> => {
    if (!authToken) throw new Error('Authentication required');
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/owner/upload/image', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: formData,
    });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      throw new Error(data.error || 'Upload failed.');
    }
    return data.url;
  };

  const handleCvUpload = async (file: File) => {
    if (!authToken) return;
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/owner/upload/cv', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
      body: formData,
    });
    const data = (await res.json()) as { cvPdfUrl?: string; cvFileName?: string; error?: string };
    if (!res.ok || !data.cvPdfUrl) {
      showToast(data.error || 'CV upload failed.');
      return;
    }
    setDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        cvPdfUrl: data.cvPdfUrl!,
        cvFileName: data.cvFileName || 'Abdo_Ashour_CV.pdf',
      },
    }));
    await refreshPortfolio();
    showToast('CV PDF uploaded and active for public download.');
  };

  const handleSaveDraft = async (nextDraft?: PortfolioData) => {
    setSaving(true);
    try {
      const saved = await savePortfolioToServer(nextDraft || draft);
      setDraft(saved);
      showToast(copy.owner.savedToast);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error saving changes.');
    } finally {
      setSaving(false);
    }
  };

  if (claimed === null) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 p-6 text-slate-600 dark:bg-[#050914] dark:text-slate-300">
        <p className="text-sm">Verifying owner access...</p>
      </main>
    );
  }

  // Unauthenticated Gate (Claim or Login)
  if (!authToken) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-4 py-16 dark:bg-[#050914]">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-slate-900 sm:p-9">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.owner.backToSite}</span>
          </button>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-slate-950">
                {claimed ? copy.owner.loginHeading : copy.owner.claimHeading}
              </h1>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {claimed ? copy.owner.loginDesc : copy.owner.claimDesc}
          </p>

          <form onSubmit={claimed ? handleLogin : handleClaim} className="mt-6 space-y-4">
            <div>
              <label htmlFor="owner-pass" className="block text-xs font-semibold text-slate-700">
                {copy.owner.passwordLabel}
              </label>
              <input
                id="owner-pass"
                type="password"
                required
                minLength={claimed ? 1 : 8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            {!claimed && (
              <div>
                <label htmlFor="owner-pass-confirm" className="block text-xs font-semibold text-slate-700">
                  {copy.owner.confirmPasswordLabel}
                </label>
                <input
                  id="owner-pass-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            )}

            {authError && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full min-h-11 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {claimed ? copy.owner.loginBtn : copy.owner.claimBtn}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 text-slate-900 transition-colors duration-200 dark:bg-[#050914] dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Studio Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
              {copy.owner.title}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{copy.owner.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {copy.owner.backToSite}
            </button>
            <button
              type="button"
              onClick={() => void handleSaveDraft()}
              disabled={saving}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{saving ? copy.owner.saving : copy.owner.saveBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthToken(null)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 cursor-pointer dark:border-slate-800 dark:bg-transparent dark:text-slate-300 dark:hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.owner.logoutBtn}</span>
            </button>
          </div>
        </div>

        {toast && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
          {(['profile', 'projects', 'skills', 'achievements', 'certificates', 'messages'] as OwnerTab[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-10 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-transparent dark:bg-[#0B1224] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {copy.owner.tabs[tab]}
                {tab === 'messages' && messages.filter((m) => !m.read).length > 0 && (
                  <span className="ms-1.5 font-mono-tabular">
                    ({messages.filter((m) => !m.read).length})
                  </span>
                )}
              </button>
            )
          )}
        </div>

        {/* Tab Content Panel (Crisp Light Form Surface) */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8">
          {/* PROFILE & CV TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Portrait Upload */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="font-display text-sm font-bold text-slate-950">
                    Profile Portrait Photo
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Upload your real portrait photo (PNG, JPEG, or WebP, max 6MB).
                  </p>
                  {sanitizeHref(draft.profile.portraitUrl) && (
                    <img
                      src={sanitizeHref(draft.profile.portraitUrl)}
                      alt="Current portrait"
                      className="mt-3 h-28 w-28 rounded-xl border border-slate-200 object-cover"
                    />
                  )}
                  <label className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Upload Portrait</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const url = await uploadImageFile(file);
                          const updated = {
                            ...draft,
                            profile: { ...draft.profile, portraitUrl: url },
                          };
                          setDraft(updated);
                          await handleSaveDraft(updated);
                        } catch (err) {
                          showToast(err instanceof Error ? err.message : 'Upload failed');
                        }
                      }}
                    />
                  </label>
                </div>

                {/* CV PDF Upload */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="font-display text-sm font-bold text-slate-950">
                    CV PDF Document
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {draft.profile.cvPdfUrl
                      ? `Active file: ${draft.profile.cvFileName || 'CV.pdf'}`
                      : 'No PDF uploaded yet. Visitors will see Download CV once uploaded.'}
                  </p>
                  <label className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Upload CV (PDF)</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleCvUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name (EN)</label>
                  <input
                    type="text"
                    value={draft.profile.fullName.en}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          fullName: { ...draft.profile.fullName, en: e.target.value },
                        },
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name (AR)</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={draft.profile.fullName.ar}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          fullName: { ...draft.profile.fullName, ar: e.target.value },
                        },
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    value={draft.profile.email}
                    onChange={(e) =>
                      setDraft({ ...draft, profile: { ...draft.profile, email: e.target.value } })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">LinkedIn URL</label>
                  <input
                    type="url"
                    value={draft.profile.linkedinUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, linkedinUrl: e.target.value },
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">GitHub URL</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={draft.profile.githubUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, githubUrl: e.target.value },
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Availability Text (EN)
                  </label>
                  <input
                    type="text"
                    value={draft.profile.availabilityIndicator.en}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          availabilityIndicator: {
                            ...draft.profile.availabilityIndicator,
                            en: e.target.value,
                          },
                        },
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Hero Introduction (EN)</label>
                <textarea
                  rows={3}
                  value={draft.profile.heroIntro.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroIntro: { ...draft.profile.heroIntro, en: e.target.value },
                      },
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Hero Introduction (AR)</label>
                <textarea
                  rows={3}
                  dir="rtl"
                  value={draft.profile.heroIntro.ar}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: {
                        ...draft.profile,
                        heroIntro: { ...draft.profile.heroIntro, ar: e.target.value },
                      },
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold">Manage Projects</h2>
                <button
                  type="button"
                  onClick={() => {
                    const idx = draft.projects.length + 1;
                    const newProj: ProjectItem = {
                      id: `proj-${Date.now()}`,
                      slug: `project-${Date.now()}`,
                      numberLabel: `0${idx}`,
                      title: { en: 'New Project', ar: 'مشروع جديد' },
                      category: { en: 'Software Development', ar: 'تطوير البرمجيات' },
                      stageLabel: { en: 'Concept Stage', ar: 'مرحلة المفهوم' },
                      year: '2025',
                      shortDescription: { en: 'Project summary.', ar: 'ملخص المشروع.' },
                      fullDescription: { en: 'Detailed overview.', ar: 'وصف تفصيلي.' },
                      problemStatement: { en: 'Problem statement.', ar: 'توصيف المشكلة.' },
                      proposedSolution: { en: 'Proposed solution.', ar: 'الحل المقترح.' },
                      keyFeatures: { en: ['Core feature'], ar: ['ميزة أساسية'] },
                      techStack: ['JavaScript'],
                      techStackNote: { en: 'Verified stack.', ar: 'الحزمة التقنية.' },
                      coverImage: '',
                      screenshots: [],
                      githubUrl: '',
                      liveDemoUrl: '',
                    };
                    setDraft({ ...draft, projects: [...draft.projects, newProj] });
                  }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </div>

              {draft.projects.map((proj, pIdx) => (
                <div key={proj.id} className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-sm font-bold text-slate-950">
                      {proj.numberLabel} · {proj.title.en}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          projects: draft.projects.filter((p) => p.id !== proj.id),
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Title (EN)"
                      value={proj.title.en}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[pIdx] = { ...proj, title: { ...proj.title, en: e.target.value } };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      dir="rtl"
                      placeholder="Title (AR)"
                      value={proj.title.ar}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[pIdx] = { ...proj, title: { ...proj.title, ar: e.target.value } };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="url"
                      placeholder="GitHub URL (optional)"
                      value={proj.githubUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[pIdx] = { ...proj, githubUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="url"
                      placeholder="Live Demo URL (optional)"
                      value={proj.liveDemoUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[pIdx] = { ...proj, liveDemoUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Short Description (EN)"
                    value={proj.shortDescription.en}
                    onChange={(e) => {
                      const next = [...draft.projects];
                      next[pIdx] = {
                        ...proj,
                        shortDescription: { ...proj.shortDescription, en: e.target.value },
                      };
                      setDraft({ ...draft, projects: next });
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-500">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Replace Cover Image</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await uploadImageFile(file);
                          const next = [...draft.projects];
                          next[pIdx] = { ...proj, coverImage: url };
                          setDraft({ ...draft, projects: next });
                          showToast('Cover uploaded. Click Save Changes to persist.');
                        }}
                      />
                    </label>

                    <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-500">
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Upload Screenshot ({proj.screenshots.length})</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await uploadImageFile(file);
                          const next = [...draft.projects];
                          next[pIdx] = {
                            ...proj,
                            screenshots: [
                              ...proj.screenshots,
                              { id: `shot-${Date.now()}`, url, caption: { en: proj.title.en, ar: proj.title.ar } },
                            ],
                          };
                          setDraft({ ...draft, projects: next });
                          showToast('Screenshot attached. Click Save Changes to persist.');
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <h2 className="font-display text-lg font-bold">Manage Technical Skills</h2>
              {draft.skillCategories.map((cat, cIdx) => (
                <div key={cat.id} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-bold">{cat.title.en}</p>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...draft.skillCategories];
                        next[cIdx] = {
                          ...cat,
                          items: [
                            ...cat.items,
                            { id: `skill-${Date.now()}`, name: 'New Skill', iconKey: 'code' },
                          ],
                        };
                        setDraft({ ...draft, skillCategories: next });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add Skill</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {cat.items.map((item, sIdx) => (
                      <div key={item.id} className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => {
                            const next = [...draft.skillCategories];
                            const nextItems = [...cat.items];
                            nextItems[sIdx] = { ...item, name: e.target.value };
                            next[cIdx] = { ...cat, items: nextItems };
                            setDraft({ ...draft, skillCategories: next });
                          }}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Optional level (leave blank if none)"
                          value={item.levelLabel?.en || ''}
                          onChange={(e) => {
                            const next = [...draft.skillCategories];
                            const nextItems = [...cat.items];
                            nextItems[sIdx] = {
                              ...item,
                              levelLabel: { en: e.target.value, ar: e.target.value },
                            };
                            next[cIdx] = { ...cat, items: nextItems };
                            setDraft({ ...draft, skillCategories: next });
                          }}
                          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...draft.skillCategories];
                            next[cIdx] = {
                              ...cat,
                              items: cat.items.filter((i) => i.id !== item.id),
                            };
                            setDraft({ ...draft, skillCategories: next });
                          }}
                          className="p-2 text-rose-600 hover:text-rose-700 cursor-pointer"
                          aria-label="Remove skill"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ACHIEVEMENTS & TIMELINE TAB */}
          {activeTab === 'achievements' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold">Achievements</h2>
                  <button
                    type="button"
                    onClick={() => {
                      const nextAch: AchievementItem = {
                        id: `ach-${Date.now()}`,
                        title: { en: 'New Achievement', ar: 'إنجاز جديد' },
                        organization: { en: 'Organization', ar: 'الجهة' },
                        year: '2025',
                        teamOrScope: { en: 'Recognition scope', ar: 'نطاق الإنجاز' },
                        description: { en: 'Description', ar: 'الوصف' },
                        category: 'competition',
                      };
                      setDraft({ ...draft, achievements: [...draft.achievements, nextAch] });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Achievement</span>
                  </button>
                </div>
                {draft.achievements.map((ach, idx) => (
                  <div key={ach.id} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={ach.title.en}
                        onChange={(e) => {
                          const next = [...draft.achievements];
                          next[idx] = { ...ach, title: { ...ach.title, en: e.target.value } };
                          setDraft({ ...draft, achievements: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={ach.year}
                        onChange={(e) => {
                          const next = [...draft.achievements];
                          next[idx] = { ...ach, year: e.target.value };
                          setDraft({ ...draft, achievements: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={ach.description.en}
                      onChange={(e) => {
                        const next = [...draft.achievements];
                        next[idx] = {
                          ...ach,
                          description: { ...ach.description, en: e.target.value },
                        };
                        setDraft({ ...draft, achievements: next });
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold">Teaching & Experience Timeline</h2>
                  <button
                    type="button"
                    onClick={() => {
                      const nextTl: TimelineItem = {
                        id: `tl-${Date.now()}`,
                        role: { en: 'New Role', ar: 'دور جديد' },
                        organization: { en: 'Organization', ar: 'الجهة' },
                        location: { en: 'Luxor, Egypt', ar: 'الأقصر، مصر' },
                        period: { en: '2025', ar: '2025' },
                        entryType: 'training',
                        summary: { en: 'Role summary.', ar: 'ملخص الدور.' },
                        highlights: { en: [], ar: [] },
                      };
                      setDraft({ ...draft, timeline: [...draft.timeline, nextTl] });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Entry</span>
                  </button>
                </div>
                {draft.timeline.map((item, idx) => (
                  <div key={item.id} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={item.role.en}
                        onChange={(e) => {
                          const next = [...draft.timeline];
                          next[idx] = { ...item, role: { ...item.role, en: e.target.value } };
                          setDraft({ ...draft, timeline: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={item.organization.en}
                        onChange={(e) => {
                          const next = [...draft.timeline];
                          next[idx] = {
                            ...item,
                            organization: { ...item.organization, en: e.target.value },
                          };
                          setDraft({ ...draft, timeline: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <select
                        value={item.entryType}
                        onChange={(e) => {
                          const next = [...draft.timeline];
                          next[idx] = {
                            ...item,
                            entryType: e.target.value as TimelineItem['entryType'],
                          };
                          setDraft({ ...draft, timeline: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      >
                        <option value="training">Training</option>
                        <option value="volunteering">Volunteering</option>
                        <option value="academic">Academic</option>
                        <option value="employment">Employment</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATES TAB */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold">Manage Certificates</h2>
                <button
                  type="button"
                  onClick={() => {
                    const nextCert: CertificateItem = {
                      id: `cert-${Date.now()}`,
                      title: { en: 'New Certificate', ar: 'شهادة جديدة' },
                      issuer: { en: 'Issuing Organization', ar: 'الجهة المانحة' },
                      category: { en: 'Competitions', ar: 'المسابقات' },
                      issueDate: '2025',
                      imageUrl: '',
                      isEditablePlaceholder: true,
                      notes: { en: '', ar: '' },
                    };
                    setDraft({ ...draft, certificates: [...draft.certificates, nextCert] });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Certificate</span>
                </button>
              </div>

              {draft.certificates.map((cert, idx) => (
                <div key={cert.id} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-bold">{cert.title.en}</p>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          certificates: draft.certificates.filter((c) => c.id !== cert.id),
                        })
                      }
                      className="text-xs font-semibold text-rose-600 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Title (EN)"
                      value={cert.title.en}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, title: { ...cert.title, en: e.target.value } };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Issuer (EN)"
                      value={cert.issuer.en}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, issuer: { ...cert.issuer, en: e.target.value } };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Issue Date"
                      value={cert.issueDate}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, issueDate: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-500">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{cert.imageUrl ? 'Replace Certificate Image' : 'Upload Certificate Image'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await uploadImageFile(file);
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, imageUrl: url, isEditablePlaceholder: false };
                        setDraft({ ...draft, certificates: next });
                        showToast('Certificate image uploaded. Click Save Changes to publish.');
                      }}
                    />
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* CONTACT INBOX TAB */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold">Visitor Contact Messages</h2>
              {messages.length === 0 ? (
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
                  <Inbox className="h-5 w-5 text-slate-400" aria-hidden="true" />
                  <span>No messages received yet.</span>
                </div>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-5 ${
                      m.read ? 'border-slate-200 bg-white' : 'border-blue-200 bg-blue-50/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-sm font-bold text-slate-950">{m.subject}</p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {m.name} · {m.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/owner/messages/${m.id}/read`, {
                              method: 'PATCH',
                              headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${authToken}`,
                              },
                              body: JSON.stringify({ read: !m.read }),
                            });
                            await loadMessages();
                          }}
                          className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 cursor-pointer"
                        >
                          {m.read ? 'Mark Unread' : 'Mark Read'}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/owner/messages/${m.id}`, {
                              method: 'DELETE',
                              headers: { Authorization: `Bearer ${authToken}` },
                            });
                            await loadMessages();
                          }}
                          className="rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{m.message}</p>
                    <p className="mt-2 font-mono-tabular text-[11px] text-slate-400">
                      {new Date(m.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
