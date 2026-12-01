import { useEffect, useRef, useState } from 'react';
import { type Goal, people } from './data';
import { Arrow, Calendar, ChevronDown, GoalIcon, Sort, Users } from './icons';
import { Avatar } from './shared';
import owl from './assets/maven-owl.png';

/** Parameters Maven suggests for a goal / key result. */
export interface GoalSuggestion {
  title: string;
  start: number;
  target: number;
  unit: string;
  metric: string;
  period: string;
  parent: string;
}

const PARENT = 'Elevate our brand presence in order to attract new prospects';

// Mock AI: a pool of suggestions per theme. "Try Again" serves the next three.
const POOL: Omit<GoalSuggestion, 'parent' | 'period'>[] = [
  { title: 'Complete 95% of committed story points for quarter', start: 0, target: 100, unit: '%', metric: 'Story points completed' },
  { title: 'Close 100% of open compliance audit findings this quarter', start: 0, target: 100, unit: '%', metric: 'Audit findings closed' },
  { title: 'Document and roll out 100% of regulatory controls', start: 0, target: 100, unit: '%', metric: 'Controls documented' },
  { title: 'Train every engineer on updated compliance policies', start: 0, target: 120, unit: '#', metric: 'Engineers trained' },
  { title: 'Resolve all critical security exceptions within 14 days', start: 0, target: 100, unit: '%', metric: 'Exceptions closed on time' },
  { title: 'Automate 80% of recurring compliance evidence collection', start: 10, target: 80, unit: '%', metric: 'Evidence automated' },
  { title: 'Review 40 policies within a 5-day turnaround', start: 0, target: 40, unit: '#', metric: 'Policies reviewed on time' },
  { title: 'Assess vendor risk for 100 critical suppliers', start: 0, target: 100, unit: '#', metric: 'Suppliers assessed' },
  { title: 'Achieve 100% sign-off on quarterly access reviews', start: 0, target: 100, unit: '%', metric: 'Reviews signed off' },
];

const UNITS = ['%', '#', '($)'];

function suggestionsFor(round: number): GoalSuggestion[] {
  return [0, 1, 2].map((i) => ({ ...POOL[(round * 3 + i) % POOL.length], period: 'Q4 2023', parent: PARENT }));
}

