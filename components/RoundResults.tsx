"use client";

import { GameRound } from "@/lib/types";

interface Props {
  round: GameRound;
  onContinue: () => void;
  isGameOver: boolean;
  isWinner: boolean;
}

export default function RoundResults({ round, onContinue, isGameOver, isWinner }: Props) {
  const totalProfit = round.results.reduce((s, r) => s + r.profit, 0);
  const profitPositive = totalProfit >= 0;

  return (
    <div className="w-full bg-gray-900 rounded-2xl p-5 border border-gray-700 space-y-4">
      {round.marketEvent && (
        <div className="rounded-xl p-3 bg-yellow-900/40 border border-yellow-700/50 text-center">
          <p className="text-yellow-300 font-bold text-lg">
            {round.marketEvent.emoji} {round.marketEvent.name}
          </p>
          <p className="text-yellow-200 text-sm mt-0.5">{round.marketEvent.description}</p>
        </div>
      )}

      <h2 className="text-xl font-bold text-white">Round {round.round} Results</h2>

      <div className="space-y-2">
        {round.results.map((r, i) => (
          <div key={i} className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3">
            <div>
              <p className="text-white font-medium">
                {r.emoji} {r.label}
              </p>
              <p className="text-xs text-gray-400">
                ${r.amountInvested.toFixed(2)} invested
                {r.event && <span className="text-yellow-400"> · {r.event}</span>}
              </p>
            </div>
            <div className="text-right">
              <p className={`font-bold ${r.profit >= 0 ? "text-green-400" : "text-red-400"}`}>
                {r.profit >= 0 ? "+" : ""}${r.profit.toFixed(2)}
              </p>
              <p className={`text-xs ${r.returnPct >= 0 ? "text-green-500" : "text-red-500"}`}>
                {r.returnPct >= 0 ? "+" : ""}{r.returnPct}%
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-gray-700">
        <div>
          <p className="text-gray-400 text-sm">Round P&L</p>
          <p className={`text-2xl font-bold ${profitPositive ? "text-green-400" : "text-red-400"}`}>
            {profitPositive ? "+" : ""}${totalProfit.toFixed(2)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-sm">New Balance</p>
          <p className="text-2xl font-bold text-white">
            ${round.endBalance.toFixed(2)}
          </p>
        </div>
      </div>

      {isWinner && (
        <div className="text-center py-4 bg-green-900/30 rounded-xl border border-green-600">
          <p className="text-4xl mb-2">🎉</p>
          <p className="text-green-300 text-2xl font-bold">You hit $1,000!</p>
          <p className="text-green-400 text-sm mt-1">You turned $20 into a money machine.</p>
        </div>
      )}

      {isGameOver && !isWinner && (
        <div className="text-center py-4 bg-red-900/30 rounded-xl border border-red-600">
          <p className="text-4xl mb-2">💀</p>
          <p className="text-red-300 text-2xl font-bold">Broke.</p>
          <p className="text-red-400 text-sm mt-1">You lost everything. The market is merciless.</p>
        </div>
      )}

      <button
        onClick={onContinue}
        className="w-full py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl transition-colors"
      >
        {isGameOver || isWinner ? "Play Again" : "Next Round →"}
      </button>
    </div>
  );
}
