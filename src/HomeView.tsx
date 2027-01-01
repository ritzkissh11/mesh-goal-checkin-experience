import { useState } from 'react';
import { type Goal, type Person, pct, people, shortDate } from './data';
import { Check, ChevronRight, More } from './icons';
import { Avatar, statusClass } from './shared';
import profile from './assets/profile.png';
import pattern from './assets/card-pattern.png';
import illusGoals from './assets/illus-goals.png';
import illusTeam from './assets/illus-team.png';
import illusFeedback from './assets/illus-feedback.png';

const PROTOTYPE_TODAY = '2024-05-24';

const manager: Person = { name: 'Jasper Daniels', initials: 'JD', color: '#6b8fa8' };
const team: { p: Person; when: string }[] = [
  { p: { name: 'Jade Nunez', initials: 'JN', color: '#b07a8a' }, when: 'Jun 20, 2019 • 3:30 PM - 4:00 PM' },
  { p: people.me, when: 'Jun 20, 2019 • 3:30 PM - 4:00 PM' },
  { p: people.sibley, when: 'Jun 27, 2019 • 11:00 AM - 11:30 AM' },
  { p: people.karan, when: 'Jul 02, 2019 • 2:00 PM - 2:30 PM' },
];

function Face({ p, size }: { p: Person; size: number }) {
  return p === people.me
    ? <img className="face" src={profile} width={size} height={size} alt="" />
    : <Avatar p={p} size={size} />;
}

function Nudge({ title, illus, text, children }: { title: string; illus: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="nudge">
      <header className="nudge-head">
        <h3>{title}</h3>
        <button className="icon-btn kebab" aria-label={`${title} options`}><More size={18} /></button>
      </header>
      <div className="nudge-intro">
        <img src={illus} width={64} height={66} alt="" />
        <p>{text}</p>
      </div>
      {children}
    </section>
  );
}

