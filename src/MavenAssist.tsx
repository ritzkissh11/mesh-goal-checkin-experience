import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle, ChevronRight, Close, Doc, Flag, Pencil, Search, ThumbDown, ThumbUp } from './icons';
import owl from './assets/maven-owl.png';

/** What Maven is helping with inside the create flows. */
export type AssistMode = 'title' | 'tracking' | 'objective';

export interface TrackingSuggestion {
  metric: string;
  measuredWith: string;
  start: number;
  target: number;
}

export type AssistResult =
  | { mode: 'title' | 'objective'; title: string }
  | { mode: 'tracking'; tracking: TrackingSuggestion };

interface Draft { id: number; label: string; sub?: string; dismissed?: boolean }

// Mock AI responses. Each round of "Regenerate" / "Help Me Write" serves the next set.
const TITLE_POOL: Omit<Draft, 'id'>[][] = [
  [
    { label: 'Hire 10 capable engineers', sub: 'Number · 0 to 10' },
    { label: 'Increase code efficiency by 20%', sub: 'Percentage · 0 to 20' },
    { label: 'Decrease run time errors by 20%', sub: 'Percentage · 0 to 20' },
  ],
  [
    { label: 'Cut average PR review time to under 24 hours', sub: 'Number · 48 to 24' },
    { label: 'Raise unit test coverage from 55% to 80%', sub: 'Percentage · 55 to 80' },
    { label: 'Onboard new engineers to first commit within 5 days', sub: 'Number · 10 to 5' },
  ],
];
const OBJECTIVE_POOL: Omit<Draft, 'id'>[][] = [
  [
    { label: 'Build the best engineering team in the region', sub: '2023 Q1' },
    { label: 'Become the most reliable platform for our customers', sub: '2023 Q1' },
    { label: 'Delight customers with a must-have product', sub: '2023 Q1' },
  ],
  [
    { label: 'Make Mesh the easiest place to set and track goals', sub: '2023 Q2' },
    { label: 'Grow revenue through product-led expansion', sub: '2023 Q2' },
    { label: 'Create a culture of continuous feedback', sub: '2023 Q2' },
  ],
];
const TRACKING_POOL: TrackingSuggestion[] = [
  { metric: 'Revenue', measuredWith: 'Currency ($)', start: 2000000, target: 40000000 },
  { metric: 'Engineers hired', measuredWith: 'Number (#)', start: 0, target: 10 },
  { metric: 'Offer acceptance rate', measuredWith: 'Percentage (%)', start: 40, target: 70 },
];
const MEASURES = ['Currency ($)', 'Number (#)', 'Percentage (%)'];

interface Field { name: string; desc: string }
const FIELDS: Record<AssistMode, Field[]> = {
  title: [
    { name: 'Title', desc: 'Title help define the name of the goal' },
    { name: 'Role', desc: 'Role defines which position and department the goal belongs to' },
    { name: 'Timeline', desc: 'The period in which the goal should be achieved' },
    { name: 'Team goals', desc: 'Goals your team is already working towards' },
  ],
  objective: [
    { name: 'Title', desc: 'Title help define the name of the goal' },
    { name: 'Role', desc: 'Role defines which position and department the goal belongs to' },
    { name: 'Timeline', desc: 'The period in which the goal should be achieved' },
    { name: 'Company vision', desc: 'The mission statement shared by your organisation' },
  ],
  tracking: [
    { name: 'Metric name', desc: 'Measurable indicator used to track progress.' },
    { name: 'Measured with', desc: 'Unit or method used to measure this Key Result' },
    { name: 'Starting value', desc: 'Set the baseline from which improvement will be measured' },
    { name: 'Target value', desc: 'Specify the value that represents success' },
  ],
};
const START_CHIPS: Record<AssistMode, string[]> = { title: ['Title'], objective: ['Title', 'Timeline'], tracking: ['Metric name'] };

const HEADINGS: Record<AssistMode, string> = {
  title: 'Select a title for your key result from the following options',
  objective: 'Select a title for your objective from the following options',
  tracking: 'Select how you would like to track this key result',
};

const num = (s: string) => Number(s.replace(/[^\d.]/g, '')) || 0;
const show = (n: number) => n.toLocaleString('en-US');

type Phase = 'prompt' | 'loading' | 'results' | 'error';
let nextId = 1;

