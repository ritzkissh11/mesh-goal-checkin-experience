import { useEffect, useRef, useState } from 'react';
import { intentGroups } from './data';
import { ChevronDown, ChevronUp, Hierarchy, More, Search } from './icons';

export type Intent = string;

const allIntents = intentGroups.flatMap((g) => g.items);

export function PageHeader({
  intent,
  onIntent,
  compact,
}: {
  intent: Intent;
  onIntent: (id: Intent) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const label = allIntents.find((i) => i.id === intent)?.label ?? '';

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="card page-header">
      <div className="ph-top">
        <div className="ph-title" ref={ref}>
          <span>Goals:</span>
          <button className={`intent-trigger ${open ? 'open' : ''}`} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span>{label}</span>
            {open ? <ChevronUp /> : <ChevronDown />}
          </button>
          {open && (
            <div className="intent-menu" role="listbox" aria-label="What do you want to do?">
              {intentGroups.map((g) => (
                <div key={g.label}>
                  <h5>{g.label}</h5>
                  {g.items.map((it) => (
                    <button
                      key={it.id}
                      role="option"
                      aria-selected={it.id === intent}
                      className={`intent-item ${it.id === intent ? 'selected' : ''}`}
                      onClick={() => {
                        onIntent(it.id);
                        setOpen(false);
                      }}
                    >
                      {it.label}
                      {it.isDefault && <span className="default">Default</span>}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="icon-btn" aria-label="More options"><More /></button>
      </div>
      <div className="filters">
        {!compact && (
          <button className="icon-btn" style={{ padding: 4 }} aria-label="Search goals"><Search /></button>
        )}
        <button className="chip"><span className="k">Group by:</span> Goals <ChevronDown size={18} /></button>
        <button className="chip"><span className="k">Timeline:</span> 2024 Y <ChevronDown size={18} /></button>
        {!compact && (
          <button className="chip"><span className="k">Ownership:</span> Owner only <ChevronDown size={18} /></button>
        )}
        <span className="divider" />
        <button className="chip">
          <span className="k">Layout:</span>
          <Hierarchy style={{ margin: '0 4px' }} /> Hierarchical view <ChevronDown size={18} />
        </button>
      </div>
    </header>
  );
}
