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

// Add New menu icons (exported from the "Deer – Intent based landing pages 2" Figma file)
export const ObjectiveIcon = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path fillRule="evenodd" clipRule="evenodd" d="M20 12C20 12.2231 19.9909 12.444 19.973 12.6625L18.6511 12.4591C18.6614 12.3074 18.6667 12.1543 18.6667 12C18.6667 8.3181 15.6819 5.33333 12 5.33333C8.3181 5.33333 5.33333 8.3181 5.33333 12C5.33333 15.6819 8.3181 18.6667 12 18.6667C12.1543 18.6667 12.3074 18.6614 12.4591 18.6511L12.6625 19.973C12.444 19.9909 12.2231 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12ZM12 16C12.0171 16 12.0342 15.9999 12.0512 15.9997L11.8455 14.6623C10.4446 14.5822 9.33333 13.4209 9.33333 12C9.33333 10.5272 10.5272 9.33333 12 9.33333C13.4209 9.33333 14.5822 10.4446 14.6623 11.8455L15.9997 12.0512C15.9999 12.0342 16 12.0171 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM12 12L14.7814 20L15.4377 15.9902C15.4846 15.704 15.7078 15.4799 15.9927 15.4333L20 14.7765L12 12Z" />
  </svg>
);
export const KeyResultIcon = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M14 7L13 6H6V18H7.59798V14.0789H12.5L13.5 15H18V7H14ZM16.4261 13.3968H13.7686L12.875 12.5H7.59798V7.56824H12L13.1161 8.5H16.4261V13.3968Z" />
  </svg>
);
export const MenuCheck = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="currentColor" {...p}>
    <path d="M6.75078 12.1502L3.60078 9.0002L2.55078 10.0502L6.75078 14.2502L15.7508 5.2502L14.7008 4.2002L6.75078 12.1502Z" />
  </svg>
);
export const KnowledgeHub = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M0 16C0 7.16344 7.16344 0 16 0V32C7.16344 32 0 24.8366 0 16Z" fill="#FFC200" />
    <path d="M16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32V0Z" fill="#FD812D" />
    <path fillRule="evenodd" clipRule="evenodd" fill="#FFEFD5" d="M10 11.1547C10 10.517 10.517 10 11.1547 10C12.1241 10 13.0827 10.2034 13.9686 10.5971L16 11.5V13L16.0001 12.9999V11.5L16.8247 11.0288C18.0045 10.3546 19.3399 10 20.6987 10C21.4175 10 22.0001 10.5827 22.0001 11.3014V19.2501C22.0001 20.3547 21.1047 21.2501 20.0001 21.2501H17.2993C17.0399 21.6984 16.5552 22 16 22C15.4448 22 14.9601 21.6984 14.7007 21.2501H12C10.8954 21.2501 10 20.3547 10 19.2501V11.1547ZM16 20.5H16.0001V19.7501H16V20.5ZM19.5001 19.7501H16.0001L16.75 19.7501V12.5715L17.386 12.2081C18.198 11.7441 19.1171 11.5 20.0523 11.5C20.2996 11.5 20.5001 11.7005 20.5001 11.9478V18.7501C20.5001 19.3023 20.0524 19.7501 19.5001 19.7501ZM15.25 12.5714V19.7501L16 19.7501H12.5C11.9477 19.7501 11.5 19.3023 11.5 18.7501V11.9478C11.5 11.7005 11.7005 11.5 11.9478 11.5C12.8831 11.5 13.8021 11.7441 14.6141 12.2081L15.25 12.5714ZM14.4265 14.4475L14.5 14.5V16L14.4265 15.9475C13.7914 15.4939 13.0304 15.25 12.25 15.25V13.75C13.0304 13.75 13.7914 13.9938 14.4265 14.4475ZM17.5001 14.5L17.5737 14.4475C18.2087 13.9938 18.9697 13.75 19.7502 13.75V15.25C18.9697 15.25 18.2087 15.4939 17.5737 15.9475L17.5001 16V14.5ZM14.4265 16.6976L14.5 16.7501V18.2501L14.4265 18.1976C13.7914 17.744 13.0304 17.5001 12.25 17.5001V16.0001C13.0304 16.0001 13.7914 16.244 14.4265 16.6976ZM17.5001 16.7501L17.5737 16.6976C18.2087 16.244 18.9697 16.0001 19.7502 16.0001V17.5001C18.9697 17.5001 18.2087 17.744 17.5737 18.1976L17.5001 18.2501V16.7501Z" />
  </svg>
);
export const ExternalLink = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M4 8C4 5.79086 5.79086 4 8 4H12V6H9C7.34315 6 6 7.34315 6 9V15C6 16.6569 7.34315 18 9 18H15C16.6569 18 18 16.6569 18 15V12H20V16C20 18.2091 18.2091 20 16 20H8C5.79086 20 4 18.2091 4 16V8Z" />
    <path d="M18 4H19C19.5523 4 20 4.44772 20 5V8C20 8.55228 19.5523 9 19 9C18.4477 9 18 8.55228 18 8V4Z" />
    <path d="M17.8284 4.70711C18.2189 4.31658 18.8521 4.31658 19.2426 4.70711C19.6332 5.09763 19.6332 5.7308 19.2426 6.12132L12.1213 13.2426C11.7308 13.6332 11.0976 13.6332 10.7071 13.2426C10.3166 12.8521 10.3166 12.2189 10.7071 11.8284L17.8284 4.70711Z" />
    <path d="M19 4C19.5523 4 20 4.44772 20 5V6H16C15.4477 6 15 5.55228 15 5C15 4.44772 15.4477 4 16 4H19Z" />
    <path d="M9 4H12C12.5523 4 13 4.44772 13 5C13 5.55228 12.5523 6 12 6H9V4Z" />
    <path d="M18 14V11C18 10.4477 18.4477 10 19 10C19.5523 10 20 10.4477 20 11V14H18Z" />
  </svg>
);
export const ThumbUp = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><path d="M7 11v9H4v-9h3zM7 11l4-7a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7" /></svg>
);
export const ThumbDown = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}><path d="M17 13V4h3v9h-3zM17 13l-4 7a2 2 0 0 1-2-2v-4H5.5a2 2 0 0 1-2-2.3l1.2-6A2 2 0 0 1 6.7 4H17" /></svg>
);
export const Pencil = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="M13.5 6.5l4 4" /></svg>
);
