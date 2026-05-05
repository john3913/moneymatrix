"use client";

import { GameRound } from "@/lib/types";

interface Props {
  history: GameRound[];
  target: number;
}

export default function HistoryChart({ history, target }: Props) {
  if (history.length === 0) return null;

  const points = [20, ...history.map((r) => r.endBalance)];
  const max = Math.max(target, ...points) * 1.05;
  const min = 0;
  const range = max - min;

  const width = 400;
  const height = 100;
  const pad = 8;

  const coords = points.map((val, i) => {
    const x = pad + (i / (points.length - 1 || 1)) * (width - pad * 2);
    const y = height - pad - ((val - min) / range) * (height - pad * 2);
    return [x, y];
  });

  const pathD = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const targetY = height - pad - ((target - min) / range) * (height - pad * 2);

  return (
    <div className="w-full bg-gray-900 rounded-2xl p-5 border border-gray-700">
      <h3 className="text-sm text-gray-400 mb-3 font-medium">Portfolio History</h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24">
        {/* Target line */}
        <line
          x1={pad} y1={targetY} x2={width - pad} y2={targetY}
          stroke="#eab308" strokeWidth="1" strokeDasharray="4,3" opacity="0.5"
        />
        {/* Area fill */}
        <path
          d={`${pathD} L${coords[coords.length - 1][0]},${height - pad} L${coords[0][0]},${height - pad} Z`}
          fill="rgba(34,197,94,0.1)"
        />
        {/* Line */}
        <path d={pathD} fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Points */}
        {coords.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#22c55e" />
        ))}
      </svg>
      <div className="flex justify-between text-xs text-gray-600 mt-1">
        <span>Start</span>
        <span className="text-yellow-600">— $1,000 target</span>
        <span>Now</span>
      </div>
    </div>
  );
}
