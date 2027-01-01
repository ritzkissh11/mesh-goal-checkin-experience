import { useEffect, useRef, useState, type ReactNode } from 'react';
import { people } from './data';
import {
  Building, ChevronDown, CircleChevron, Close, Flag, Info, ObjectiveIcon,
  Pencil, Plus, SaveIcon, User, Users,
} from './icons';
import { Avatar } from './shared';
import { MavenAssist, type AssistMode, type AssistResult } from './MavenAssist';
import type { CreateKind } from './AddNewMenu';
import owl from './assets/maven-owl.png';

export interface NewGoalInput {
  kind: CreateKind;
  title: string;
  parent: string;
  period: string;
  start: number;
  target: number;
  unit: string;
  metric?: string;
}

const QUARTERS = ['2023 Q1', '2023 Q2', '2023 Q3', '2023 Q4', '2024 Q1', '2024 Q2'];
const MEASURES = ['Currency ($)', 'Number (#)', 'Percentage (%)'];
const unitFor = (m: string) => (m.startsWith('Currency') ? '$' : m.startsWith('Percentage') ? '%' : '#');

/** Shared modal frame: overlay, close button, a 600px panel that widens when Maven opens. */
function CreateFrame({
  onClose,
  maven,
  children,
  label,
}: {
  onClose: () => void;
  maven: ReactNode | null;
  children: ReactNode;
  label: string;
}) {
  const hasMaven = !!maven;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !hasMaven) onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, hasMaven]);
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className={`cf ${hasMaven ? 'with-maven' : ''}`} role="dialog" aria-modal="true" aria-label={label}>
        <button className="drawer-close" aria-label="Close" onClick={onClose}><Close size={16} /></button>
        <div className={`cf-main ${hasMaven ? 'dimmed' : ''}`} {...(hasMaven ? { inert: '' } : {})}>{children}</div>
        {maven}
      </div>
    </>
  );
}

function OwlButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="owl-btn" aria-label={label} data-tip={label} onClick={onClick}>
      <img src={owl} width={18} height={17} alt="" />
    </button>
  );
}

