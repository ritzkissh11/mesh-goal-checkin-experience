import { useState, type ReactNode } from 'react';
import { type Goal, type Person, pct, people } from './data';
import { Check, ChevronDown, ChevronRight, More } from './icons';
import { Avatar, statusClass } from './shared';
import profile from './assets/profile.png';
import pattern from './assets/card-pattern.png';
import mavenHead from './assets/maven-head.png';
import illusGoals from './assets/illus-goals.png';
import illusTeam from './assets/illus-team.png';
import illusFeedback from './assets/illus-feedback.png';
import illusReviews from './assets/illus-reviews.png';

// The sample data is dated May 2024, so "today" for the prototype is pinned to match it.
const PROTOTYPE_TODAY = '2024-05-24';
const DAY = 864e5;
const CHECKIN_EVERY_DAYS = 14;

const manager: Person = { name: 'Jasper Daniels', initials: 'JD', color: '#6b8fa8' };
const jade: Person = { name: 'Jade Nunez', initials: 'JN', color: '#b07a8a' };

const GoalTarget = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#475467" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13.5 8A5.5 5.5 0 1 1 8 2.5" /><path d="M10.6 8A2.6 2.6 0 1 1 8 5.4" /><path d="M8 8l5-5M11 2.8h2.2V5" />
  </svg>
);
const Clock = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#98A2B3" strokeLinecap="round" aria-hidden="true">
    <circle cx="6" cy="6" r="4.75" /><path d="M6 3.5V6l1.5 1" />
  </svg>
);

function Face({ p, size = 40 }: { p: Person; size?: number }) {
  return p === people.me
    ? <img className="face" src={profile} width={size} height={size} alt="" />
    : <Avatar p={p} size={size} />;
}

function Nudge({ title, illus, text, children }: { title: string; illus: string; text: string; children?: ReactNode }) {
  return (
    <section className="nudge">
      <div className="nudge-sum">
        <img src={illus} width={64} height={66} alt="" />
        <div className="nudge-copy">
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <button className="icon-btn kebab" aria-label={`${title} options`}><More size={18} /></button>
      </div>
      {children}
    </section>
  );
}

/** One person row inside a nudge: avatar, name • context, a grey detail line, an action button. */
function PersonRow({
  p, name, context, detail, clock = true, action, done, doneLabel, onAction,
}: {
  p: Person; name?: string; context: string; detail: string; clock?: boolean;
  action: string; done?: boolean; doneLabel?: string; onAction: () => void;
}) {
  return (
    <div className="nudge-item prow">
      <Face p={p} />
      <div className="prow-main">
        <div className="prow-top"><strong>{name ?? p.name}</strong><span> • {context}</span></div>
        <div className={`prow-detail ${clock ? '' : 'plain'}`}>{clock && <Clock />}<span>{detail}</span></div>
      </div>
      {done ? (
        <button className="btn btn-outline btn-lg done" disabled><Check /> {doneLabel}</button>
      ) : (
        <button className="btn btn-outline btn-lg" onClick={onAction}>{action}</button>
      )}
    </div>
  );
}

const reviews = [
  { id: 'r-self', p: people.me, name: 'Self Review', context: 'You' },
  { id: 'r-1', p: people.me, context: 'Engineering Manager' },
  { id: 'r-2', p: people.me, context: 'Engineering Manager' },
  { id: 'r-3', p: jade, context: 'Sales Lead' },
  { id: 'r-4', p: people.sibley, context: 'Product Designer' },
];
const feedbackAsks = [
  { id: 'f-1', p: people.me, context: 'Engineering Manager' },
  { id: 'f-2', p: jade, context: 'Engineering Manager' },
];