/** Home page (Figma 290:25547): profile card + nudges. */
export function HomeView({
  goals,
  role,
  onOpenGoal,
  onViewPerformance,
  onCheckInAll,
  onToast,
}: {
  goals: Goal[];
  role: string;
  onOpenGoal: (id: string) => void;
  onViewPerformance: () => void;
  onCheckInAll: () => void;
  onToast: (msg: string) => void;
}) {
  const focus = goals.find((g) => g.status === 'At-risk') ?? goals[0];
  // Goals that need a check-in: never checked in, or not in the last 14 days. Riskiest first.
  // The sample data is dated May 2024, so "today" for the prototype is pinned to match it.
  const stale = (g: Goal) => !g.lastCheckIn || new Date(g.lastCheckIn).getTime() < new Date(PROTOTYPE_TODAY).getTime() - 14 * 864e5;
  const risk = (g: Goal) => (g.status === 'Off-track' ? 0 : g.status === 'At-risk' ? 1 : 2);
  const due = goals.filter(stale).sort((a, b) => risk(a) - risk(b));
  const [start, setStart] = useState(0);
  const [agenda, setAgenda] = useState<Set<string>>(new Set());
  const shown = [team[start % team.length], team[(start + 1) % team.length]];

  const addAgenda = (name: string) => {
    setAgenda((s) => new Set(s).add(name));
    onToast(`Added to your 1:1 agenda with ${name}`);
  };

  return (
    <div className="home">
      <aside className="pcard">
        <img className="pcard-pattern" src={pattern} alt="" />
        <div className="pcard-photo">
          <img src={profile} width={118} height={118} alt="" />
          <span className="pcard-role">{role}</span>
        </div>
        <h2>{people.me.name}</h2>
        <dl className="pcard-meta">
          <dt><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3.5h8v5H1zM3.5 3.5V2h3v1.5" fill="none" stroke="#666" strokeWidth="1.1" /></svg> Role:</dt>
          <dd>Sales Representatives</dd>
          <dt><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="2.5" r="1.8" fill="#666" /><path d="M1.5 9.5V8a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" fill="#666" /></svg> Manager:</dt>
          <dd><Avatar p={manager} size={24} /> {manager.name}</dd>
        </dl>
        <button className="pcard-link" onClick={onViewPerformance}>View My Performance <ChevronRight size={14} /></button>
      </aside>

      <div className="nudges">
        <section className="nudge checkin-nudge" aria-labelledby="ci-title">
          <header className="nudge-head">
            <h3 id="ci-title">Goal check-in</h3>
            {due.length > 0 && <span className="ci-count">{due.length} due</span>}
          </header>
          {due.length === 0 ? (
            <p className="ci-empty"><Check /> You’re all caught up. Every goal has a recent check-in.</p>
          ) : (
            <>
              <p className="ci-sub">Share progress on goals that haven’t had a check-in in the last 2 weeks.</p>
              <ul className="ci-list">
                {due.slice(0, 3).map((g) => (
                  <li key={g.id} className="nudge-item ci-row">
                    <div className="ci-main">
                      <div className="ci-title">{g.title}</div>
                      <div className="ci-meta">
                        <span className={`status-pill ${statusClass(g.status)}`}>{g.status}</span>
                        <span>{Math.round(pct(g))}% achieved</span>
                        <span>•</span>
                        <span>{g.lastCheckIn ? `Last check-in ${shortDate(g.lastCheckIn)}` : 'No check-ins yet'}</span>
                      </div>
                    </div>
                    <button className="btn btn-primary" onClick={() => onOpenGoal(g.id)}>Check-in</button>
                  </li>
                ))}
              </ul>
              <button className="ci-all" onClick={onCheckInAll}>
                Check-in all {due.length} goals <ChevronRight size={14} />
              </button>
            </>
          )}
        </section>

        <Nudge
          title="Cascade your Goals"
          illus={illusGoals}
          text="Showcase how you’ll achieve your goals or bring clarity for contributors by calling out specific initiatives that need to be carried out to achieve goals."
        >
          {focus && (
            <div className="nudge-item goal-nudge">
              <div className="gn-title">{focus.title}</div>
              <div className="gn-row">
                <div>
                  <div className="gn-label">Achieved</div>
                  <div className="gn-val">
                    <span className={`gn-pct ${statusClass(focus.status)}`}>{Math.round(pct(focus))}%</span>
                    <span className={`status-pill ${statusClass(focus.status)}`}>{focus.status}</span>
                  </div>
                </div>
                <button className="btn btn-outline btn-lg" onClick={() => onOpenGoal(focus.id)}>Check-in</button>
              </div>
            </div>
          )}
        </Nudge>

        <Nudge
          title="Know your team better"
          illus={illusTeam}
          text={`Ask about ${people.sibley.name.split(' ')[0]}'s greatest superpowers / strengths that you should know about.`}
        >
          <div className="team-row">
            {shown.map(({ p, when }) => (
              <div key={p.name} className="nudge-item team-card">
                <Face p={p} size={40} />
                <strong>{p.name}</strong>
                <span className="tc-when">{when}</span>
                {agenda.has(p.name) ? (
                  <button className="btn btn-outline btn-lg added" disabled><Check /> Added to Agenda</button>
                ) : (
                  <button className="btn btn-outline btn-lg" onClick={() => addAgenda(p.name)}>Add to Agenda</button>
                )}
              </div>
            ))}
            <button className="team-next" aria-label="Next teammates" onClick={() => setStart((s) => s + 1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        </Nudge>

        <Nudge
          title="Share Feedback"
          illus={illusFeedback}
          text="Praise your teammate Review your self-form for the Performance review 2023 before 31-12-2023"
        >
          <div className="fb-actions">
            <button className="btn btn-outline" onClick={() => onToast('Praise sent to Jade Nunez')}>Praise a teammate</button>
            <button className="btn link-btn" onClick={() => onToast('Self-review form opened')}>Review self-form</button>
          </div>
        </Nudge>
      </div>
    </div>
  );
}