/** Mesh Maven side panel used by the Add Goal / Add Objective pop-ups (Figma 302:29519 "Add Goals"). */
export function MavenAssist({
  mode,
  parent,
  onUse,
  onCancel,
}: {
  mode: AssistMode;
  parent: string;
  onUse: (r: AssistResult) => void;
  onCancel: () => void;
}) {
  const isTracking = mode === 'tracking';
  const subject = mode === 'objective' ? 'an objective' : 'a key result';
  const defaultPrompt = isTracking
    ? `Suggest how to measure a key result aligned to the objective “${parent}”`
    : `Generate a title for ${subject} aligned to the objective “${parent}”`;

  // Tracking always opens on the prompt ("advanced") view; titles start with quick drafts.
  const [advanced, setAdvanced] = useState(isTracking);
  const [phase, setPhase] = useState<Phase>(isTracking ? 'prompt' : 'loading');
  const [round, setRound] = useState(0);
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [chips, setChips] = useState<string[]>(START_CHIPS[mode]);
  const [picker, setPicker] = useState<string[] | null>(null);
  const [query, setQuery] = useState('');
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [accepted, setAccepted] = useState<number | null>(null);
  const [editing, setEditing] = useState<{ id: number; text: string } | null>(null);
  const [sel, setSel] = useState(0);
  const [edit, setEdit] = useState('');
  const [track, setTrack] = useState({ metric: '', measuredWith: MEASURES[0], start: '', target: '' });
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const timer = useRef<number>();

  const generate = (nextRound: number, bad = false) => {
    setPhase('loading');
    setFeedback(null);
    setAccepted(null);
    setEditing(null);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (bad) { setPhase('error'); return; }
      if (isTracking) {
        const t = TRACKING_POOL[nextRound % TRACKING_POOL.length];
        setTrack({ metric: t.metric, measuredWith: t.measuredWith, start: show(t.start), target: show(t.target) });
      } else {
        const pool = mode === 'objective' ? OBJECTIVE_POOL : TITLE_POOL;
        const list = pool[nextRound % pool.length].map((d) => ({ ...d, id: nextId++ }));
        setDrafts(list);
        setSel(0);
        setEdit(list[0].label);
      }
      setRound(nextRound);
      setPhase('results');
    }, 900);
  };

  useEffect(() => {
    if (!isTracking) generate(0);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleAdvanced = () => {
    const on = !advanced;
    setAdvanced(on);
    setPicker(null);
    window.clearTimeout(timer.current);
    if (on) setPhase('prompt');
    else generate(round);
  };

  const helpMeWrite = () => {
    setPicker(null);
    const next = phase === 'prompt' ? round : round + 1;
    generate(next, prompt.trim().length < 12 || chips.length === 0);
  };

  const live = drafts.filter((d) => !d.dismissed);
  const dismiss = (id: number) => {
    setDrafts((ds) => ds.map((d) => (d.id === id ? { ...d, dismissed: true } : d)));
    if (accepted === id) setAccepted(null);
  };
  const saveEdit = () => {
    if (!editing) return;
    const text = editing.text.trim();
    if (text) setDrafts((ds) => ds.map((d) => (d.id === editing.id ? { ...d, label: text } : d)));
    setEditing(null);
  };

  const quickPick = live.find((d) => d.id === accepted) ?? (feedback ? live[0] : undefined);
  const canUse =
    phase === 'results' &&
    (isTracking ? track.metric.trim().length > 0 : advanced ? edit.trim().length > 0 : !!quickPick);

  const use = () => {
    if (isTracking) {
      onUse({ mode, tracking: { metric: track.metric.trim(), measuredWith: track.measuredWith, start: num(track.start), target: num(track.target) } });
    } else {
      const title = advanced ? edit.trim() : quickPick!.label;
      onUse({ mode: mode === 'objective' ? 'objective' : 'title', title });
    }
  };

  const feedbackRow = (
    <div className="ma-foot-row">
      {feedback ? (
        <span className="ma-saved"><CheckCircle size={18} /> Saved your response. This will help us improve our AI decision making.</span>
      ) : (
        <>
          <span>Did you like my response?</span>
          <span className="ma-thumbs">
            <button aria-label="Thumbs up" onClick={() => setFeedback('up')}><ThumbUp /></button>
            <button aria-label="Thumbs down" onClick={() => setFeedback('down')}><ThumbDown /></button>
          </span>
        </>
      )}
    </div>
  );

  const loadingState = (
    <div className="ma-state" role="status">
      <img src={owl} width={advanced ? 18 : 44} height={advanced ? 17 : 42} alt="" className="ma-bob" />
      <strong>Generating smart data via <span className="ma-brand">Mesh AI</span></strong>
      <span>Please wait...</span>
    </div>
  );

  const errorState = (
    <div className="ma-state" role="alert">
      <svg width="64" height="52" viewBox="0 0 64 52" aria-hidden="true">
        <circle cx="26" cy="24" r="20" fill="#e8f5fb" stroke="#84c3f7" strokeWidth="2" />
        <circle cx="26" cy="24" r="12" fill="none" stroke="#52b9ff" strokeWidth="2" />
        <circle cx="26" cy="24" r="4" fill="#0d819f" />
        <rect x="36" y="26" width="22" height="18" rx="3" fill="#fff" stroke="#84c3f7" strokeWidth="2" />
        <circle cx="47" cy="35" r="4" fill="#ffc200" />
        <circle cx="38" cy="46" r="2.5" fill="#5cc461" /><circle cx="48" cy="48" r="2.5" fill="#5cc461" />
      </svg>
      <strong className="ma-err">Quality of input parameters aren’t good.</strong>
      <span>We were not able to generate recommendations because quality of input parameters were not good enough.</span>
    </div>
  );

  const fields = FIELDS[mode].filter((f) => f.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section className="ma" aria-label="Mesh Maven">
      <header className="ma-head">
        <img src={owl} width={18} height={17} alt="" />
        <h4>Mesh Maven</h4>
        <span className="beta">BETA</span>
        {!isTracking && (
          <label className="ma-switch">
            <input type="checkbox" role="switch" checked={advanced} onChange={toggleAdvanced} />
            <span className="track" aria-hidden="true"><span className="knob" /></span>
            Explore Advanced Options
          </label>
        )}
      </header>

      <div className="ma-body">
        {advanced && (
          <div className="ma-card ma-prompt-card">
            <div className="ma-card-head"><h5>How may I help you?</h5></div>
            <div className="ma-pad">
              <label className="ma-hint" htmlFor="ma-prompt">I work best when I am told what to do in a detailed manner</label>
              <textarea id="ma-prompt" className="ma-prompt" rows={2} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
              <p className="ma-hint">
                What can you share with me? (This information would be added automatically to generate more relevant results. Mesh AI uses certain data to generate an output best suited to you.)
              </p>
              <button
                className={`ma-chips ${picker ? 'open' : ''}`}
                aria-haspopup="listbox"
                aria-expanded={!!picker}
                onClick={() => { setQuery(''); setPicker(picker ? null : chips); }}
              >
                {chips.length ? chips.map((c) => <span key={c} className="ma-chip">{c}{picker && <Close size={12} />}</span>)
                  : <span className="ma-chip-empty">Choose data to share</span>}
              </button>
              {picker && (
                <div className="ma-picker" role="dialog" aria-label="Choose data to share">
                  <div className="ma-picker-sel">
                    <span>Selected ({picker.length}) :</span>
                    {picker.map((c) => (
                      <span key={c} className="ma-chip out">
                        {c}
                        <button aria-label={`Remove ${c}`} onClick={() => setPicker(picker.filter((x) => x !== c))}><Close size={12} /></button>
                      </span>
                    ))}
                  </div>
                  <label className="ma-picker-search">
                    <Search size={16} />
                    <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search data" aria-label="Search data" />
                  </label>
                  <ul className="ma-picker-list" role="listbox" aria-multiselectable="true">
                    {fields.map((f) => {
                      const on = picker.includes(f.name);
                      return (
                        <li key={f.name} role="option" aria-selected={on}>
                          <label>
                            <span><span className="ma-chip">{f.name}</span><small>{f.desc}</small></span>
                            <input
                              type="checkbox"
                              checked={on}
                              onChange={() => setPicker(on ? picker.filter((x) => x !== f.name) : [...picker, f.name])}
                            />
                          </label>
                        </li>
                      );
                    })}
                    {fields.length === 0 && <li className="ma-picker-none">No matching data</li>}
                  </ul>
                  <div className="ma-picker-foot">
                    <button className="btn link-btn" onClick={() => setPicker(null)}>Cancel</button>
                    <button className="btn btn-primary" onClick={() => { setChips(picker); setPicker(null); }}>Apply</button>
                  </div>
                </div>
              )}
              <div className="ma-gen-row">
                <button className="ma-generate" onClick={helpMeWrite} disabled={phase === 'loading'}>
                  <img src={owl} width={36} height={34} alt="" className="ma-gen-owl" /> <span>Help Me Write</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quick drafts (Figma 03–08) */}
        {!advanced && (
          <div className="ma-card">
            {phase === 'loading' && loadingState}
            {phase === 'error' && errorState}
            {phase === 'results' && (
              <>
                <div className="ma-card-head ma-drafts-head">
                  <h5>{live.length} {mode === 'objective' ? 'objective' : 'key result'}{live.length === 1 ? '' : 's'} drafted</h5>
                  <button className="ma-regen" onClick={() => generate(round + 1)}><span>Regenerate</span></button>
                </div>
                <ul className="ma-drafts">
                  {live.map((d) => (
                    <li key={d.id} className={`ma-draft ${accepted === d.id ? 'on' : ''}`}>
                      <Flag size={16} className="ma-draft-flag" />
                      {editing?.id === d.id ? (
                        <input
                          className="ma-edit ma-draft-edit"
                          autoFocus
                          aria-label="Edit draft"
                          value={editing.text}
                          onChange={(e) => setEditing({ id: d.id, text: e.target.value })}
                          onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') { e.stopPropagation(); setEditing(null); } }}
                          onBlur={saveEdit}
                        />
                      ) : (
                        <span className="ma-draft-text"><strong>{d.label}</strong>{d.sub && <small>{d.sub}</small>}</span>
                      )}
                      <span className="ma-draft-acts">
                        <button aria-label={`Edit “${d.label}”`} onClick={() => setEditing({ id: d.id, text: d.label })}><Pencil size={16} /></button>
                        <button aria-label={`Remove “${d.label}”`} onClick={() => dismiss(d.id)}><Close size={15} /></button>
                        <button aria-label={`Use “${d.label}”`} aria-pressed={accepted === d.id} className="ok" onClick={() => setAccepted(accepted === d.id ? null : d.id)}><Check size={16} /></button>
                      </span>
                    </li>
                  ))}
                  {live.length === 0 && <li className="ma-picker-none">All drafts removed. Try Regenerate.</li>}
                </ul>
                {feedbackRow}
                {feedback && (
                  <button className="ma-customise" onClick={toggleAdvanced}>Customise the results further <ChevronRight size={14} /></button>
                )}
              </>
            )}
          </div>
        )}

        {/* Advanced / tracking results (Figma advanced 05–06, tracking 06–07) */}
        {advanced && (phase === 'loading' || phase === 'error') && (
          <div className="ma-card">{phase === 'loading' ? loadingState : errorState}</div>
        )}

        {advanced && phase === 'results' && !isTracking && (
          <>
            <div className="ma-card">
              <div className="ma-card-head"><h5>{HEADINGS[mode]}</h5></div>
              <div className="ma-options" role="radiogroup" aria-label="Suggestions">
                {drafts.map((o, i) => (
                  <label key={o.id} className="ma-opt">
                    <input type="radio" name="ma-opt" checked={sel === i} onChange={() => { setSel(i); setEdit(o.label); }} />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="ma-card">
              <div className="ma-card-head">
                <h5>Here is what I could come up with</h5>
                <p>Feel free to modify the generated content to suit your requirements</p>
              </div>
              <div className="ma-pad">
                <input className="ma-edit" aria-label="Title" value={edit} onChange={(e) => setEdit(e.target.value)} />
              </div>
              {feedbackRow}
            </div>
          </>
        )}

        {advanced && phase === 'results' && isTracking && (
          <div className="ma-card">
            <div className="ma-card-head">
              <h5>Here is what I could come up with</h5>
              <p>Feel free to modify the generated content to suit your requirements</p>
            </div>
            <div className="ma-pad ma-track-grid">
              <label className="cf-field"><span className="cf-label">Metric Name</span>
                <span className="cf-input solid"><input value={track.metric} onChange={(e) => setTrack({ ...track, metric: e.target.value })} /></span>
              </label>
              <label className="cf-field"><span className="cf-label">Measured with</span>
                <span className="cf-select solid"><select value={track.measuredWith} onChange={(e) => setTrack({ ...track, measuredWith: e.target.value })}>{MEASURES.map((m) => <option key={m}>{m}</option>)}</select></span>
              </label>
              <label className="cf-field"><span className="cf-label">Starting Value</span>
                <span className="cf-input solid"><input inputMode="decimal" value={track.start} onChange={(e) => setTrack({ ...track, start: e.target.value })} /></span>
              </label>
              <label className="cf-field"><span className="cf-label">Target Value</span>
                <span className="cf-input solid"><input inputMode="decimal" value={track.target} onChange={(e) => setTrack({ ...track, target: e.target.value })} /></span>
              </label>
            </div>
            {feedbackRow}
          </div>
        )}
      </div>

      <footer className="cf-foot">
        <button className="btn link-btn" onClick={onCancel}>Cancel</button>
        <button className="btn btn-primary btn-lg" disabled={!canUse} onClick={use}>
          <Doc size={18} /> Use this Content
        </button>
      </footer>
    </section>
  );
}