/** Home page (Figma 298:25547): profile card + "Maven Recommends" nudges. */
export function HomeView({
  goals,
  role,
  onOpenGoal,
  onViewPerformance,
  onToast,
}: {
  goals: Goal[];
  role: string;
  onOpenGoal: (id: string) => void;
  onViewPerformance: () => void;
  onToast: (msg: string) => void;
}) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [moreReviews, setMoreReviews] = useState(false);
  const mark = (id: string, msg: string) => { setDone((s) => new Set(s).add(id)); onToast(msg); };

  // Goal check-in: the goal most in need of a check-in (overdue first, riskiest first).
  const today = new Date(PROTOTYPE_TODAY).getTime();
  const overdueDays = (g: Goal) =>
    g.lastCheckIn ? Math.floor((today - new Date(g.lastCheckIn).getTime()) / DAY) - CHECKIN_EVERY_DAYS : Infinity;
  const risk = (g: Goal) => (g.status === 'Off-track' ? 0 : g.status === 'At-risk' ? 1 : 2);
  const due = goals.filter((g) => overdueDays(g) > 0).sort((a, b) => risk(a) - risk(b));
  const focus = due.find((g) => g.lastCheckIn) ?? due[0];
  const pending = focus ? overdueDays(focus) : 0;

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
          <dt><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 4h9v6h-9zM4.5 4V2.5h3V4" fill="none" stroke="#667085" strokeWidth="1.1" /></svg> Role:</dt>
          <dd>Sales Representatives</dd>
          <dt><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2.5" y="5.5" width="7" height="5" rx="1" fill="none" stroke="#667085" strokeWidth="1.1" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" fill="none" stroke="#667085" strokeWidth="1.1" /></svg> Manager:</dt>
          <dd><Avatar p={manager} size={24} /> {manager.name}</dd>
        </dl>
        <button className="pcard-link" onClick={onViewPerformance}>View My Performance <ChevronRight size={14} /></button>
      </aside>

      <div className="nudges">
        <header className="nudges-head">
          <img src={mavenHead} width={44} height={44} alt="" />
          <h2>Maven Recommends</h2>
        </header>

        <Nudge
          title="Cascade your Goals"
          illus={illusGoals}
          text="Showcase how you’ll achieve your goals or bring clarity for contributors by calling out specific initiatives that need to be carried out to achieve goals."
        >
          {focus ? (
            <div className="nudge-item goal-nudge">
              <div className="gn-title"><GoalTarget /> {focus.title}</div>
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
              <div className="gn-due">
                <Clock />
                <span>
                  {focus.lastCheckIn
                    ? `Your goal is pending check-in ${pending} day${pending === 1 ? '' : 's'}`
                    : 'Your goal has no check-ins yet'}
                </span>
              </div>
            </div>
          ) : (
            <div className="nudge-item goal-nudge caught-up"><Check /> All your goals have a recent check-in.</div>
          )}
        </Nudge>

        <Nudge
          title="Know your team better"
          illus={illusTeam}
          text="Some people have recently joined your team. Ask about your teammate's greatest superpowers / strengths that you should know about."
        >
          <PersonRow
            p={people.me}
            context="Jun 20, 2019 • 3:30 PM"
            detail="Openly share achievements, challenges, and growth areas during your next 1:1."
            action="Add Agenda"
            done={done.has('agenda')}
            doneLabel="Added"
            onAction={() => mark('agenda', 'Added to your 1:1 agenda')}
          />
        </Nudge>

        <Nudge
          title="Feedback Request Pending"
          illus={illusFeedback}
          text="A few of your colleagues have requested feedback from you. Please share your recent experience of working with them. Make sure your feedback and relevant to the context, and offer actionable suggestions wherever possible."
        >
          {feedbackAsks.map((f) => (
            <PersonRow
              key={f.id}
              p={f.p}
              context={f.context}
              detail="Dear Sibley, I would greatly appreciate your feedback on the project we worked on last quarter."
              action="Share Feedback"
              done={done.has(f.id)}
              doneLabel="Shared"
              onAction={() => mark(f.id, `Feedback shared with ${f.p.name}`)}
            />
          ))}
        </Nudge>

        <Nudge
          title="Reviews pending on you!"
          illus={illusReviews}
          text="Review the peer forms by providing them with relevant feedback. This can help them gain insights into their performance and improve skills for future success."
        >
          {(moreReviews ? reviews : reviews.slice(0, 3)).map((r) => (
            <PersonRow
              key={r.id}
              p={r.p}
              name={r.name}
              context={r.context}
              clock={false}
              detail="Performance review 2022 • Due by Jun 20, 2019"
              action={done.has(r.id) ? 'Continue Review' : 'Start Review'}
              onAction={() => mark(r.id, r.name ? 'Self review started' : `Review for ${r.p.name} started`)}
            />
          ))}
          <button className="view-more" aria-expanded={moreReviews} onClick={() => setMoreReviews((m) => !m)}>
            {moreReviews ? 'View Less' : 'View More'}{' '}
            <ChevronDown size={16} style={moreReviews ? { transform: 'rotate(180deg)' } : undefined} />
          </button>
        </Nudge>
      </div>
    </div>
  );
}
