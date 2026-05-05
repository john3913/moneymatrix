"use client";

import { useState } from "react";
import { GameState, Allocation, GameRound } from "@/lib/types";
import { simulateRound } from "@/lib/engine";
import BalanceBar from "@/components/BalanceBar";
import AllocationPanel from "@/components/AllocationPanel";
import RoundResults from "@/components/RoundResults";
import HistoryChart from "@/components/HistoryChart";

const STARTING_BALANCE = 20;
const TARGET_BALANCE = 1000;

function initialState(): GameState {
  return {
    phase: "intro",
    balance: STARTING_BALANCE,
    round: 1,
    history: [],
    startingBalance: STARTING_BALANCE,
    targetBalance: TARGET_BALANCE,
  };
}

export default function Home() {
  const [game, setGame] = useState<GameState>(initialState());
  const [lastRound, setLastRound] = useState<GameRound | null>(null);
  const [isWinner, setWinner] = useState(false);
  const [isBroke, setBroke] = useState(false);

  function startGame() {
    setGame({ ...initialState(), phase: "allocate" });
    setLastRound(null);
    setWinner(false);
    setBroke(false);
  }

  function handleInvest(allocations: Allocation[]) {
    const result = simulateRound(game.round, game.balance, allocations);
    const newBalance = result.endBalance;
    const won = newBalance >= TARGET_BALANCE;
    const broke = newBalance <= 0;

    setLastRound(result);
    setWinner(won);
    setBroke(broke);
    setGame((prev) => ({
      ...prev,
      phase: "results",
      balance: newBalance,
      history: [...prev.history, result],
    }));
  }

  function handleContinue() {
    if (isWinner || isBroke) {
      startGame();
      return;
    }
    setGame((prev) => ({
      ...prev,
      phase: "allocate",
      round: prev.round + 1,
    }));
  }

  if (game.phase === "intro") {
    return (
      <main className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div>
            <p className="text-6xl mb-4">💵</p>
            <h1 className="text-5xl font-black text-white tracking-tight">
              Money<span className="text-green-400">Matrix</span>
            </h1>
            <p className="text-gray-400 mt-3 text-lg">
              Turn <span className="text-green-400 font-bold">$20</span> into{" "}
              <span className="text-yellow-400 font-bold">$1,000</span> through smart investing.
            </p>
          </div>
          <div className="bg-gray-900 rounded-2xl p-5 border border-gray-700 text-left space-y-3">
            <h2 className="text-white font-bold text-lg">How to play</h2>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>💼 Each round, allocate your money across investments</li>
              <li>📈 Markets move — gains and losses are realistic</li>
              <li>⚡ Random market events shake things up</li>
              <li>🎯 Grow your portfolio to $1,000 to win</li>
              <li>💀 Hit $0 and the game is over</li>
            </ul>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 bg-green-500 hover:bg-green-400 text-black font-black text-xl rounded-2xl transition-colors shadow-lg shadow-green-900/40"
          >
            Start with $20 →
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 p-4">
      <div className="max-w-md mx-auto space-y-4 pb-8">
        <div className="flex items-center justify-between pt-2">
          <h1 className="text-2xl font-black text-white">
            Money<span className="text-green-400">Matrix</span>
          </h1>
          <button
            onClick={startGame}
            className="text-xs text-gray-600 hover:text-gray-400"
          >
            Restart
          </button>
        </div>

        <BalanceBar
          balance={game.balance}
          target={TARGET_BALANCE}
          round={game.round}
        />

        {game.history.length > 1 && (
          <HistoryChart history={game.history} target={TARGET_BALANCE} />
        )}

        {game.phase === "allocate" && (
          <AllocationPanel balance={game.balance} onInvest={handleInvest} />
        )}

        {game.phase === "results" && lastRound && (
          <RoundResults
            round={lastRound}
            onContinue={handleContinue}
            isGameOver={isBroke}
            isWinner={isWinner}
          />
        )}
      </div>
    </main>
  );
}
