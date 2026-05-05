"use client";

import { useState } from "react";
import { InvestmentType, Allocation } from "@/lib/types";
import { INVESTMENT_LIST } from "@/lib/investments";

interface Props {
  balance: number;
  onInvest: (allocations: Allocation[]) => void;
}

const RISK_COLOR: Record<string, string> = {
  low: "text-green-400",
  medium: "text-yellow-400",
  high: "text-orange-400",
  extreme: "text-red-400",
};

export default function AllocationPanel({ balance, onInvest }: Props) {
  const [amounts, setAmounts] = useState<Record<InvestmentType, string>>({
    savings: "",
    stocks: "",
    realestate: "",
    sidehustle: "",
    crypto: "",
  });

  const totalAllocated = Object.values(amounts).reduce(
    (sum, v) => sum + (parseFloat(v) || 0),
    0
  );
  const remaining = Math.round((balance - totalAllocated) * 100) / 100;

  function handleChange(type: InvestmentType, value: string) {
    setAmounts((prev) => ({ ...prev, [type]: value }));
  }

  function handleMax(type: InvestmentType) {
    const others = Object.entries(amounts)
      .filter(([k]) => k !== type)
      .reduce((sum, [, v]) => sum + (parseFloat(v) || 0), 0);
    const max = Math.max(0, Math.round((balance - others) * 100) / 100);
    setAmounts((prev) => ({ ...prev, [type]: String(max) }));
  }

  function handleSubmit() {
    const allocations: Allocation[] = Object.entries(amounts)
      .map(([type, val]) => ({ type: type as InvestmentType, amount: parseFloat(val) || 0 }))
      .filter((a) => a.amount > 0);

    if (allocations.length === 0) return;
    if (totalAllocated > balance + 0.01) return;

    onInvest(allocations);
  }

  return (
    <div className="w-full bg-gray-900 rounded-2xl p-5 border border-gray-700">
      <h2 className="text-xl font-bold text-white mb-1">Where does your money go?</h2>
      <p className="text-gray-400 text-sm mb-4">
        Allocate your <span className="text-green-400 font-semibold">${balance.toFixed(2)}</span> across investments.
      </p>

      <div className="space-y-3">
        {INVESTMENT_LIST.map((inv) => {
          const disabled = balance < inv.minCapital;
          return (
            <div
              key={inv.type}
              className={`rounded-xl p-4 border ${disabled ? "border-gray-800 opacity-40" : "border-gray-700 bg-gray-800"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="font-semibold text-white">
                    {inv.emoji} {inv.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{inv.description}</p>
                  <p className={`text-xs mt-1 font-medium ${RISK_COLOR[inv.risk]}`}>
                    Risk: {inv.risk} &nbsp;·&nbsp; Returns: {inv.minReturn}% to +{inv.maxReturn}%
                  </p>
                </div>
                {!disabled && (
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                      <input
                        type="number"
                        min="0"
                        max={balance}
                        step="0.01"
                        placeholder="0.00"
                        value={amounts[inv.type]}
                        onChange={(e) => handleChange(inv.type, e.target.value)}
                        className="w-24 bg-gray-700 text-white rounded-lg pl-6 pr-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <button
                      onClick={() => handleMax(inv.type)}
                      className="text-xs text-green-400 hover:text-green-300 font-medium"
                    >
                      MAX
                    </button>
                  </div>
                )}
                {disabled && (
                  <span className="text-xs text-gray-600 shrink-0">
                    Min ${inv.minCapital}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">
            Remaining:{" "}
            <span className={remaining < 0 ? "text-red-400" : "text-white"}>
              ${remaining.toFixed(2)}
            </span>
          </p>
          {remaining < 0 && (
            <p className="text-xs text-red-400">Over budget!</p>
          )}
        </div>
        <button
          onClick={handleSubmit}
          disabled={totalAllocated <= 0 || remaining < -0.01}
          className="px-6 py-2.5 bg-green-500 hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold rounded-xl transition-colors"
        >
          Invest →
        </button>
      </div>
    </div>
  );
}
