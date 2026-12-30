import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 24, props: P) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
});

export const ChevronDown = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}><path d="M7 10l5 5 5-5" /></svg>
);
export const ChevronUp = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}><path d="M7 14l5-5 5 5" /></svg>
);
export const ChevronRight = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M10 7l5 5-5 5" /></svg>
);
export const ChevronLeft = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M14 7l-5 5 5 5" /></svg>
);
export const DoubleChevronLeft = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}><path d="M12 7l-5 5 5 5M18 7l-5 5 5 5" /></svg>
);
export const CircleChevron = ({ open, size = 18, ...p }: P & { open?: boolean }) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="9" />
    {open ? <path d="M8.5 10.5l3.5 3.5 3.5-3.5" /> : <path d="M10.5 8.5l3.5 3.5-3.5 3.5" />}
  </svg>
);
export const Search = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
);
export const Home = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="-2 -2 20 20" fill="currentColor" {...p}>
    <path fillRule="evenodd" clipRule="evenodd" d="M8 0C8.4725 0 8.93452 0.142293 9.32812 0.40918L14.9277 4.21484C15.5975 4.66916 16.0004 5.43595 16 6.25684V13.5498C16 14.1996 15.7469 14.8227 15.2969 15.2822C14.8467 15.7416 14.2362 16 13.5996 16H2.40039L2.16309 15.9883C1.69204 15.9406 1.24507 15.7515 0.878906 15.4453L0.703125 15.2822C0.253119 14.8227 0 14.1996 0 13.5498V6.25684C-0.000353267 5.48735 0.353246 4.76528 0.949219 4.30371L1.07227 4.21484L6.67188 0.40918C7.06548 0.142307 7.5275 0 8 0ZM8 2C7.9309 2 7.85921 2.0193 7.79492 2.0625L7.7959 2.06348L2.19629 5.86914L2.19434 5.87012C2.08272 5.94597 1.99992 6.08745 2 6.25586V13.5498C2 13.6823 2.0521 13.8013 2.13184 13.8828L2.19336 13.9346C2.25828 13.9789 2.33083 14 2.40039 14H5V11C5 9.34315 6.34315 8 8 8C9.65685 8 11 9.34315 11 11V14H13.5996C13.6922 14 13.7897 13.9627 13.8682 13.8828L13.9229 13.8154C13.9711 13.7413 14 13.6492 14 13.5498V6.25586C14.0001 6.08747 13.9173 5.94595 13.8057 5.87012L13.8037 5.86914L8.2041 2.06348C8.14003 2.02059 8.06891 2 8 2ZM8 10C7.44772 10 7 10.4477 7 11V14H9V11C9 10.4477 8.55228 10 8 10Z" />
  </svg>
);
export const User = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="-3 -2.5 20 20" fill="currentColor" {...p}>
    <path fillRule="evenodd" clipRule="evenodd" d="M7 9.375C9.34 9.375 14 10.6286 14 13.125V15H0V13.125C0 10.6286 4.66 9.375 7 9.375ZM7 11.25C6.08149 11.25 4.58358 11.5131 3.3623 12.0371C2.75608 12.2973 2.33075 12.5742 2.08398 12.8184C1.96761 12.9335 1.91531 13.0176 1.89355 13.0625C1.87556 13.0997 1.875 13.1152 1.875 13.125H12.125C12.125 13.1152 12.1244 13.0997 12.1064 13.0625C12.0847 13.0176 12.0324 12.9335 11.916 12.8184C11.6692 12.5742 11.2439 12.2973 10.6377 12.0371C9.41642 11.5131 7.91851 11.25 7 11.25Z" />
    <path fillRule="evenodd" clipRule="evenodd" d="M7 0C8.93 0 10.5 1.68214 10.5 3.75C10.5 5.81786 8.93 7.5 7 7.5C5.07 7.5 3.5 5.81786 3.5 3.75C3.5 1.68214 5.07 0 7 0ZM7 1.875C6.22528 1.875 5.375 2.59373 5.375 3.75C5.375 4.90627 6.22528 5.625 7 5.625C7.77472 5.625 8.625 4.90627 8.625 3.75C8.625 2.59373 7.77472 1.875 7 1.875Z" />
  </svg>
);
export const CreatePlus = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="-2 -2 20 20" fill="currentColor" {...p}>
    <path d="M8 0C8.73627 0 9.33283 0.596778 9.33301 1.33301V6.66699H14.667C15.4032 6.66717 16 7.26373 16 8C16 8.73627 15.4032 9.33283 14.667 9.33301H9.33301V14.667C9.33283 15.4032 8.73627 16 8 16C7.26373 16 6.66717 15.4032 6.66699 14.667V9.33301H1.33301C0.596778 9.33283 0 8.73627 0 8C0 7.26373 0.596778 6.66717 1.33301 6.66699H6.66699V1.33301C6.66717 0.596778 7.26373 0 8 0Z" />
  </svg>
);
export const Plus = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const More = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none">
    <circle cx="12" cy="6" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="12" cy="18" r="1.6" />
  </svg>
);
export const Filter = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M4 7h16M7 12h10M10 17h4" /></svg>
);
export const Download = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);
export const Arrow = ({ size = 12, ...p }: P) => (
  <svg {...base(size, p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUp = ({ size = 12, ...p }: P) => (
  <svg {...base(size, p)}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
);
export const Info = ({ size = 14, ...p }: P) => (
  <svg {...base(size, p)}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
);
export const Close = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={2.2}><path d="M7 7l10 10M17 7L7 17" /></svg>
);
export const Check = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={2}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const CheckCircle = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5.5-6" /></svg>
);
export const Building = ({ size = 12, ...p }: P) => (
  <svg {...base(size, p)}><path d="M4 20V8l8-4 8 4v12zM9 20v-4h6v4M8 11h2M14 11h2" /></svg>
);
export const GoalIcon = ({ size = 14, ...p }: P) => (
  <svg {...base(size, p)} stroke="#7651BC">
    <circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 12l6-6" />
  </svg>
);
export const Flag = ({ size = 12, ...p }: P) => (
  <svg {...base(size, p)}><path d="M5 21V4h11l-2 4 2 4H5" /></svg>
);
export const Gear = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
  </svg>
);
export const Smile = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}><circle cx="12" cy="12" r="8" /><path d="M9 14c.8 1 1.8 1.5 3 1.5s2.2-.5 3-1.5M9.5 10h.01M14.5 10h.01" /></svg>
);
export const Gif = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="5" y="4" width="14" height="16" rx="1" />
    <text x="12" y="14.5" fontSize="6" textAnchor="middle" fill="currentColor" stroke="none" fontWeight="700">GIF</text>
  </svg>
);
export const Picture = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 16l5-5 4 4 2-2 5 5" /></svg>
);
export const History = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><rect x="5" y="3.5" width="12" height="16" rx="1" /><path d="M8 8h6M8 11h6M8 14h3" /><circle cx="17" cy="17" r="3.2" fill="#fff" /><path d="M17 15.6V17l1 .8" /></svg>
);
export const Details = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><rect x="4.5" y="4.5" width="15" height="15" rx="1" /><path d="M8 9h8M8 12h8M8 15h8" /></svg>
);
export const ParentAlign = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><rect x="4.5" y="4.5" width="15" height="15" rx="1" /><path d="M8 9h2M8 13h2M12 9h4M12 13h4M8 16h8" /></svg>
);
export const ChildAlign = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><rect x="7" y="7" width="7" height="3.5" rx="1" /><rect x="10" y="13" width="7" height="3.5" rx="1" /></svg>
);
export const Initiatives = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><rect x="4.5" y="4.5" width="15" height="15" rx="1" /><path d="M8 9h8M8 12h5" /><rect x="12" y="13" width="5" height="4" /></svg>
);
export const Calendar = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><rect x="4" y="5.5" width="16" height="14" rx="1" /><path d="M4 10h16M8 3.5v4M16 3.5v4" /></svg>
);
export const Users = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><circle cx="9" cy="9" r="3" /><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" /><circle cx="17" cy="8" r="2.3" /><path d="M16 13.5c2.3 0 4 1.3 4.5 3.5" /></svg>
);
export const Hash = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M9 4L7 20M17 4l-2 16M4.5 9h16M3.5 15h16" /></svg>
);
export const Tag = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M3.5 12.5V4h8.5l8.5 8.5-8 8z" /><circle cx="8" cy="8.5" r="1.3" /></svg>
);
export const Trend = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M3.5 17l5-6 4 3 7-8" /><path d="M15 6h4.5v4.5" /></svg>
);
export const Sort = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M8 4v16M4.5 7.5L8 4l3.5 3.5M16 20V4M12.5 16.5L16 20l3.5-3.5" /></svg>
);
export const Realign = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M8 20V5M4.5 8.5L8 5l3.5 3.5M16 4v15M12.5 15.5L16 19l3.5-3.5" /></svg>
);
export const Hierarchy = ({ size = 12, ...p }: P) => (
  <svg {...base(size, p)}><path d="M5 6h8M9 12h10M9 18h10M7 6v12" /></svg>
);
export const AddGoal = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={2}><path d="M12 4a8 8 0 1 0 8 8" /><circle cx="12" cy="12" r="3.5" /><path d="M18 2.5v6M15 5.5h6" /></svg>
);
export const SaveIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}><path d="M4 7v12a1 1 0 0 0 1 1h12" /><rect x="8" y="3.5" width="12.5" height="12.5" rx="1" /><path d="M12 10l2 2 4-4" /></svg>
);
export const Doc = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><rect x="5" y="4" width="14" height="16" rx="1" /><path d="M8 8h8M8 11h8M8 14h5" /></svg>
);
export const Org = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><circle cx="12" cy="6" r="2.2" /><circle cx="6" cy="17" r="2.2" /><circle cx="18" cy="17" r="2.2" /><path d="M12 8.5v3M6 14.5v-1.5h12v1.5" /></svg>
);
export const IdCard = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><rect x="3.5" y="5.5" width="17" height="13" rx="1" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.5-1.5 1.6-2 3-2s2.5.5 3 2M14 10h4M14 13h3" /></svg>
);
export const Logo = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28">
    {[
      ['#e9475b', 14, 4], ['#f6a623', 21, 7], ['#2fb67c', 24, 14], ['#1aa0d8', 21, 21],
      ['#7651bc', 14, 24], ['#e9475b', 7, 21], ['#f6a623', 4, 14], ['#2fb67c', 7, 7],
    ].map(([c, x, y], i) => (
      <g key={i}>
        <line x1="14" y1="14" x2={x as number} y2={y as number} stroke={c as string} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx={x as number} cy={y as number} r="2.4" fill={c as string} />
      </g>
    ))}
  </svg>
);

