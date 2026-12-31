import { useEffect, useRef, useState } from 'react';
import { CheckCircle, ChevronRight, Close, Doc, ThumbDown, ThumbUp } from './icons';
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

interface Option { label: string; tracking?: TrackingSuggestion }

// Mock AI responses. Each round of "Generate" serves the next set.
const TITLE_POOL = [
  ['Hire 10 capable engineers', 'Increase code efficiency by 20%', 'Decrease run time errors by 20%'],
  ['Cut average PR review time to under 24 hours', 'Raise unit test coverage from 55% to 80%', 'Onboard new engineers to first commit within 5 days'],
];
const OBJECTIVE_POOL = [
  ['Build the best engineering team in the region', 'Become the most reliable platform for our customers', 'Delight customers with a must-have product'],
  ['Make Mesh the easiest place to set and track goals', 'Grow revenue through product-led expansion', 'Create a culture of continuous feedback'],
];
const TRACKING_POOL: TrackingSuggestion[][] = [
  [
    { metric: 'Engineers hired', measuredWith: 'Number (#)', start: 0, target: 10 },
    { metric: 'Offer acceptance rate', measuredWith: 'Percentage (%)', start: 40, target: 70 },
    { metric: 'Hiring budget spent', measuredWith: 'Currency ($)', start: 0, target: 250000 },
  ],
  [
    { metric: 'Qualified candidates interviewed', measuredWith: 'Number (#)', start: 0, target: 60 },
    { metric: 'Time to hire (days)', measuredWith: 'Number (#)', start: 45, target: 30 },
    { metric: 'Referral hires', measuredWith: 'Percentage (%)', start: 10, target: 30 },
  ],
];

const fmt = (t: TrackingSuggestion) =>
  `${t.metric} · ${t.measuredWith} · ${t.start.toLocaleString()} → ${t.target.toLocaleString()}`;

function optionsFor(mode: AssistMode, round: number): Option[] {
  if (mode === 'tracking') return TRACKING_POOL[round % TRACKING_POOL.length].map((t) => ({ label: fmt(t), tracking: t }));
  const pool = mode === 'objective' ? OBJECTIVE_POOL : TITLE_POOL;
  return pool[round % pool.length].map((label) => ({ label }));
}

const CHIPS: Record<AssistMode, string[]> = {
  title: ['Title'],
  objective: ['Title', 'Timeline'],
  tracking: ['Metric name', 'Measured with', 'Starting value', 'Target value'],
};

const HEADINGS: Record<AssistMode, string> = {
  title: 'Select a title for your key result from the following options',
  objective: 'Select a title for your objective from the following options',
  tracking: 'Select how you would like to track this key result',
};

type Phase = 'prompt' | 'loading' | 'results' | 'error';

