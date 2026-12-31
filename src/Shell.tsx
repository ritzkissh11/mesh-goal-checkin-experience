import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronRight, CreatePlus, DoubleChevronLeft, SettingsGear, Home, Search, User } from './icons';
import meshLogo from './assets/mesh-logo.svg';
import askMaven from './assets/ask-maven.png';
import profile from './assets/profile.png';

const products = ['Overview', 'Goals', 'Develop', '1:1', 'Reviews', 'Engagement', 'Initiatives'];
const settings = ['Notification', 'Calendar', 'Password Reset'];
const roles = ['Individual', 'Manager', 'Admin'] as const;
export type Role = (typeof roles)[number];

function ProfileSwitcher({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return (
    <div className="rail-me-wrap" ref={ref}>
      <button
        className="rail-me"
        aria-label={`Profile, viewing as ${role}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <img src={profile} width={40} height={40} alt="" />
        <span className="role-tag">{role}</span>
      </button>
      {open && (
        <div className="role-menu" role="menu" aria-label="Switch role">
          <h5>View as</h5>
          {roles.map((r) => (
            <button
              key={r}
              role="menuitemradio"
              aria-checked={r === role}
              className={r === role ? 'selected' : ''}
              onClick={() => { setRole(r); setOpen(false); }}
            >
              {r}
              {r === role && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export type Page = 'home' | 'goals';

export function Shell({ children, page, onNavigate, role, onRole }: { children: ReactNode; page: Page; onNavigate: (p: Page) => void; role: Role; onRole: (r: Role) => void }) {
  const [collapsed, setCollapsed] = useState(false);
  const home = page === 'home';
  return (
    <div className={`app ${collapsed ? 'nav-collapsed' : ''} ${home ? 'is-home' : ''}`}>
      <nav className="rail" aria-label="Primary">
        <div className="rail-logo"><img src={meshLogo} width={25} height={24} alt="Mesh.ai" /></div>
        <button className="rail-btn"><Search />Search</button>
        <button className={`rail-btn ${home ? 'active' : ''}`} aria-current={home ? 'page' : undefined} onClick={() => onNavigate('home')}><Home />Home</button>
        <button className={`rail-btn ${!home ? 'active' : ''}`} aria-current={!home ? 'page' : undefined} onClick={() => onNavigate('goals')}><User />Me</button>
        <div className="rail-spacer" />
        <button className="rail-btn rail-create"><CreatePlus />Create</button>
        <button className="rail-maven" aria-label="Ask Maven">
          <img src={askMaven} width={52} height={50} alt="" />
        </button>
        <ProfileSwitcher role={role} setRole={onRole} />
      </nav>
      {!home && (<>
      <button
        className={`nav-toggle ${collapsed ? 'expand' : 'collapse'}`}
        aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
        aria-expanded={!collapsed}
        onClick={() => setCollapsed((c) => !c)}
      >
        <DoubleChevronLeft size={24} strokeWidth={2.2} />
      </button>
      <aside className="subnav" aria-label="Section" hidden={collapsed}>
        <h6>PRODUCTS</h6>
        {products.map((p) => (
          <a key={p} className={p === 'Goals' ? 'active' : ''}>{p}</a>
        ))}
        <hr />
        <h6>MY SETTINGS</h6>
        {settings.map((p) => (
          <a key={p}>{p}</a>
        ))}
        <hr />
        <span className="company"><SettingsGear />Go to Company Settings<ChevronRight size={14} /></span>
      </aside>
      </>)}
      <main className="main">{children}</main>
    </div>
  );
}
