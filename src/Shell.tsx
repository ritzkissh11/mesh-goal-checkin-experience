import { useState, type ReactNode } from 'react';
import { ChevronRight, DoubleChevronLeft, SettingsGear, Home, Plus, Search, User } from './icons';
import meshLogo from './assets/mesh-logo.png';
import askMaven from './assets/ask-maven.png';
import profile from './assets/profile.png';

const products = ['Overview', 'Goals', 'Develop', '1:1', 'Reviews', 'Engagement', 'Initiatives'];
const settings = ['Notification', 'Calendar', 'Password Reset'];

export function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={`app ${collapsed ? 'nav-collapsed' : ''}`}>
      <nav className="rail" aria-label="Primary">
        <div className="rail-logo"><img src={meshLogo} width={40} height={40} alt="Mesh.ai" /></div>
        <button className="rail-btn"><Search />Search</button>
        <button className="rail-btn"><Home />Home</button>
        <button className="rail-btn active" aria-current="page"><User />Me</button>
        <div className="rail-spacer" />
        <button className="rail-btn rail-create"><Plus size={22} />Create</button>
        <button className="rail-maven" aria-label="Ask Maven">
          <img src={askMaven} width={52} height={50} alt="" />
        </button>
        <button className="rail-me" aria-label="Profile">
          <img src={profile} width={40} height={40} alt="" />
        </button>
      </nav>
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
      <main className="main">{children}</main>
    </div>
  );
}