/** Mesh Maven side panel used by the Add Goal / Add Objective pop-ups (Figma 4122:120744 flow). */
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
  const subject = mode === 'objective' ? 'an objective' : 'a key result';
  const defaultPrompt =
    mode === 'tracking'
      ? `Suggest how to track a key result aligned to the objective “${parent}”`
      : `Generate a title for ${subject} aligned to the objective “${parent}”`;

  const [advanced, setAdvanced] = useState(false);
  const [phase, setPhase] = useState<Phase>('loading');
  const [round, setRound] = useState(0);
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [chips, setChips] = useState<string[]>(CHIPS[mode]);
  const [options, setOptions] = useState<Option[]>([]);
  const [sel, setSel] = useState(0);
  const [edit, setEdit] = useState('');
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const timer = useRef<number>();

  const generate = (nextRound: number, bad = false) => {
    setPhase('loading');
    setFeedback(null);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (bad) { setPhase('error'); return; }
      const opts = optionsFor(mode, nextRound);
      setOptions(opts);
      setSel(0);
      setEdit(opts[0].tracking ? opts[0].tracking.metric : opts[0].label);
      setRound(nextRound);
      setPhase('results');
    }, 900);
  };

  useEffect(() => {
    generate(0);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (i: number) => {
    setSel(i);
    const o = options[i];
    setEdit(o.tracking ? o.tracking.metric : o.label);
  };

  const toggleAdvanced = () => {
    const on = !advanced;
    setAdvanced(on);
    window.clearTimeout(timer.current);
    if (on) setPhase('prompt');
    else generate(round);
  };

  const onGenerate = () => generate(round + 1, prompt.trim().length < 12 || chips.length === 0);

  const use = () => {
    const o = options[sel];
    if (mode === 'tracking' && o?.tracking) onUse({ mode, tracking: { ...o.tracking, metric: edit.trim() } });
    else onUse({ mode: mode === 'objective' ? 'objective' : 'title', title: edit.trim() });
  };

  const showPrompt = advanced;
  const canUse = phase === 'results' && edit.trim().length > 0;

  return (
    <section className="ma" aria-label="Mesh Maven">
      <header className="ma-head">
        <img src={owl} width={18} height={17} alt="" />
        <h4>Mesh Maven</h4>
        <span className="beta">BETA</span>
        <label className="ma-switch">
          <input type="checkbox" role="switch" checked={advanced} onChange={toggleAdvanced} />
          <span className="track" aria-hidden="true"><span className="knob" /></span>
          Explore Advanced Options
        </label>
      </header>

      <div className="ma-body">
        {showPrompt && (
          <div className="ma-card">
            <div className="ma-card-head"><h5>How may I help you?</h5></div>
            <div className="ma-pad">
              <label className="ma-hint" htmlFor="ma-prompt">I work best when I am told what to do in a detailed manner</label>
              <textarea id="ma-prompt" className="ma-prompt" rows={2} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
              <p className="ma-hint">
                What can you share with me? (This information would be added automatically to generate more relevant results. Mesh AI uses certain data to generate an output best suited to you.)
              </p>
              <div className="ma-chips">
                {chips.map((c) => (
                  <span key={c} className="ma-chip">
                    {c}
                    <button aria-label={`Remove ${c}`} onClick={() => setChips((cs) => cs.filter((x) => x !== c))}><Close size={12} /></button>
                  </span>
                ))}
                {chips.length < CHIPS[mode].length && (
                  <button className="ma-chip add" onClick={() => setChips(CHIPS[mode])}>+ Add back</button>
                )}
              </div>
              <div className="ma-gen-row">
                <button className="ma-generate" onClick={onGenerate} disabled={phase === 'loading'}>
                  <img src={owl} width={18} height={17} alt="" /> <span>{mode === 'tracking' ? 'Help Me Write' : 'Generate'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {(!showPrompt || phase !== 'prompt') && (
          <div className="ma-card">
            {!(showPrompt && phase === 'loading') && <div className="ma-card-head"><h5>{HEADINGS[mode]}</h5></div>}
            {phase === 'loading' && (
              <div className="ma-state" role="status">
                <img src={owl} width={18} height={17} alt="" className="ma-bob" />
                <strong>Generating smart data via <span className="ma-brand">Mesh AI</span></strong>
                <span>Please wait...</span>
              </div>
            )}
            {phase === 'error' && (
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
            )}
            {phase === 'results' && (
              <div className="ma-options" role="radiogroup" aria-label="Suggestions">
                {options.map((o, i) => (
                  <label key={o.label} className="ma-opt">
                    <input type="radio" name="ma-opt" checked={sel === i} onChange={() => pick(i)} />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        )}

        {phase === 'results' && (
          <div className="ma-card">
            <div className="ma-card-head">
              {advanced ? (
                <>
                  <h5>Here is what I could come up with</h5>
                  <p>Feel free to modify the generated content to suit your requirements</p>
                </>
              ) : (
                <h5>Modify the content here</h5>
              )}
            </div>
            <div className="ma-pad">
              <input
                className="ma-edit"
                aria-label={mode === 'tracking' ? 'Metric name' : 'Title'}
                value={edit}
                onChange={(e) => setEdit(e.target.value)}
              />
              {mode === 'tracking' && options[sel]?.tracking && (
                <p className="ma-hint ma-sub">
                  {options[sel].tracking!.measuredWith} · Start {options[sel].tracking!.start.toLocaleString()} · Target {options[sel].tracking!.target.toLocaleString()}
                </p>
              )}
            </div>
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
            {!advanced && (
              <button className="ma-customise" onClick={toggleAdvanced}>Customise the results further <ChevronRight size={14} /></button>
            )}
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