export function MavenPanel({
  goal,
  onClose,
  onApply,
}: {
  goal: Goal;
  onClose: () => void;
  onApply: (s: GoalSuggestion) => void;
}) {
  const [round, setRound] = useState(0);
  const [loading, setLoading] = useState(true);
  const [cards, setCards] = useState<GoalSuggestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  // Simulate the AI call whenever a new round is requested.
  useEffect(() => {
    setLoading(true);
    setFeedback(null);
    const t = window.setTimeout(() => {
      setCards(suggestionsFor(round));
      setIdx(0);
      setLoading(false);
    }, 900);
    return () => window.clearTimeout(t);
  }, [round, goal.id]);

  const card = cards[idx];
  const edit = (patch: Partial<GoalSuggestion>) => setCards((cs) => cs.map((c, i) => (i === idx ? { ...c, ...patch } : c)));

  return (
    <section className="maven" aria-label="Mesh Maven">
      <header className="maven-head">
        <img src={owl} width={22} height={21} alt="" />
        <h4>Mesh Maven</h4>
        <span className="beta">BETA</span>
        <button className="icon-btn maven-collapse" aria-label="Close Mesh Maven" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3 4v10M9 6L6 9l3 3M7 9h8M11 5h4M11 13h4" />
          </svg>
        </button>
      </header>

      <div className="maven-body">
        <div className="maven-card">
          <div className="maven-card-head">
            <div>
              <h5>Select a title for your key result</h5>
              <p>Navigate through the cards to discover more options</p>
            </div>
            <button className="try-again" onClick={() => setRound((r) => r + 1)} disabled={loading}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4" />
              </svg>
              <span>Try Again</span>
            </button>
          </div>

          {loading || !card ? (
            <div className="suggestion loading" aria-busy="true" aria-live="polite">
              <span className="sr-only">Maven is generating suggestions</span>
              {[80, 60, 70, 45].map((w, i) => (
                <div key={i} className="shimmer" style={{ width: `${w}%` }} />
              ))}
              <div className="thinking">Maven is drafting options for “{goal.title}”…</div>
            </div>
          ) : (
            <div className="suggestion" key={`${round}-${idx}`}>
              <label className="s-row">
                <GoalIcon />
                <input ref={titleRef} aria-label="Key result title" value={card.title} onChange={(e) => edit({ title: e.target.value })} />
              </label>
              <div className="s-grid">
                <label className="s-row">
                  <input aria-label="Start value" inputMode="decimal" value={card.start} onChange={(e) => edit({ start: Number(e.target.value.replace(/[^\d.]/g, '')) || 0 })} />
                </label>
                <span className="to">to</span>
                <label className="s-row">
                  <input aria-label="Target value" inputMode="decimal" value={card.target} onChange={(e) => edit({ target: Number(e.target.value.replace(/[^\d.]/g, '')) || 0 })} />
                </label>
                <label className="s-row unit">
                  <select aria-label="Unit" value={card.unit} onChange={(e) => edit({ unit: e.target.value })}>
                    {UNITS.map((u) => <option key={u}>{u}</option>)}
                  </select>
                  <ChevronDown size={16} />
                </label>
                <label className="s-row s-metric">
                  <input aria-label="Metric" value={card.metric} onChange={(e) => edit({ metric: e.target.value })} />
                </label>
              </div>
              <div className="s-grid two">
                <div className="s-row"><Calendar /> <span>{card.period}</span></div>
                <div className="s-row"><Sort /> <span className="ellipsis">{card.parent}</span></div>
              </div>
              <div className="s-row"><Users /> <Avatar p={people.arya} size={20} /> <span>{people.arya.name}</span></div>
            </div>
          )}

          <div className="maven-nav">
            <span className="pager-arrows">
              <button aria-label="Previous suggestion" disabled={loading || idx === 0} onClick={() => setIdx(idx - 1)}>
                <Arrow size={18} style={{ transform: 'rotate(180deg)' }} />
              </button>
              <span>{loading ? '–' : idx + 1} / {cards.length || 3}</span>
              <button aria-label="Next suggestion" disabled={loading || idx >= cards.length - 1} onClick={() => setIdx(idx + 1)}>
                <Arrow size={18} />
              </button>
            </span>
            <button className="link" disabled={loading} onClick={() => titleRef.current?.focus()}>Customize result</button>
          </div>
        </div>

        <div className="maven-feedback">
          <span>Did you like my response?</span>
          <button aria-label="Thumbs up" aria-pressed={feedback === 'up'} className={feedback === 'up' ? 'on' : ''} onClick={() => setFeedback('up')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M7 10v10H4V10zM7 10l4-7c1.5 0 2.5 1 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.2 6.8A2 2 0 0 1 17.8 20H7" /></svg>
          </button>
          <button aria-label="Thumbs down" aria-pressed={feedback === 'down'} className={feedback === 'down' ? 'on' : ''} onClick={() => setFeedback('down')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" style={{ transform: 'scaleY(-1)' }}><path d="M7 10v10H4V10zM7 10l4-7c1.5 0 2.5 1 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.2 6.8A2 2 0 0 1 17.8 20H7" /></svg>
          </button>
          {feedback && <span className="thanks">Thanks for the feedback!</span>}
        </div>
      </div>

      <footer className="maven-foot">
        <button className="btn link-btn" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary btn-lg" disabled={loading || !card || !card.title.trim()} onClick={() => card && onApply(card)}>
          Use These Parameters
        </button>
      </footer>
    </section>
  );
}
