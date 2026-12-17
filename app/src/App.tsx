import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { APP_ROUTES } from './constants/app';
import { RESOURCES } from './constants/resources';
import { Toast } from './components/Toast';
import { BaselinePage } from './pages/BaselinePage';
import { GrammarPage } from './pages/GrammarPage';
import { ProgressPage } from './pages/ProgressPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { TodayPage } from './pages/TodayPage';
import { useLearningStore } from './store/learningStore';
import type { AppData, View } from './types';

function LinkedInDialog({ onClose, notify }: { onClose: () => void; notify: (message: string) => void }) {
  const [draft, setDraft] = useState(() => {
    const hostedUrl = location.hostname === 'localhost' || location.hostname === '127.0.0.1' ? '[Add your deployed link]' : `${location.origin}${location.pathname}`;
    return `I built Dutch Steps, a Dutch learning companion for turning daily practice into progress from B1 toward B2.\n\nIt brings together a four-skill routine, a grammar map, Duolingo and Brulingua habit tracking, spaced recall, session notes, and contextual AI coach prompts. The AI workflow keeps me in control: the app prepares a prompt from my progress, and I choose what to share with an assistant.\n\nThe app is built with React, TypeScript, Vite, and Zustand. Progress stays in browser storage, and the app can be deployed as a static site.\n\nTry it: ${hostedUrl}\n\n#LanguageLearning #AI #Dutch`;
  });

  const copy = async () => {
    try { await navigator.clipboard.writeText(draft); notify('LinkedIn draft copied. Review it before publishing.'); }
    catch { notify('Select the draft text and copy it before publishing.'); }
  };

  return <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><section className="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title"><button className="modal-close" onClick={onClose} aria-label="Close">×</button><p className="eyebrow">YOUR PROJECT, YOUR STORY</p><h2 id="share-title">LinkedIn draft</h2><p className="subtle">Review or edit this before sharing. Dutch Steps will not post for you.</p><textarea value={draft} onChange={event => setDraft(event.target.value)} rows={14} /><div className="dialog-actions"><button className="button button-outline" onClick={copy}>Copy draft</button><a className="button button-primary" href={RESOURCES.linkedIn.feed} target="_blank" rel="noreferrer">Open LinkedIn ↗</a></div></section></div>;
}

export function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const importRef = useRef<HTMLInputElement>(null);
  const importData = useLearningStore(state => state.importData);
  const clearData = useLearningStore(state => state.clearData);
  const [toast, setToast] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const active = (Object.entries(APP_ROUTES).find(([, path]) => path === location.pathname)?.[0] ?? 'today') as View;

  const notify = (message: string) => setToast(message);
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('./sw.js').catch(() => undefined);
    }
  }, []);

  const exportProgress = () => {
    const state = useLearningStore.getState();
    const backup: AppData & { exportedAt: string } = {
      weeklyTarget: state.weeklyTarget,
      goalContext: state.goalContext,
      chapterStatus: state.chapterStatus,
      sessions: state.sessions,
      dailySkillLogs: state.dailySkillLogs,
      baseline: state.baseline,
      skillRatings: state.skillRatings,
      reviewCards: state.reviewCards,
      exportedAt: new Date().toISOString(),
    };
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
    link.href = url;
    link.download = `dutch-steps-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Backup downloaded. Keep it somewhere safe.');
  };

  const readBackup = async (file?: File) => {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const payload = parsed && typeof parsed === 'object' && 'state' in parsed ? (parsed as { state: unknown }).state : parsed;
      if (!payload || typeof payload !== 'object' || !Array.isArray((payload as AppData).sessions)) throw new Error('Invalid backup');
      importData(payload as AppData);
      notify('Backup imported. Your progress is restored.');
    } catch { notify('That file does not look like a Dutch Steps backup.'); }
  };

  const handleClear = () => {
    if (!window.confirm('Clear all Dutch Steps data saved in this browser? Export a backup first if you may want it later.')) return;
    clearData();
    notify('Saved data cleared.');
  };

  return <><AppShell active={active} onNavigate={page => navigate(APP_ROUTES[page])} onExport={exportProgress} onImport={() => importRef.current?.click()}>
    <Routes>
      <Route path={APP_ROUTES.today} element={<TodayPage notify={notify} onNavigate={page => navigate(APP_ROUTES[page])} />} />
      <Route path={APP_ROUTES.roadmap} element={<RoadmapPage />} />
      <Route path={APP_ROUTES.grammar} element={<GrammarPage />} />
      <Route path={APP_ROUTES.baseline} element={<BaselinePage notify={notify} />} />
      <Route path={APP_ROUTES.progress} element={<ProgressPage notify={notify} onLinkedInDraft={() => setShareOpen(true)} onClear={handleClear} onExport={exportProgress} onImport={() => importRef.current?.click()} />} />
      <Route path="*" element={<TodayPage notify={notify} onNavigate={page => navigate(APP_ROUTES[page])} />} />
    </Routes>
  </AppShell><input ref={importRef} className="visually-hidden" type="file" accept="application/json,.json" onChange={event => { void readBackup(event.target.files?.[0]); event.target.value = ''; }} /><Toast message={toast} />{shareOpen && <LinkedInDialog notify={notify} onClose={() => setShareOpen(false)} />}</>;
}