function SaveSplit({ disabled, onSave }: { disabled: boolean; onSave: () => void }) {
  return (
    <span className="btn-split">
      <button className="btn btn-primary btn-lg" disabled={disabled} onClick={onSave}><SaveIcon /> Save &amp; Exit</button>
      <button className="btn btn-primary btn-lg" disabled={disabled} aria-label="More save options"><ChevronDown size={16} /></button>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Goal (key result) — Figma section 4122:120744 "Add Goals"           */
/* ------------------------------------------------------------------ */

export function CreateGoal({
  parents,
  onClose,
  onSave,
}: {
  parents: string[];
  onClose: () => void;
  onSave: (g: NewGoalInput) => void;
}) {
  const [parent, setParent] = useState(parents[0] ?? 'Build the best engineering team');
  const [period, setPeriod] = useState('2023 Q1');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState<string | null>(null);
  const [trackOpen, setTrackOpen] = useState(false);
  const [via, setVia] = useState<'mesh' | 'third'>('mesh');
  const [type, setType] = useState('Dependent');
  const [fn, setFn] = useState('Sales');
  const [metric, setMetric] = useState('');
  const [measured, setMeasured] = useState('Currency ($)');
  const [start, setStart] = useState('');
  const [target, setTarget] = useState('');
  const [addlOpen, setAddlOpen] = useState(false);
  const [visibility, setVisibility] = useState('Public');
  const [maven, setMaven] = useState<AssistMode | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => { titleRef.current?.focus(); }, []);

  const apply = (r: AssistResult) => {
    if (r.mode === 'tracking') {
      setTrackOpen(true);
      setVia('mesh');
      setMetric(r.tracking.metric);
      setMeasured(r.tracking.measuredWith);
      setStart(String(r.tracking.start));
      setTarget(String(r.tracking.target));
    } else {
      setTitle(r.title);
    }
    setMaven(null);
  };

  const save = () =>
    onSave({
      kind: 'goal',
      title: title.trim(),
      parent,
      period,
      start: Number(start) || 0,
      target: Number(target) || 100,
      unit: unitFor(measured),
      metric: metric.trim() || undefined,
    });

  return (
    <CreateFrame
      label="Add Goal"
      onClose={onClose}
      maven={maven && <MavenAssist key={maven} mode={maven} parent={parent} onUse={apply} onCancel={() => setMaven(null)} />}
    >
      <div className="cf-panel">
        <header className="cf-head"><h3>Add Goal</h3></header>
        <div className="cf-scroll">
          <section className="cf-sec">
            <h4>Alignment</h4>
            <div className="cf-row">
              <label className="cf-field grow">
                <span className="cf-label">What strategic goal does this key result align to?</span>
                <span className="cf-select dashed">
                  <ObjectiveIcon size={16} className="purple" />
                  <select value={parent} onChange={(e) => setParent(e.target.value)}>
                    {parents.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </span>
              </label>
              <label className="cf-field w120">
                <span className="cf-label">Timeline</span>
                <span className="cf-select dashed">
                  <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                    {QUARTERS.map((q) => <option key={q}>{q}</option>)}
                  </select>
                </span>
              </label>
            </div>
          </section>

          <section className="cf-sec">
            <h4>Title</h4>
            <label className="cf-field">
              <span className="cf-label">A short title that states a measurable outcome</span>
              <span className="cf-input solid">
                <input
                  ref={titleRef}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder='Add relevant & measurable goal, i.e "Increase website traffic by 25%"'
                />
                <OwlButton label="Help me write" onClick={() => setMaven('title')} />
              </span>
            </label>

            {desc === null ? (
              <button className="cf-link" onClick={() => setDesc('')}><Plus size={16} /> Add Description</button>
            ) : (
              <label className="cf-field">
                <span className="cf-label">Description</span>
                <textarea className="cf-textarea" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Add more context for this goal" autoFocus />
              </label>
            )}

            <div className="cf-collapse">
              <div className="cf-collapse-head">
                <button aria-expanded={trackOpen} onClick={() => setTrackOpen((o) => !o)}>
                  <CircleChevron open={trackOpen} /> Tracking
                </button>
                <span className="cf-info" title="How progress on this goal is measured"><Info /></span>
                <OwlButton label="Help me measure" onClick={() => setMaven('tracking')} />
              </div>
              {trackOpen && (
                <div className="cf-collapse-body">
                  <span className="cf-label">Tracking Type</span>
                  <div className="cf-radios" role="radiogroup" aria-label="Tracking type">
                    <label><input type="radio" checked={via === 'mesh'} onChange={() => setVia('mesh')} /> Via Mesh</label>
                    <label><input type="radio" checked={via === 'third'} onChange={() => setVia('third')} /> Via Third party integrations</label>
                  </div>
                  {via === 'mesh' ? (
                    <div className="cf-grid">
                      <label className="cf-field"><span className="cf-label">Type</span>
                        <span className="cf-select solid"><select value={type} onChange={(e) => setType(e.target.value)}><option>Dependent</option><option>Independent</option></select></span>
                      </label>
                      <label className="cf-field"><span className="cf-label">Function</span>
                        <span className="cf-select solid"><select value={fn} onChange={(e) => setFn(e.target.value)}><option>Sales</option><option>Sum</option><option>Average</option><option>Engineering</option><option>Marketing</option><option>People</option></select></span>
                      </label>
                      <label className="cf-field"><span className="cf-label">Metric Name</span>
                        <span className="cf-input solid"><input value={metric} onChange={(e) => setMetric(e.target.value)} placeholder="Enter name here" /></span>
                      </label>
                      <label className="cf-field"><span className="cf-label">Measured with</span>
                        <span className="cf-select solid"><select value={measured} onChange={(e) => setMeasured(e.target.value)}>{MEASURES.map((m) => <option key={m}>{m}</option>)}</select></span>
                      </label>
                      <label className="cf-field"><span className="cf-label">Starting Value</span>
                        <span className="cf-input solid"><input inputMode="decimal" value={start} onChange={(e) => setStart(e.target.value.replace(/[^\d.]/g, ''))} placeholder="Enter value here" /></span>
                      </label>
                      <label className="cf-field"><span className="cf-label">Target Value</span>
                        <span className="cf-input solid"><input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^\d.]/g, ''))} placeholder="Enter value here" /></span>
                      </label>
                    </div>
                  ) : (
                    <p className="cf-note">Connect Salesforce, Jira or HubSpot from Company Settings to track this goal automatically.</p>
                  )}
                </div>
              )}
            </div>

            <div className="cf-collapse">
              <div className="cf-collapse-head">
                <button aria-expanded={addlOpen} onClick={() => setAddlOpen((o) => !o)}>
                  <CircleChevron open={addlOpen} /> Add Additional Info
                </button>
              </div>
              {addlOpen && (
                <div className="cf-collapse-body">
                  <div className="cf-grid">
                    <label className="cf-field"><span className="cf-label">Owner</span>
                      <span className="cf-static"><Avatar p={people.me} size={20} /> {people.me.name}</span>
                    </label>
                    <label className="cf-field"><span className="cf-label">Visibility</span>
                      <span className="cf-select solid"><select value={visibility} onChange={(e) => setVisibility(e.target.value)}><option>Public</option><option>My team</option><option>Private</option></select></span>
                    </label>
                  </div>
                  <button className="cf-link"><Plus size={16} /> Add Tag</button>
                </div>
              )}
            </div>
          </section>
        </div>
        <footer className="cf-foot">
          <button className="btn link-btn" onClick={onClose}>Cancel</button>
          <SaveSplit disabled={!title.trim()} onSave={save} />
        </footer>
      </div>
    </CreateFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Objective — Figma 315:73396                                          */
