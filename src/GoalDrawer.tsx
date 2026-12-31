import { useEffect, useRef, useState, type KeyboardEvent as RKE, type PointerEvent as RPE } from 'react';
import { type Goal, type Status, STATUSES, people, pct, shortDate } from './data';

import {
  Arrow, Calendar, CheckCircle, ChevronDown, ChildAlign, CircleChevron, Close, Details, Doc, Flag, Gif, GoalIcon, Hash,
  History as HistoryIcon, IdCard, Info, Initiatives, More, Org, ParentAlign, Picture, Plus, Realign, Smile, Sort, Tag, Trend, Users,
} from './icons';
import { Avatar, Avatars, LineChart, statusClass } from './shared';
import { MavenPanel, type GoalSuggestion } from './MavenPanel';
import askMaven from './assets/ask-maven.png';

export interface CheckInInput {
  status: Status;
  current: number;
  comment: string;
  praise: boolean;
}

const tabs = [
  { id: 'checkin', label: 'Check-in', icon: <CheckCircle /> },
  { id: 'history', label: 'History', icon: <HistoryIcon /> },
  { id: 'details', label: 'Details', icon: <Details /> },
  { id: 'parent', label: 'Parent Alignment', icon: <ParentAlign /> },
  { id: 'child', label: 'Child Alignment', icon: <ChildAlign /> },
  { id: 'initiatives', label: 'Initiatives', icon: <Initiatives /> },
];

const fmtValue = (v: number, unit: string) => (unit === '($)' ? '$' + v : unit === '#' ? String(v) : v + '%');

