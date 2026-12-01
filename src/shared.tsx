import { useState, type ReactNode } from 'react';
import type { Person, Status } from './data';

export const statusClass = (s: Status | string) => s.toLowerCase().replace(/\s+/g, '-');

export function Avatar({ p, size = 24 }: { p: Person; size?: number }) {
  return (
    <span className="avatar" title={p.name} style={{ background: p.color, width: size, height: size, fontSize: size * 0.38 }}>
      {p.initials}
    </span>
  );
}

export function Avatars({ people, extra }: { people: Person[]; extra?: number }) {
  return (
    <span className="avatars">
      {people.map((p) => (
        <Avatar key={p.name} p={p} />
      ))}
      {extra ? <span className="more">+{extra}</span> : null}
    </span>
  );
}

export function ProgressCell({ status, percent, current, start, target }: { status: Status; percent: number; current: number; start: number; target: number }) {
  return (
    <div className="prog">
      <div className="lbl">Progress</div>
      <div className="bar">
        <div className="track">
          <div className={`fill ${statusClass(status)}`} style={{ width: `${percent}%` }} />
          <span className={`st status-text ${statusClass(status)}`}>{status}</span>
          <span className="pc">{percent}%</span>
        </div>
        <span className="num">#{current}</span>
      </div>
      <div className="range">
        <span>#{start}</span>
        <span>#{target}</span>
      </div>
    </div>
  );
}

export interface ChartPoint {
  label: string;
  value: number; // 0..100
  meta?: { achieved: number; expected: number; date: string };
}

/**
 * Line chart used for the "Distribution" card and the goal History card.
 * Draws a dashed "expected" diagonal, the actual progress line with point markers
 * and (optionally) a filled area, with a hover tooltip per point.
 */
export function LineChart({
  points,
  xLabels,
  height = 168,
  area = false,
  color = '#0d819f',
  xTitle,
  renderTooltip,
  width = 860,
}: {
  points: ChartPoint[];
  xLabels: string[];
  height?: number;
  area?: boolean;
  color?: string;
  xTitle?: string;
  renderTooltip?: (p: ChartPoint) => ReactNode;
  width?: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = width;
  const padL = 84;
  const padR = 22;
  const H = height;
  const n = xLabels.length;
  const step = (W - padL - padR) / (n - 1);
  const x = (i: number) => padL + i * step;
  const y = (v: number) => 10 + (H - 10) * (1 - v / 100);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.value)}`).join(' ');

  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${W} ${H + 46}`} width="100%" role="img" aria-label="Progress over time">
        {[100, 75, 50, 25, 0].map((v) => (
          <text key={v} x={padL - 34} y={y(v) + 4} fontSize="10" fill="#666" textAnchor="end">{v}%</text>
        ))}
        <text transform={`translate(12 ${H / 2 + 46}) rotate(-90)`} fontSize="10" fontWeight="600" fill="#333">Average Progress</text>
        <path d={`M8 ${H / 2 - 44} v-8 M5 ${H / 2 - 49} l3 -3 l3 3`} stroke="#333" fill="none" strokeWidth="1" />
        {xLabels.map((_, i) => (
          <line key={i} x1={x(i)} x2={x(i)} y1={y(100)} y2={y(0)} stroke="#ebeff3" />
        ))}
        <line x1={padL - 16} x2={x(n - 1)} y1={y(0) + 1} y2={y(0) + 1} stroke="#999" />
        <line x1={padL - 16} x2={padL - 16} y1={y(100)} y2={y(0) + 1} stroke="#999" />
        <line x1={x(0)} y1={y(0)} x2={x(n - 1)} y2={y(100)} stroke="#c8ced3" strokeDasharray="4 4" />
        {area && points.length > 1 && (
          <path d={`${line} L${x(points.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill={color} opacity="0.18" />
        )}
        <path d={line} stroke={color} strokeWidth="1.5" fill="none" />
        {points.map((p, i) => (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: renderTooltip ? 'pointer' : 'default' }}>
            <circle cx={x(i)} cy={y(p.value)} r="12" fill="transparent" />
            <circle cx={x(i)} cy={y(p.value)} r={hover === i ? 5 : area ? 3.5 : 4} fill={hover === i || area ? color : '#fff'} stroke={color} strokeWidth="1.5" />
          </g>
        ))}
        {xLabels.map((l, i) => (
          <text key={l + i} x={x(i)} y={y(0) + 20} fontSize="10" fill="#333" textAnchor="middle">{l}</text>
        ))}
        {xTitle && (
          <text x={W / 2} y={H + 42} fontSize="10" fontWeight="600" fill="#333" textAnchor="middle">{xTitle} →</text>
        )}
      </svg>
      {hover !== null && renderTooltip && (
        <div
          className="tooltip"
          style={{
            left: `calc(${(x(hover) / W) * 100}% - 20px)`,
            top: `${(y(points[hover].value) / (H + 46)) * 100}%`,
            transform: x(hover) > W * 0.6 ? 'translate(-90%, -100%) translateY(-14px)' : 'translateY(-100%) translateY(-14px)',
          }}
        >
          {renderTooltip(points[hover])}
        </div>
      )}
    </div>
  );
}
