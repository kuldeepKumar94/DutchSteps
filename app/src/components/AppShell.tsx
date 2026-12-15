import type { ReactNode } from 'react';
import { NAVIGATION_ITEMS } from '../constants/app';
import type { View } from '../types';

interface Props {
  active: View;
  onNavigate: (page: View) => void;
  onExport: () => void;
  onImport: () => void;
  children: ReactNode;
}

export function AppShell({ active, onNavigate, onExport, onImport, children }: Props) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
          <button className="brand" onClick={() => onNavigate('today')} aria-label="Dutch Steps home">
          <span className="brand-mark">ds</span>
          <span><strong>Dutch Steps</strong><small>A learning workspace</small></span>
        </button>
        <p className="nav-label">YOUR SPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          {NAVIGATION_ITEMS.map(item => (
            <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)}>
              <span className="nav-icon" aria-hidden="true">{item.glyph}</span>{item.label}
              {active === item.id && <span className="nav-current" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="local-note"><span className="status-dot" /><span><strong>Private by default</strong><small>Your progress stays in this browser.</small></span></div>
          <button className="text-button" onClick={onExport}>↓ Export backup</button>
          <button className="text-button" onClick={onImport}>↑ Import backup</button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">ds</span><strong>Dutch Steps</strong></div>
          <div className="topbar-right"><span className="level-pill"><i /> B1 <span>→</span> B2 goal</span><span className="avatar">K</span></div>
        </header>
        <div className="content-wrap">{children}</div>
      </main>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {NAVIGATION_ITEMS.map(item => <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => onNavigate(item.id)}><span>{item.glyph}</span>{item.label}</button>)}
      </nav>
    </div>
  );
}