/* ------------------------------------------------------------------ */

export interface NewKeyResult { title: string; start: number; target: number; unit: string }

const LEVELS = [
  { id: 'Company', icon: <Building size={16} /> },
  { id: 'Team', icon: <Users size={16} /> },
  { id: 'Individual', icon: <User size={16} /> },
] as const;
const OWNERS = [people.me.name, 'Jasper Daniels', 'Jade Nunez'];
const SUPPORTS = ['Deliver a must-have product', 'Grow revenue through product-led expansion', 'Become the most reliable platform'];
const krRange = (k: NewKeyResult) => {
  const f = (n: number) => (k.unit === '%' ? `${n}%` : k.unit === '$' ? `$${n.toLocaleString()}` : n.toLocaleString());
  return `${f(k.start)} to ${f(k.target)}`;
};
const Clock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);

function KeyResultEditor({ value, onDone, onCancel, onRemove }: {
  value: NewKeyResult;
  onDone: (k: NewKeyResult) => void;
  onCancel: () => void;
  onRemove?: () => void;
}) {
  const [title, setTitle] = useState(value.title);
  const [start, setStart] = useState(value.title ? String(value.start) : '');
  const [target, setTarget] = useState(value.title ? String(value.target) : '');
  const [unit, setUnit] = useState(value.unit);
  const ok = title.trim().length > 0;
  const done = () => ok && onDone({ title: title.trim(), start: Number(start) || 0, target: Number(target) || 100, unit });
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') done();
    if (e.key === 'Escape') { e.stopPropagation(); onCancel(); }
  };
  return (
    <li className="okr-item editing" onKeyDown={keys}>
      <Flag size={16} className="okr-flag" />
      <div className="okr-edit">
        <span className="cf-input solid"><input autoFocus aria-label="Key result title" placeholder="e.g. Hire 10 capable engineers" value={title} onChange={(e) => setTitle(e.target.value)} /></span>
        <div className="okr-edit-row">
          <span className="cf-input solid"><input inputMode="decimal" aria-label="Start value" placeholder="Start" value={start} onChange={(e) => setStart(e.target.value.replace(/[^\d.]/g, ''))} /></span>
          <span className="obj-to">to</span>
          <span className="cf-input solid"><input inputMode="decimal" aria-label="Target value" placeholder="Target" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^\d.]/g, ''))} /></span>
          <span className="cf-select solid okr-unit"><select aria-label="Unit" value={unit} onChange={(e) => setUnit(e.target.value)}><option value="#">#</option><option value="%">%</option><option value="$">$</option></select></span>
          <span className="okr-edit-acts">
            {onRemove && <button className="btn link-btn danger" onClick={onRemove}>Remove</button>}
            <button className="btn link-btn" onClick={onCancel}>Cancel</button>
            <button className="btn btn-primary" disabled={!ok} onClick={done}>Done</button>
          </span>
        </div>
      </div>
    </li>
  );
}

