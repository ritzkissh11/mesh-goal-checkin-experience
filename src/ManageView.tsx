import { useMemo, useState } from 'react';
import { type Goal, pct } from './data';
import { AddChildPlus, AddGoal, Company, ChevronDown, ChevronLeft, ChevronRight, CircleChevron, Download, Filter, GoalIcon, More, Plus, Search } from './icons';
import { Avatars, LineChart, ProgressCell, type ChartPoint } from './shared';
import { AddNewMenu, type CreateKind } from './AddNewMenu';

const xLabels = ['Apr 1', 'Apr 15', 'Apr 30', 'May 15', 'May 30', 'Jun 15', 'Jun 30', 'Jul 15', 'Jul 30', 'Aug 15', 'Aug 30', 'Sep 15', 'Sep 30', 'Oct 15', 'Oct 30', 'Nov 15', 'Nov 30', 'Dec'];
const series = [0, 18, 22, 19, 22, 18, 36, 41, 38, 36, 56, 70, 57, 64, 80, 82];

type MetricFilter = null | 'no-checkins' | 'at-risk';

export function ManageView({ goals, onOpenGoal, onCreate }: { goals: Goal[]; onOpenGoal: (id: string) => void; onCreate: (k: CreateKind) => void }) {
  const [addOpen, setAddOpen] = useState(false);
  const [lastKind, setLastKind] = useState<CreateKind | null>(null);
  const [distOpen, setDistOpen] = useState(true);
  const [metricsOpen, setMetricsOpen] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<MetricFilter>(null);
  const [page, setPage] = useState(0);
  const perPage = 10;

  const avg = goals.reduce((s, g) => s + pct(g), 0) / goals.length;
  const noCheckins = goals.filter((g) => !g.lastCheckIn);
  const atRisk = goals.filter((g) => g.status === 'At-risk' || g.status === 'Off-track');

  const points: ChartPoint[] = series.map((v, i) => ({
    label: xLabels[i],
    value: v,
    meta: { achieved: v, expected: +((i / (xLabels.length - 1)) * 100).toFixed(1), date: xLabels[i] },
  }));

  const visible = useMemo(() => {
    let list = goals;
    if (filter === 'no-checkins') list = noCheckins;
    if (filter === 'at-risk') list = atRisk;
    if (query.trim()) list = list.filter((g) => g.title.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [goals, filter, query, noCheckins, atRisk]);

  const pages = Math.max(1, Math.ceil(visible.length / perPage));
  const cur = Math.min(page, pages - 1);
  const rows = visible.slice(cur * perPage, cur * perPage + perPage);

  return (
    <>
      <section className="card section">
        <div className="section-head">
          <h3>
            <button className="toggle" aria-expanded={distOpen} aria-label="Toggle distribution" onClick={() => setDistOpen((o) => !o)}>
              <CircleChevron open={distOpen} />
            </button>
            Distribution
          </h3>
          {distOpen && (
            <button className="icon-btn" aria-label="Download chart" style={{ display: 'inline-flex', gap: 4 }}>
              <Download /> <ChevronDown size={14} />
            </button>
          )}
        </div>
        {distOpen && (
          <>
            <LineChart
              points={points}
              xLabels={xLabels}
              xTitle="Duration"
              renderTooltip={(p) => (
                <>
                  <div className="t-title">Average Progress</div>
                  <div className="t-row">
                    <div className="t-col"><div className="t-num">{p.value}%</div><div className="t-lbl">Achieved</div></div>
                    <div className="t-col"><div className="t-num">{p.meta?.expected}%</div><div className="t-lbl">Expected</div></div>
                  </div>
                  <div className="t-foot">Last check-in on {p.label}</div>
                </>
              )}
            />
            <div className="chart-legend"><i /> Check-ins</div>
          </>
        )}
      </section>

      <section className="card section">
        <div className="section-head">
          <h3>
            <button className="toggle" aria-expanded={metricsOpen} aria-label="Toggle metrics" onClick={() => setMetricsOpen((o) => !o)}>
              <CircleChevron open={metricsOpen} />
            </button>
            Metrics
          </h3>
        </div>
        {metricsOpen && (
          <div className="metrics">
            <div className="metric">
              <div className="m-body"><div className="m-label">Total no. of goals</div><div className="m-val">{goals.length}</div></div>
            </div>
            <div className="metric">
              <div className="m-body"><div className="m-label">No. of goals with no check-ins</div><div className="m-val">{noCheckins.length}</div></div>
              <button className="m-foot" onClick={() => { setFilter(filter === 'no-checkins' ? null : 'no-checkins'); setPage(0); }}>
                <Filter /> {filter === 'no-checkins' ? 'Clear filter' : 'Show filtered goals'}
              </button>
            </div>
            <div className="metric">
              <div className="m-body"><div className="m-label">No. of goals at-risk</div><div className="m-val">{atRisk.length}</div></div>
              <button className="m-foot" onClick={() => { setFilter(filter === 'at-risk' ? null : 'at-risk'); setPage(0); }}>
                <Filter /> {filter === 'at-risk' ? 'Clear filter' : 'Show filtered goals'}
              </button>
            </div>
            <div className="metric">
              <div className="m-body"><div className="m-label">Avg. progress percentage</div><div className="m-val">{avg.toFixed(2)}%</div></div>
            </div>
          </div>
        )}
      </section>

      <section className="card section">
        <div className="table-toolbar">
          <label className="search">
            <Search size={16} />
            <input placeholder="Search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} aria-label="Search goals" />
          </label>
          <div className="add-new">
            <button
              className="btn btn-primary btn-lg add-new-btn"
              aria-haspopup="menu"
              aria-expanded={addOpen}
              onClick={() => setAddOpen((o) => !o)}
            >
              <AddGoal /> Add New <ChevronDown size={16} />
            </button>
            {addOpen && (
              <AddNewMenu
                selected={lastKind}
                onClose={() => setAddOpen(false)}
                onPick={(k) => { setLastKind(k); setAddOpen(false); onCreate(k); }}
              />
            )}
          </div>
        </div>
        <table className="gtable">
          <thead>
            <tr>
              <th style={{ width: '50%' }}><div className="th">Goals <Filter /></div></th>
              <th><div className="th">Owners <Filter /></div></th>
              <th><div className="th">Progress <Filter /></div></th>
              <th style={{ width: 40 }}>Child</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((g) => (
              <tr key={g.id} className="clickable" onClick={() => onOpenGoal(g.id)}>
                <td>
                  <div className="goal-cell">
                    <span className="exp"><CircleChevron /></span>
                    <span className="gi"><GoalIcon /></span>
                    <div>
                      <div className="gt">{g.title}</div>
                      <div className="meta">
                        <Company /> {g.org} <span>•</span>
                        <span className="add-child" onClick={(e) => e.stopPropagation()}><AddChildPlus /> Add Child</span>
                        <ChevronDown size={14} />
                      </div>
                    </div>
                  </div>
                </td>
                <td style={{ verticalAlign: 'middle' }}><Avatars people={g.owners} extra={g.extraOwners} /></td>
                <td><ProgressCell status={g.status} percent={pct(g)} current={g.current} start={g.start} target={g.target} /></td>
                <td style={{ verticalAlign: 'middle' }}>
                  <button className="icon-btn" style={{ color: '#333' }} aria-label="Row actions" onClick={(e) => e.stopPropagation()}><More /></button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={4} style={{ textAlign: 'center', color: '#666', padding: 24 }}>No goals match.</td></tr>
            )}
          </tbody>
        </table>
        <div className="pager">
          <span>Rows per page <b style={{ margin: '0 6px 0 10px' }}>{perPage}</b><ChevronDown size={14} style={{ verticalAlign: 'middle' }} /></span>
          <span>
            <b>{visible.length ? cur * perPage + 1 : 0}-{cur * perPage + rows.length}</b> of <b>{visible.length}</b>
          </span>
          <span className="pg-btns">
            <button aria-label="Previous page" disabled={cur === 0} onClick={() => setPage(cur - 1)}><ChevronLeft size={12} /></button>
            <button aria-label="Next page" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}><ChevronRight size={12} /></button>
          </span>
        </div>
      </section>
    </>
  );
}
