export type Status = 'On-track' | 'At-risk' | 'Off-track' | 'Not started' | 'Completed';

export const STATUSES: Status[] = ['On-track', 'At-risk', 'Off-track', 'Not started', 'Completed'];

export interface Person {
  name: string;
  initials: string;
  color: string;
}

export interface HistoryEntry {
  id: string;
  author: Person;
  date: string; // ISO
  progress: number;
  status: Status;
  comment: string;
  praise: boolean;
}

export interface Goal {
  id: string;
  title: string;
  org: string;
  owners: Person[];
  extraOwners: number;
  status: Status;
  start: number;
  target: number;
  current: number;
  unit: string;
  metric?: string; // what the key result measures, e.g. "Story points completed"
  period?: string;
  lastCheckIn: string | null; // ISO date of the latest check-in
  history: HistoryEntry[];
}

const P = (name: string, color: string): Person => ({
  name,
  initials: name
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase(),
  color,
});

export const people = {
  karan: P('Karan Mehta', '#b07a5a'),
  bianca: P('Bianca Hardy', '#7a8fb0'),
  sibley: P('Sibley Jones', '#8d6fa8'),
  arya: P('Arya Stark', '#a08a5a'),
  shawney: P('Shawney Lee', '#5a9a8a'),
  me: P('Kiran Rao', '#c0846a'),
};

const owners = [people.karan, people.bianca, people.sibley];

const titles = [
  '40% MAUs across 100+ company',
  'Increase revenue and optimize sales processes to ensure',
  'Keep the company financially stable and set up for',
  'Deliver a "must have" product in order to delight customers',
  'Build a best-in-class company culture to attract employees',
  '100% of necessary compliancy & regulatory rules are defined and followed',
  'Reduce customer churn below 5% in every region',
  'Launch self-serve onboarding for SMB accounts',
  'Achieve NPS of 30 across enterprise customers',
  'Ship the new analytics platform to general availability',
  'Hire and onboard 20 engineers across product teams',
  'Cut infrastructure cost per active user by 15%',
];

function seedHistory(goalIdx: number, current: number): HistoryEntry[] {
  // Gentle progress curve ending at `current`, one entry per sprint.
  const dates = ['2024-04-01', '2024-04-08', '2024-04-15', '2024-04-29', '2024-05-06', '2024-05-13', '2024-05-20', '2024-05-23'];
  const shape = [0, 0.16, 0.17, 0.17, 0.17, 0.46, 0.75, 1];
  return dates.map((d, i) => ({
    id: `h${goalIdx}-${i}`,
    author: i % 2 ? people.karan : people.sibley,
    date: d,
    progress: Math.round(current * shape[i]),
    status: 'On-track' as Status,
    comment: [
      '',
      '',
      '',
      'Updated progress to ' + Math.round(current * shape[i]) + '%',
      '@Bianca Hardy please give an update, great job in the last sprint',
      'Updated progress to ' + Math.round(current * shape[i]) + '%',
      '@Bianca Hardy please give an update, great job in the last sprint',
      'Updated progress to ' + current + '%',
    ][i],
    praise: false,
  }));
}

// The first five rows mirror the Figma screens; the rest add variety so the
// metrics (at-risk, no check-ins, average progress) have something to count.
const seeds: { status: Status; current: number; last: string | null }[] = [
  { status: 'On-track', current: 78, last: '2024-05-23' },
  { status: 'On-track', current: 78, last: '2024-05-23' },
  { status: 'On-track', current: 78, last: '2024-05-23' },
  { status: 'On-track', current: 78, last: '2024-05-23' },
  { status: 'On-track', current: 78, last: '2024-05-23' },
  { status: 'At-risk', current: 34, last: '2024-05-20' },
  { status: 'Off-track', current: 12, last: null },
  { status: 'At-risk', current: 25, last: '2024-05-13' },
  { status: 'Not started', current: 0, last: null },
  { status: 'At-risk', current: 41, last: '2024-05-06' },
  { status: 'Off-track', current: 18, last: null },
  { status: 'At-risk', current: 30, last: null },
];

export const initialGoals: Goal[] = titles.map((title, i) => ({
  id: `g${i + 1}`,
  title,
  org: 'ABC Corp.',
  owners,
  extraOwners: 4,
  status: seeds[i].status,
  start: 10,
  target: 100,
  current: seeds[i].current,
  unit: '',
  lastCheckIn: seeds[i].last,
  history: seeds[i].last ? seedHistory(i, seeds[i].current) : [],
}));

export const intentGroups: { label: string; items: { id: string; label: string; isDefault?: boolean }[] }[] = [
  {
    label: 'Manage',
    items: [
      { id: 'manage', label: 'I want to manage goals', isDefault: true },
      { id: 'company', label: 'I want to view the company goals' },
      { id: 'archived', label: 'I want to manage the archived goals' },
    ],
  },
  {
    label: 'Create',
    items: [
      { id: 'create', label: 'I want to create a goal' },
      { id: 'upload', label: 'I want to upload new goals' },
    ],
  },
  {
    label: 'Update',
    items: [
      { id: 'checkin', label: 'I want to check in on my goals' },
      { id: 'edit', label: 'I want to edit my goals' },
    ],
  },
  {
    label: 'Analyze',
    items: [
      { id: 'insights', label: 'I want to view the goal insights (Old)' },
      { id: 'insights-new', label: 'I want to view the goal insights' },
    ],
  },
];

export function formatDate(iso: string) {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function shortDate(iso: string) {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function pct(g: Pick<Goal, 'target' | 'current'>) {
  return Math.max(0, Math.min(100, Math.round((g.current / (g.target || 1)) * 100)));
}
