"use client";

interface Props {
  balance: number;
  target: number;
  round: number;
}

export default function BalanceBar({ balance, target, round }: Props) {
  const pct = Math.min((balance / target) * 100, 100);

  return (
    <div className="w-full bg-gray-900 rounded-2xl p-5 border border-gray-700">
      <div className="flex justify-between items-end mb-3">
        <div>
          <p className="text-gray-400 text-sm">Portfolio Value</p>
          <p className="text-3xl font-bold text-green-400">
            ${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-sm">Target</p>
          <p className="text-xl font-semibold text-yellow-400">${target.toLocaleString()}</p>
        </div>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
        <div
          className="h-4 rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, #22c55e, #eab308)`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1 text-xs text-gray-500">
        <span>$20</span>
        <span className="text-green-400 font-medium">{pct.toFixed(1)}% to goal</span>
        <span>$1,000</span>
      </div>
      <p className="text-gray-500 text-xs mt-2 text-right">Round {round}</p>
    </div>
  );
}
