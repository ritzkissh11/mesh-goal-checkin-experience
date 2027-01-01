import { useEffect, useRef, useState, type ReactNode } from 'react';
import { people } from './data';
import {
  Calendar, ChevronDown, CircleChevron, Close, Doc, Info, KeyResultIcon, ObjectiveIcon,
  Plus, SaveIcon, Sort, Tag, Trend, Users,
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
/* Objective — Figma 34:118918                                          */
/* ------------------------------------------------------------------ */

export function CreateObjective({
  parents,
  onClose,
  onSave,
  onSwitch,
}: {
  parents: string[];
  onClose: () => void;
  onSave: (g: NewGoalInput) => void;
  onSwitch: (k: CreateKind) => void;
}) {
  const [kindOpen, setKindOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('');
  const [target, setTarget] = useState('');
  const [unit, setUnit] = useState('#');
  const [metric, setMetric] = useState('');
  const [period, setPeriod] = useState('2023 Q4');
  const [parent, setParent] = useState('');
  const [visibility, setVisibility] = useState('');
  const [collab, setCollab] = useState('');
  const [level, setLevel] = useState('');
  const [tracking, setTracking] = useState('Independent');
  const [startVal, setStartVal] = useState('0');
  const [desc, setDesc] = useState('');
  const [maven, setMaven] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  useEffect(() => { titleRef.current?.focus(); }, []);

  const save = () =>
    onSave({
      kind: 'objective',
      title: title.trim(),
      parent: parent || 'Company objectives',
      period,
      start: Number(start) || Number(startVal) || 0,
      target: Number(target) || 100,
      unit,
      metric: metric.trim() || undefined,
    });

  return (
    <CreateFrame
      label="Add Objective"
      onClose={onClose}
      maven={maven && (
        <MavenAssist
          mode="objective"
          parent={parent || 'Grow the company in 2024'}
          onUse={(r) => { if (r.mode !== 'tracking') setTitle(r.title); setMaven(false); }}
          onCancel={() => setMaven(false)}
        />
      )}
    >
      <div className="cf-panel">
        <header className="cf-head obj">
          <div className="cf-kind">
            <button className="cf-kind-btn" aria-haspopup="menu" aria-expanded={kindOpen} onClick={() => setKindOpen((o) => !o)}>
              <ObjectiveIcon size={20} /> Objective <ChevronDown size={16} />
            </button>
            {kindOpen && (
              <div className="add-new-menu small" role="menu">
                <button role="menuitem" className="an-item selected" onClick={() => setKindOpen(false)}>
                  <span className="an-ico"><ObjectiveIcon /></span><span className="an-label">Objective</span>
                </button>
                <button role="menuitem" className="an-item" onClick={() => onSwitch('goal')}>
                  <span className="an-ico"><KeyResultIcon /></span><span className="an-label">Goal</span>
                </button>
              </div>
            )}
          </div>
        </header>
        <div className="cf-scroll">
          <div className="obj-card">
            <span className="cf-input solid">
              <ObjectiveIcon size={16} className="purple" />
              <input ref={titleRef} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What would you like to accomplish" aria-label="Objective title" />
            </span>
            <div className="obj-measure">
              <span className="cf-input solid sm"><input inputMode="decimal" aria-label="Start value" value={start} onChange={(e) => setStart(e.target.value.replace(/[^\d.]/g, ''))} /></span>
              <span className="obj-to">to</span>
              <span className="cf-input solid md"><input inputMode="decimal" aria-label="Target value" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^\d.]/g, ''))} /></span>
              <span className="cf-select dashed sm"><select aria-label="Unit" value={unit} onChange={(e) => setUnit(e.target.value)}><option>#</option><option>%</option><option>$</option></select></span>
              <span className="cf-input solid grow"><input aria-label="Metric" placeholder="" value={metric} onChange={(e) => setMetric(e.target.value)} /></span>
            </div>
            <div className="obj-row">
              <span className="cf-select plain w120"><Calendar /><select aria-label="Timeline" value={period} onChange={(e) => setPeriod(e.target.value)}>{['2023 Q3', '2023 Q4', '2024 Q1'].map((q) => <option key={q} value={q}>{q.replace(/(\d{4}) (Q\d)/, '$2 $1')}</option>)}</select></span>
              <span className="cf-select solid grow"><Sort /><select aria-label="Select goal to align" value={parent} onChange={(e) => setParent(e.target.value)}><option value="">Select goal to align</option>{parents.map((p) => <option key={p}>{p}</option>)}</select></span>
            </div>
            <div className="obj-owner"><Users /><Avatar p={people.me} size={24} /> {people.me.name}</div>
            <div className="obj-help">
              <button className="help-write" onClick={() => setMaven(true)}>
                <img src={owl} width={30} height={28} alt="" /><span>Help Me Write</span>
              </button>
            </div>
          </div>

          <section className="obj-details">
            <h6>Other Details</h6>
            <div className="od-row"><span className="od-l">Time Period:</span>
              <span className="od-v two"><span className="cf-static dotted"><Calendar /> Oct 01, 2023</span><span className="obj-to">to</span><span className="cf-static dotted"><Calendar /> Oct 31, 2023</span></span>
            </div>
            <div className="od-row"><span className="od-l">Visibility:</span>
              <span className="cf-select dotted od-v"><ObjectiveIcon size={16} /><select value={visibility} onChange={(e) => setVisibility(e.target.value)}><option value="">Select visibility</option><option>Public</option><option>My team</option><option>Private</option></select></span>
            </div>
            <div className="od-row"><span className="od-l">Collaborators:</span>
              <span className="cf-select dotted od-v"><Users /><select value={collab} onChange={(e) => setCollab(e.target.value)}><option value="">Select Collaborators</option><option>Jon Snow</option><option>Sansa Stark</option><option>Tyrion Lannister</option></select></span>
            </div>
            <div className="od-row"><span className="od-l">Level:</span>
              <span className="cf-select dotted od-v"><Tag /><select value={level} onChange={(e) => setLevel(e.target.value)}><option value="">Select Type</option><option>Company</option><option>Department</option><option>Team</option><option>Individual</option></select></span>
            </div>
            <div className="od-row"><span className="od-l">Tracking Type:</span>
              <span className="cf-select dotted od-v"><Trend /><select value={tracking} onChange={(e) => setTracking(e.target.value)}><option>Independent</option><option>Dependent</option></select></span>
            </div>
            <div className="od-row"><span className="od-l">Starting Value:</span>
              <span className="cf-input dotted od-v"><span className="od-play" aria-hidden="true">▷</span><input inputMode="decimal" value={startVal} onChange={(e) => setStartVal(e.target.value.replace(/[^\d.]/g, ''))} aria-label="Starting value" /></span>
            </div>
            <div className="od-row"><span className="od-l">Tags:</span>
              <span className="od-v"><button className="cf-link tight"><Plus size={16} /> Add Tag</button></span>
            </div>
            <div className="od-row"><span className="od-l">Description:</span>
              <span className="cf-input dotted od-v"><Doc /><input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Add Description" aria-label="Description" /></span>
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