export function CreateObjective({
  parents,
  onClose,
  onSave,
}: {
  parents: string[];
  onClose: () => void;
  onSave: (objective: NewGoalInput, keyResults: NewKeyResult[]) => void;
}) {
  const [level, setLevel] = useState<string>('Team');
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState(OWNERS[0]);
  const [supports, setSupports] = useState(SUPPORTS[0]);
  const [krs, setKrs] = useState<NewKeyResult[]>([]);
  const [editing, setEditing] = useState<number | 'new' | null>(null);
  const [maven, setMaven] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  useEffect(() => { titleRef.current?.focus(); }, []);
  const supportOptions = [...SUPPORTS, ...parents.filter((p) => !SUPPORTS.includes(p))];

  const save = () =>
    onSave(
      {
        kind: 'objective',
        title: title.trim(),
        parent: supports,
        period: '2024 Q1',
        start: 0,
        target: 100,
        unit: '%',
      },
      krs,
    );

  return (
    <CreateFrame
      label="Add Objective"
      onClose={onClose}
      maven={maven && (
        <MavenAssist
          mode="objective"
          parent={supports}
          onUse={(r) => { if (r.mode !== 'tracking') setTitle(r.title); setMaven(false); }}
          onCancel={() => setMaven(false)}
        />
      )}
    >
      <div className="cf-panel obj2">
        <header className="cf-head"><h3>Add Objective</h3></header>
        <div className="cf-scroll">
          <p className="obj2-banner"><Clock /> Q1 2024 goals · due 15 Jan · visible to everyone</p>

          <div className="obj2-levels" role="radiogroup" aria-label="Objective level">
            {LEVELS.map((l) => (
              <button key={l.id} role="radio" aria-checked={level === l.id} className={`obj2-level ${level === l.id ? 'on' : ''}`} onClick={() => setLevel(l.id)}>
                {l.icon} {l.id}
              </button>
            ))}
          </div>

          <label className="cf-field">
            <span className="cf-label">Objective</span>
            <span className="cf-input dotted obj2-title">
              <ObjectiveIcon size={16} className="purple" />
              <input ref={titleRef} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What would you like to accomplish?" aria-label="Objective title" />
              <OwlButton label="Help me write" onClick={() => setMaven(true)} />
            </span>
          </label>

          <div className="obj2-row">
            <label className="cf-field">
              <span className="cf-label">Owner</span>
              <span className="cf-select solid"><select value={owner} onChange={(e) => setOwner(e.target.value)}>{OWNERS.map((o) => <option key={o}>{o}</option>)}</select></span>
            </label>
            <label className="cf-field">
              <span className="cf-label">Supports</span>
              <span className="cf-select solid"><select value={supports} onChange={(e) => setSupports(e.target.value)}>{supportOptions.map((o) => <option key={o}>{o}</option>)}</select></span>
            </label>
          </div>

          <section className="obj2-krs" aria-label="Key results">
            <h4>Key results</h4>
            <ul className="okr-list">
              {krs.map((k, i) =>
                editing === i ? (
                  <KeyResultEditor
                    key={i}
                    value={k}
                    onDone={(nk) => { setKrs(krs.map((x, j) => (j === i ? nk : x))); setEditing(null); }}
                    onCancel={() => setEditing(null)}
                    onRemove={() => { setKrs(krs.filter((_, j) => j !== i)); setEditing(null); }}
                  />
                ) : (
                  <li key={i} className="okr-item">
                    <Flag size={16} className="okr-flag" />
                    <span className="okr-text"><strong>{k.title}</strong><small>{krRange(k)}</small></span>
                    <button className="okr-pencil" aria-label={`Edit “${k.title}”`} onClick={() => setEditing(i)}><Pencil size={16} /></button>
                  </li>
                ),
              )}
              {editing === 'new' && (
                <KeyResultEditor
                  value={{ title: '', start: 0, target: 100, unit: '#' }}
                  onDone={(nk) => { setKrs([...krs, nk]); setEditing(null); }}
                  onCancel={() => setEditing(null)}
                />
              )}
            </ul>
            {editing !== 'new' && (
              <button className="cf-link" onClick={() => setEditing('new')}><Plus size={16} /> Add key result</button>
            )}
          </section>
        </div>
        <footer className="cf-foot">
          <button className="btn link-btn" onClick={onClose}>Cancel</button>
          <SaveSplit disabled={!title.trim() || editing !== null} onSave={save} />
        </footer>
      </div>
    </CreateFrame>
  );
}
