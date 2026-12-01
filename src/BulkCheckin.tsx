import { useState } from 'react';
import { type Goal, type Status, STATUSES, formatDate } from './data';
import { Arrow, ChevronDown, ChevronRight, CircleChevron, Company, Filter, GoalIcon, Info, SaveIcon } from './icons';
import { Avatars, statusClass } from './shared';

export interface Draft {
  status: Status;
  current: string;
  comment: string;
}

export function isDirty(g: Goal, d: Draft) {
  return d.status !== g.status || Number(d.current) !== g.current || d.comment.trim() !== '';
}

function validProgress(g: Goal, v: string) {
  if (v.trim() === '') return false;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 && n <= g.target * 2;
}

/** Renders comment text with @mentions highlighted (used when the field isn't focused). */
function MentionText({ text }: { text: string }) {
  const parts = text.split(/(@\w+(?:\s\w+)?)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('@') ? <span key={i} className="mention">{p}</span> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

function CommentField({ value, onChange, goalTitle }: { value: string; onChange: (v: string) => void; goalTitle: string }) {
  const [focused, setFocused] = useState(false);
  if (!focused && value.trim()) {
    return (
      <div
        tabIndex={0}
        role="textbox"
        aria-label={`Comment for ${goalTitle}`}
        onFocus={() => setFocused(true)}
        onClick={() => setFocused(true)}
        style={{ width: 156, height: 42, overflow: 'hidden', borderBottom: '1px solid #333', lineHeight: '20px', fontSize: 14, cursor: 'text', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}
      >
        <MentionText text={value} />
      </div>
    );
  }
  return (
    <textarea
      autoFocus={focused}
      aria-label={`Comment for ${goalTitle}`}
      placeholder="Add comments or praise"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export function BulkCheckin({
  goals,
  lastUpdate,
  onCancel,
  onSave,
  onOpenGoal,
}: {
  goals: Goal[];
  lastUpdate: { date: string; count: number } | null;
  onCancel: () => void;
  onSave: (drafts: Record<string, Draft>) => void;
  onOpenGoal: (id: string) => void;
}) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>(() =>
    Object.fromEntries(goals.map((g) => [g.id, { status: g.status, current: String(g.current), comment: '' }])),
  );

  const set = (id: string, patch: Partial<Draft>) => setDrafts((d) => ({ ...d, [id]: { ...d[id], ...patch } }));
  const dirtyIds = goals.filter((g) => isDirty(g, drafts[g.id])).map((g) => g.id);
  const invalid = goals.some((g) => !validProgress(g, drafts[g.id].current));
  const canSave = dirtyIds.length > 0 && !invalid;

  return (
    <section className="card bulk">
      <div className="bulk-scroll">
        <table className="gtable">
          <thead>
            <tr>
              <th style={{ width: '38%' }}><div className="th">Goals <Filter /></div></th>
              <th style={{ width: '15%' }}><div className="th">Owners <Filter /></div></th>
              <th style={{ width: '11%' }}><div className="th">Status <Filter /></div></th>
              <th style={{ width: '16%' }}><div className="th">Progress <Filter /></div></th>
              <th><div className="th">Comments <Filter /></div></th>
            </tr>
          </thead>
          <tbody>
            {goals.map((g) => {
              const d = drafts[g.id];
              const ok = validProgress(g, d.current);
              return (
                <tr key={g.id} className={dirtyIds.includes(g.id) ? 'dirty' : ''}>
                  <td>
                    <div className="goal-cell">
                      <span className="exp"><CircleChevron /></span>
                      <span className="gi"><GoalIcon /></span>
                      <div>
                        <div className="gt">{g.title}</div>
                        <div className="meta"><Company /> {g.org}</div>
                      </div>
                    </div>
                  </td>
                  <td><div style={{ paddingTop: 2 }}><Avatars people={g.owners} extra={g.extraOwners} /></div></td>
                  <td>
                    <div className="status-select" style={{ marginTop: 6 }}>
                      <select
                        aria-label={`Status for ${g.title}`}
                        className={`status-text ${statusClass(d.status)}`}
                        value={d.status}
                        onChange={(e) => set(g.id, { status: e.target.value as Status })}
                      >
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                      <ChevronDown size={16} />
                    </div>
                  </td>
                  <td>
                    <div className="prog-input">
                      <div className="lbl">Progress<b>*</b></div>
                      <div className="row">
                        <input
                          inputMode="decimal"
                          aria-label={`Progress for ${g.title}`}
                          aria-invalid={!ok}
                          className={ok ? '' : 'invalid'}
                          value={d.current}
                          onChange={(e) => set(g.id, { current: e.target.value.replace(/[^\d.]/g, '') })}
                        />
                        <b>#</b>
                      </div>
                      <div className="range"><span>#{g.start}</span><Arrow /><span>#{g.target}</span></div>
                    </div>
                  </td>
                  <td>
                    <div className="comment-input">
                      <CommentField value={d.comment} onChange={(v) => set(g.id, { comment: v })} goalTitle={g.title} />
                      <button className="last" onClick={() => onOpenGoal(g.id)}>
                        {g.lastCheckIn ? `Last Check-in ${formatDate(g.lastCheckIn)}` : 'No check-ins yet'} <ChevronRight size={10} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {lastUpdate && dirtyIds.length === 0 && (
        <div className="bulk-note">
          <Info /> Last update made was on {formatDate(lastUpdate.date)}, {lastUpdate.count} goal{lastUpdate.count === 1 ? '' : 's'} updated successfully.
        </div>
      )}
      <div className="bulk-foot">
        <button className="btn btn-outline btn-lg" onClick={onCancel}>Cancel</button>
        <div className="right">
          <span><b>{dirtyIds.length}/{goals.length}</b> Check-ins completed</span>
          <button
            className="btn btn-primary btn-lg"
            disabled={!canSave}
            title={invalid ? 'Fix the highlighted progress values' : undefined}
            onClick={() => onSave(Object.fromEntries(dirtyIds.map((id) => [id, drafts[id]])))}
          >
            <SaveIcon /> Save
          </button>
        </div>
      </div>
    </section>
  );
}