/* Redrawn from Figma: Settings (51:17988), Company (51:17986), Add Child plus (43:18148). */
export const SettingsGear = ({ size = 16, color = '#0D819F' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M5.90,2.81 L6.72,0.71 L9.28,0.71 L9.35,2.57 L10.19,2.85 L12.24,1.94 L14.06,3.76 L12.80,5.12 L13.19,5.90 L15.29,6.72 L15.29,9.28 L13.43,9.35 L13.15,10.19 L14.06,12.24 L12.24,14.06 L10.88,12.80 L10.10,13.19 L9.28,15.29 L6.72,15.29 L6.65,13.43 L5.81,13.15 L3.76,14.06 L1.94,12.24 L3.20,10.88 L2.81,10.10 L0.71,9.28 L0.71,6.72 L2.57,6.65 L2.85,5.81 L1.94,3.76 L3.76,1.94 L5.12,3.20Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
    <circle cx="8" cy="8" r="2.4" stroke={color} strokeWidth="1.1" />
  </svg>
);

export const Company = ({ width = 8, height = 7, color = '#666666' }: { width?: number; height?: number; color?: string }) => (
  <svg width={width} height={height} viewBox="2 2.2 8 7.8" fill="none" aria-hidden>
    <path d="M2.2 3.9L6 2.2l3.8 1.7v.4H2.2z" fill={color} />
    <rect x="2.4" y="4.4" width="7.2" height="5.2" stroke={color} strokeWidth="0.8" />
    <path d="M2.4 6.4h7.2M2.4 8.4h7.2M4.4 4.6v1.6M7.6 4.6v1.6M4.4 6.6v1.6M7.6 6.6v1.6" stroke={color} strokeWidth="0.8" />
  </svg>
);

export const AddChildPlus = ({ size = 8, color = '#666666' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 8 8" fill="none" aria-hidden>
    <path d="M4 0.5v7M0.5 4h7" stroke={color} strokeWidth="1" strokeLinecap="round" />
  </svg>
);
