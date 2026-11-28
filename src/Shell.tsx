import type React from 'react';
import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, Flower2, Moon, Sun, Sprout } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { load, save, APP_NAME } from './theme';

export type NavLink = { id: string; label: string; icon: LucideIcon };

export function Shell({ children, nav, active, onNavigate, brandIcon: BrandIcon, tip }: {
  children: React.ReactNode;
  nav: NavLink[];
  active: string;
  onNavigate: (id: string) => void;
  brandIcon: LucideIcon;
  tip: string;
}) {
  const [dark, setDark] = useState<boolean>(() => load('dark', false));
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    save('dark', dark);
  }, [dark]);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand" aria-label="StudyFlow home">
          <div className="brandmark"><BrandIcon size={21} strokeWidth={2.3} /></div>
          <div className="brand-text"><span>study<span className="brand-accent">flow</span></span><small>your cozy study nook</small></div>
        </div>
        <div className="nav-block">
          <p className="nav-caption">YOUR GARDEN PATH</p>
          <nav className="nav" aria-label="Main navigation">
            {nav.map(({ id, label, icon: Icon }) => (
              <button type="button" key={id} onClick={() => onNavigate(id)}
                className={'nav-btn ' + (active === id ? 'active' : '')} aria-current={active === id ? 'page' : undefined}>
                <Icon size={19} strokeWidth={1.9} /><span>{label}</span>
                {active === id && <span className="nav-active-dot" aria-hidden="true" />}
              </button>
            ))}
          </nav>
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-mini">
            <div className="mini-symbol"><Sprout size={21} /></div>
            <strong>You’re growing, lovely.</strong>
            <p>{tip}</p>
            <button type="button" onClick={() => onNavigate('assignments')}>See your tasks <ArrowUpRight size={14}/></button>
          </div>
          <div className="sidebar-signoff"><span className="status-dot" /> Made for little moments of wonder.</div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="slash">/</span><strong>{nav.find(n => n.id === active)?.label || 'Overview'}</strong></div>
          <div className="top-actions">
            <span className="top-date"><CalendarDays size={15}/>{today}</span>
            <button type="button" className="icon-btn" onClick={() => setDark(v => !v)} title={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <span className="avatar" title="Your little study nook"><Flower2 size={17}/></span>
          </div>
        </header>
        {children}
        <footer className="footer-note">{APP_NAME} · Made for the little things · Your data is saved in this browser</footer>
      </main>
    </div>
  );
}

export function Metric({label, value, foot, icon: Icon, tone = 'lavender'}: {
  label: string; value: string | number; foot: string; icon: LucideIcon;
  tone?: 'lavender' | 'peach' | 'mint' | 'blue';
}) {
  return <div className={'metric tone-' + tone}>
    <div className="metric-top"><span className="metric-label">{label}</span><span className="metric-icon"><Icon size={18} strokeWidth={2}/></span></div>
    <div className="metric-number">{value}</div><div className="metric-foot">{foot}</div>
  </div>;
}

export function Modal({title, onClose, children}: {title: string; onClose: () => void; children: React.ReactNode}) {
  return <div className="form-modal" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }} role="presentation">
    <section role="dialog" aria-modal="true" aria-label={title} className="modal-card">
      <div className="modal-head"><div><p className="eyebrow">LET’S PLANT A NEW TASK</p><h2>{title}</h2></div><button className="modal-close" onClick={onClose} aria-label="Close form">✕</button></div>
      {children}
    </section>
  </div>;
}
