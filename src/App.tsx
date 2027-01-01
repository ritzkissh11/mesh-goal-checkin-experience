import { useCallback, useRef, useState } from 'react';
import { BulkCheckin, type Draft } from './BulkCheckin';
import { GoalDrawer, type CheckInInput } from './GoalDrawer';
import type { GoalSuggestion } from './MavenPanel';
import { ManageView } from './ManageView';
import type { CreateKind } from './AddNewMenu';
import { CreateGoal, CreateObjective, type NewGoalInput, type NewKeyResult } from './CreatePanels';
import { PageHeader } from './PageHeader';
import { Shell, type Page, type Role } from './Shell';
import { HomeView } from './HomeView';
import { type Goal, type HistoryEntry, initialGoals, people } from './data';
import { Check } from './icons';

const today = () => new Date().toISOString().slice(0, 10);

function applyCheckIn(g: Goal, input: CheckInInput): Goal {
  const entry: HistoryEntry = {
    id: `h-${Date.now()}-${g.id}`,
    author: people.me,
    date: today(),
    progress: input.current,
    status: input.status,
    comment: input.comment || `Updated progress to ${Math.round((input.current / g.target) * 100)}%`,
    praise: input.praise,
  };
  return { ...g, status: input.status, current: input.current, lastCheckIn: new Date().toISOString(), history: [...g.history, entry] };
}

export default function App() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [intent, setIntent] = useState('manage');
  const [openGoal, setOpenGoal] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [creating, setCreating] = useState<CreateKind | null>(null);
  const [page, setPage] = useState<Page>('goals');
  const [role, setRole] = useState<Role>('Individual');
  const [lastUpdate, setLastUpdate] = useState<{ date: string; count: number } | null>({ date: '2024-06-23', count: 30 });

  const toastTimer = useRef<number>();
  const flash = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3000);
  };

  const onSaveBulk = (drafts: Record<string, Draft>) => {
    const ids = Object.keys(drafts);
    setGoals((gs) =>
      gs.map((g) =>
        drafts[g.id]
          ? applyCheckIn(g, { status: drafts[g.id].status, current: Number(drafts[g.id].current), comment: drafts[g.id].comment.trim(), praise: false })
          : g,
      ),
    );
    setLastUpdate({ date: today(), count: ids.length });
    setIntent('manage');
    flash(`${ids.length} goal${ids.length === 1 ? '' : 's'} checked in successfully`);
  };

  const onCheckIn = (id: string, input: CheckInInput) => {
    setGoals((gs) => gs.map((g) => (g.id === id ? applyCheckIn(g, input) : g)));
    flash('Check-in saved');
  };

  const onApplySuggestion = (id: string, sug: GoalSuggestion) => {
    setGoals((gs) =>
      gs.map((g) =>
        g.id === id
          ? { ...g, title: sug.title.trim(), start: sug.start, target: sug.target, unit: sug.unit, metric: sug.metric, period: sug.period }
          : g,
      ),
    );
    flash('Goal updated with Mesh Maven’s suggestion');
  };

  const closeDrawer = useCallback(() => setOpenGoal(null), []);
  const closeCreate = useCallback(() => setCreating(null), []);
  const parents = goals.map((g) => g.title);
  const toGoal = (input: NewGoalInput, n = 0): Goal => ({
    id: `new-${Date.now()}-${n}`,
    title: input.title,
    org: 'ABC Corp.',
    owners: [people.me],
    extraOwners: 0,
    status: 'Not started',
    start: input.start,
    target: input.target,
    current: input.start,
    unit: input.unit,
    metric: input.metric,
    period: input.period,
    lastCheckIn: null,
    history: [],
  });
  const onCreateSave = (input: NewGoalInput) => {
    setGoals((gs) => [toGoal(input), ...gs]);
    setCreating(null);
    flash(`${input.kind === 'objective' ? 'Objective' : 'Goal'} “${input.title}” added`);
  };
  const onObjectiveSave = (obj: NewGoalInput, krs: NewKeyResult[]) => {
    const rows = [obj, ...krs.map((k) => ({ kind: 'goal' as const, title: k.title, parent: obj.title, period: obj.period, start: k.start, target: k.target, unit: k.unit }))];
    setGoals((gs) => [...rows.map((r, i) => toGoal(r, i)), ...gs]);
    setCreating(null);
    flash(`Objective “${obj.title}” added${krs.length ? ` with ${krs.length} key result${krs.length === 1 ? '' : 's'}` : ''}`);
  };
  const goal = goals.find((g) => g.id === openGoal);
  const checkinMode = intent === 'checkin';

  return (
    <Shell page={page} onNavigate={setPage} role={role} onRole={setRole}>
      {page === 'home' ? (
        <HomeView goals={goals} role={role} onOpenGoal={setOpenGoal} onViewPerformance={() => setPage('goals')} onToast={flash} />
      ) : (
      <div className="stack">
        <PageHeader intent={intent} onIntent={setIntent} compact={checkinMode} />
        {checkinMode ? (
          <BulkCheckin
            key="bulk"
            goals={goals}
            lastUpdate={lastUpdate}
            onCancel={() => setIntent('manage')}
            onSave={onSaveBulk}
            onOpenGoal={setOpenGoal}
          />
        ) : (
          <ManageView goals={goals} onOpenGoal={setOpenGoal} onCreate={setCreating} />
        )}
      </div>
      )}
      {goal && <GoalDrawer goal={goal} onClose={closeDrawer} onCheckIn={onCheckIn} onApplySuggestion={onApplySuggestion} />}
      {creating === 'goal' && <CreateGoal parents={parents} onClose={closeCreate} onSave={onCreateSave} />}
      {creating === 'objective' && (
        <CreateObjective parents={parents} onClose={closeCreate} onSave={onObjectiveSave} />
      )}
      {toast && (
        <div className="toast" role="status"><Check /> {toast}</div>
      )}
    </Shell>
  );
}