function timeAgo(iso: string | null, now: number) {
  if (!iso) return 'never';
  const t = new Date(iso.length === 10 ? iso + 'T00:00:00' : iso).getTime();
  const mins = Math.max(0, Math.round((now - t) / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} minute${mins === 1 ? '' : 's'} ago`;
  const h = Math.round(mins / 60);
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`;
  const d = Math.round(h / 24);
  if (d > 30) return `${new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  return `${d} day${d === 1 ? '' : 's'} ago`;
}

function Slider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const fromEvent = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    onChange(Math.round(Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * 100));
  };
  const down = (e: RPE) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    fromEvent(e.clientX);
  };
  const move = (e: RPE) => {
    if (e.buttons & 1) fromEvent(e.clientX);
  };
  const key = (e: RKE) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(100, value + 1));
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(0, value - 1));
  };
  return (
    <div className="sl-row">
      <div className="sl-track" ref={ref} onPointerDown={down} onPointerMove={move}>
        <div className="sl-fill" style={{ width: `${value}%` }} />
        <div
          className="sl-thumb"
          style={{ left: `${value}%` }}
          role="slider"
          tabIndex={0}
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          onKeyDown={key}
        >
          ‹›
        </div>
      </div>
      <span className="sl-pct">{value}%</span>
    </div>
  );
}

export function GoalDrawer({
  goal,
  onClose,
  onCheckIn,
  onApplySuggestion,
}: {
  goal: Goal;
  onClose: () => void;
  onCheckIn: (id: string, input: CheckInInput) => void;
  onApplySuggestion: (id: string, s: GoalSuggestion) => void;
}) {
  const [mavenOpen, setMavenOpen] = useState(false);
  const [status, setStatus] = useState<Status>(goal.status);
  const [current, setCurrent] = useState<number>(goal.current);
  const [comment, setComment] = useState('');
  const [praise, setPraise] = useState(false);
  const [active, setActive] = useState('checkin');
  const [now, setNow] = useState(Date.now());
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset the form whenever the goal's saved state changes (e.g. after a check-in).
  useEffect(() => {
    setStatus(goal.status);
    setCurrent(goal.current);
    setComment('');
    setPraise(false);
  }, [goal.id, goal.status, goal.current, goal.history.length]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (mavenRef.current) setMavenOpen(false);
      else onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => { clearInterval(t); document.removeEventListener('keydown', onKey); };
  }, [onClose]);
  const mavenRef = useRef(false);
  mavenRef.current = mavenOpen;

  // Highlight the tab of the section currently in view.
  useEffect(() => {
    const root = scrollRef.current!;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace('sec-', ''));
      },
      { root, rootMargin: '0px 0px -70% 0px' },
    );
    root.querySelectorAll('[id^="sec-"]').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const jump = (id: string) => {
    setActive(id);
    const el = document.getElementById(`sec-${id}`);
    if (el && scrollRef.current) scrollRef.current.scrollTo({ top: el.offsetTop - 4, behavior: 'smooth' });
  };

  const percent = pct({ current, target: goal.target });
  const dirty = status !== goal.status || current !== goal.current || comment.trim() !== '';

  const histPoints = goal.history.map((h) => ({ label: shortDate(h.date), value: Math.min(100, Math.round((h.progress / goal.target) * 100)) }));
  const histLabels = histPoints.length > 1 ? histPoints.map((p) => p.label) : ['Start', ...histPoints.map((p) => p.label), ''].slice(0, 2);
  const feed = [...goal.history].filter((h) => h.comment).reverse();

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <aside className={`drawer ${mavenOpen ? 'with-maven' : ''}`} role="dialog" aria-modal="true" aria-label={goal.title}>
        <button className="drawer-close" aria-label="Close" onClick={onClose}><Close size={14} /></button>
        <div className="drawer-top">
          <div className="t">
            <div className="parent"><Flag /> Ensure the operational success of our technical team</div>
            <button
              className={`title title-btn ${mavenOpen ? 'active' : ''}`}
              title="Generate this goal with Mesh Maven"
              aria-expanded={mavenOpen}
              onClick={() => setMavenOpen(true)}
            >
              <GoalIcon /> <span>{goal.title}</span>
            </button>
          </div>
          {mavenOpen && (
            <button className="ask-maven-btn" aria-label="Ask Maven" onClick={() => setMavenOpen(true)}>
              <img src={askMaven} width={36} height={35} alt="" />
            </button>
          )}
          <button className="icon-btn" style={{ color: '#333', alignSelf: 'flex-start' }} aria-label="Goal actions"><More /></button>
        </div>
        <div className="drawer-body">
          <div className={`drawer-main ${mavenOpen ? 'dimmed' : ''}`} {...(mavenOpen ? { inert: '' } : {})}>
          <nav className="drawer-tabs" aria-label="Goal sections">
            {tabs.map((t) => (
              <button key={t.id} className={`drawer-tab ${active === t.id ? 'active' : ''}`} onClick={() => jump(t.id)}>
                {t.icon}
                {t.label}
              </button>
            ))}
          </nav>
          <div className="drawer-scroll" ref={scrollRef}>
            {/* ---- Check-in ---- */}
            <section id="sec-checkin" className="dcard">
              <div className="dcard-head"><h4>Check-in</h4></div>
              <div className="checkin-box">
                <div className="ci-row">
                  <div className="ci-field">
                    <label htmlFor="achieved">Achieved Value</label>
                    <div className="ctl">
                      <input
                        id="achieved"
                        inputMode="decimal"
                        value={current}
                        style={{ width: `${String(current).length + 0.6}ch`, flex: 'none' }}
                        onChange={(e) => {
                          const n = Number(e.target.value.replace(/[^\d.]/g, ''));
                          if (Number.isFinite(n)) setCurrent(Math.min(goal.target, n));
                        }}
                      />
                      <span style={{ color: '#333', flex: 1 }} onClick={() => document.getElementById('achieved')?.focus()}>M</span>
                    </div>
                  </div>
                  <div className="ci-field" style={{ padding: '0 12px' }}>
                    <label htmlFor="status">Status</label>
                    <div className="ctl">
                      <select id="status" className={statusClass(status)} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="slider">
                  <label>Progress</label>
                  <Slider value={percent} onChange={(v) => setCurrent(Math.round((v / 100) * goal.target))} />
                  <div className="sl-range"><span>#0</span><span>#{goal.target}</span></div>
                </div>
                <div className="rtf">
                  <textarea aria-label="Check-in comment" placeholder="Enter comments here..." value={comment} onChange={(e) => setComment(e.target.value)} />
                  <div className="tools">
                    <button className="praise" role="switch" aria-checked={praise} onClick={() => setPraise((p) => !p)}>
                      <span className={`switch ${praise ? 'on' : ''}`} /> Praise
                    </button>
                    <span className="sep" />
                    <button aria-label="Emoji" onClick={() => setComment((c) => c + ' 🎉')}><Smile /></button>
                    <button aria-label="GIF"><Gif /></button>
                    <button aria-label="Image"><Picture /></button>
                  </div>
                </div>
                <div className="ci-foot">
                  <div className="note">
                    <Info style={{ marginTop: 1 }} />
                    <div>
                      Last Check-in: {timeAgo(goal.lastCheckIn, now)}.
                      {dirty && <div className="warn">Click 'Check-in' to save your changes</div>}
                    </div>
                  </div>
                  <button className="btn btn-primary" disabled={!dirty} onClick={() => onCheckIn(goal.id, { status, current, comment: comment.trim(), praise })}>
                    Check-in
                  </button>
                </div>
              </div>
            </section>

            {/* ---- History ---- */}
            <section id="sec-history" className="dcard">
              <div className="dcard-head"><h4>History</h4></div>
              <div className="hist-chart">
                {histPoints.length ? (
                  <LineChart points={histPoints} xLabels={histLabels} area color="#44812f" height={140} width={480} xTitle="Time" />
                ) : (
                  <p style={{ color: '#666', fontSize: 13, padding: '8px 4px' }}>No check-ins yet. Your first check-in will appear here.</p>
                )}
              </div>
              <div className="hist-list">
                {feed.map((h) => (
                  <div key={h.id} className={`hist-item ${h.comment.includes('@') || h.praise ? '' : 'plain'}`}>
                    <div className="hh">
                      {(h.comment.includes('@') || h.praise) && <Avatar p={h.author} size={32} />}
                      <b>{h.author.name.split(' ')[0]}</b>
                      {h.praise && <span className="praise-badge">★ Praise</span>}
                      {!h.comment.includes('@') && <span>: {h.comment}</span>}
                      <span className="date">{shortDate(h.date)}</span>
                      <button aria-label="Entry actions" style={{ color: '#333' }}><More size={16} /></button>
                    </div>
                    {h.comment.includes('@') && (
                      <div className="hb">
                        {h.comment.split(/(@\w+(?:\s\w+)?)/g).map((p, i) => (p.startsWith('@') ? <span key={i} className="mention">{p}</span> : p))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button className="view-all">View full history <Arrow /></button>
            </section>

            {/* ---- Details ---- */}
            <section id="sec-details" className="dcard">
              <div className="dcard-head"><h4>Details</h4><button className="btn btn-outline">Change Details</button></div>
              <div className="detail-list">
                <div className="dl"><Sort />Elevate our brand presence in order to attract</div>
                <div className="dl"><Calendar />Q4 2023 : Oct 01, 2023 to Dec 31, 2023</div>
                <div className="dl split">
                  <span className="dl"><Users /><Avatar p={people.me} size={20} /> {people.me.name}</span>
                  <span className="dl"><Users />No Collaborators</span>
                </div>
                <div className="dl"><Users />Owners, Collaborators &amp; their Managers</div>
                <div className="dl"><Org />Department</div>
                <div className="dl"><IdCard />BD</div>
                <div className="dl"><Hash />{goal.metric ?? 'Story points'} : Start value {fmtValue(goal.start, goal.unit)} to Target value {fmtValue(goal.target, goal.unit)}</div>
                <div className="dl"><Trend />Dependent tracking computed as Average</div>
                <div className="dl"><Tag /><span><span className="pill">Engineering 23</span><span className="pill">Tech Team</span></span></div>
                <div className="dl"><Doc />Customer satisfaction forms one of our pillars of our strategy. Achieving NPS of 30 means we are good head and recognised in our industry.</div>
              </div>
            </section>

            {/* ---- Parent alignment ---- */}
            <section id="sec-parent" className="dcard">
              <div className="dcard-head"><h4>Parent Goal Alignment</h4><button className="btn btn-outline"><Realign /> Realign</button></div>
              {[0, 1].map((i) => (
                <div key={i} className="align-item" style={{ paddingLeft: 12 + i * 20 }}>
                  <div className="ai-title">{i ? <span style={{ color: '#999' }}>→</span> : null}<GoalIcon /> {i ? 'Build a team of high performing developers in order to attract new prospects and create a fiercely loyal customer following' : 'Elevate our brand presence in order to attract new prospects and create a fiercely loyal customer following'}</div>
                  <div className="ai-meta"><Avatars people={goal.owners} extra={4} /><span className="right"><span className="status-pill on-track">On-track</span> 68%</span></div>
                </div>
              ))}
            </section>

            {/* ---- Child alignment ---- */}
            <section id="sec-child" className="dcard">
              <div className="dcard-head">
                <h4>Child Goal Alignment</h4>
                <span className="btn-split"><button className="btn btn-outline"><Plus /> Add Child Goal</button><button className="btn btn-outline" aria-label="More add options"><ChevronDown size={14} /></button></span>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="align-item" style={{ paddingLeft: 12 + i * 20 }}>
                  <div className="ai-title">{i ? <span style={{ color: '#999' }}>→</span> : null}<GoalIcon /> Build a team of high performing developers in order to attract new prospects and create a fiercely loyal customer following</div>
                  <div className="ai-meta"><Avatars people={goal.owners} extra={4} /><span className="right"><span className="status-pill off-track">Off-track</span> 68%</span></div>
                </div>
              ))}
            </section>

            {/* ---- Initiatives ---- */}
            <section id="sec-initiatives" className="dcard">
              <div className="dcard-head"><h4>Initiatives</h4><button className="btn btn-outline"><Plus /> Add New Initiative</button></div>
              {[
                { t: 'Continuous check-ins on SLA dashboards and OKRs with the team', s: 'Delayed', d: 'Dec 28, 2022' },
                { t: 'Continuous check-ins on SLA dashboards and OKRs with the team', s: 'Delayed', d: 'Dec 27, 2022', sub: true },
                { t: 'Continuous check-ins on SLA dashboards and OKRs with the team', s: 'Completed', d: 'Dec 26, 2022', done: true },
                { t: 'Continuous check-ins on SLA dashboards and OKRs with the team', s: 'Delayed', d: 'Dec 24, 2022' },
                { t: 'Proactively share weekly project progress tracker with the team this month', s: 'Delayed', d: 'Dec 23, 2022' },
              ].map((x, i) => (
                <div key={i} className="align-item" style={{ paddingLeft: x.sub ? 32 : 12, borderTop: i ? '1px solid #ebeff3' : 0 }}>
                  <div className="ai-title">
                    <span style={{ color: '#0d819f' }}><CircleChevron open={i === 0} size={16} /></span>
                    <span className={x.done ? 'done-strike' : ''} style={{ flex: 1 }}>{x.t}</span>
                    <More size={16} />
                  </div>
                  <div className="ai-meta"><Avatars people={goal.owners} extra={4} /><span className="right"><span className={`status-pill ${statusClass(x.s)}`}>{x.s}</span> <b>{x.d}</b></span></div>
                </div>
              ))}
            </section>
          </div>
          </div>
          {mavenOpen && (
            <MavenPanel
              goal={goal}
              onClose={() => setMavenOpen(false)}
              onApply={(sug) => {
                onApplySuggestion(goal.id, sug);
                setMavenOpen(false);
              }}
            />
          )}
        </div>
      </aside>
    </>
  );
}
