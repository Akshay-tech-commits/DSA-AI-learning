import { useState } from "react";
import { Award, Trophy, Zap, Search, ShieldCheck, Gamepad } from "lucide-react";
import { UserStats } from "../types";

interface LeaderboardProps {
  stats: UserStats;
}

export default function Leaderboard({ stats }: LeaderboardProps) {
  const [activeTab, setActiveTab] = useState<"global" | "weekly" | "friends">("global");

  const globalRows = [
    { rank: 1, name: "AlgoMaster_99", XP: 4520, solved: 182, status: "Master", badge: "Pyramid Lord" },
    { rank: 2, name: "Aria_DeepMind", XP: 3890, solved: 154, status: "Expert", badge: "Graph Overlord" },
    { rank: 3, name: "BitShiftSlinger", XP: 3410, solved: 139, status: "Expert", badge: "DP Sensei" },
    { rank: 4, name: "CodeScholar", XP: stats.coins + 1500, solved: stats.solvedCount + 50, status: "Expert", badge: "Recursion Wizard" },
    { rank: 5, name: "You (Scholar)", XP: stats.coins, solved: stats.solvedCount, status: "Trainee", badge: stats.badges[0] || "Beginner" },
    { rank: 6, name: "RecursiveCat", XP: 120, solved: 4, status: "Novice", badge: "First Steps" },
    { rank: 7, name: "JavaGuru_01", XP: 90, solved: 3, status: "Novice", badge: "First Steps" }
  ].sort((a, b) => b.XP - a.XP);

  const weeklyRows = [
    { rank: 1, name: "Aria_DeepMind", XP: 520, solved: 12 },
    { rank: 2, name: "You (Scholar)", XP: stats.coins - 50 > 0 ? stats.coins - 50 : 25, solved: Math.max(1, stats.solvedCount) },
    { rank: 3, name: "BitShiftSlinger", XP: 180, solved: 5 },
    { rank: 4, name: "RecursiveCat", XP: 90, solved: 3 }
  ].sort((a, b) => b.XP - a.XP);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl flex items-center gap-2">
            <Trophy className="h-6 w-6 text-amber-400" />
            <span>Leaderboards & Achievement Arena</span>
          </h2>
          <p className="text-gray-400 text-xs mt-1">
            Compare algorithmic speeds, earn study badges, and climb weekly leagues.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-slate-900/60 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab("global")}
            className={`px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-colors ${
              activeTab === "global" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Global Rankings
          </button>
          <button
            onClick={() => setActiveTab("weekly")}
            className={`px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-colors ${
              activeTab === "weekly" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Weekly Sprints
          </button>
        </div>
      </div>

      {/* Main Leaderboard Table */}
      <div className="glass-panel rounded-xl overflow-hidden border border-slate-800/80">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/40 text-xs font-semibold uppercase text-gray-400">
              <th className="py-3 px-4 w-16 text-center">Rank</th>
              <th className="py-3 px-4">Profile Name</th>
              <th className="py-3 px-4">Study Badge</th>
              <th className="py-3 px-4 text-center">XP Points</th>
              <th className="py-3 px-4 text-center">Solved Counts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {(activeTab === "global" ? globalRows : weeklyRows).map((row, i) => {
              const isUser = row.name.includes("You");
              return (
                <tr
                  key={i}
                  className={`text-sm ${
                    isUser ? "bg-indigo-600/10 border-indigo-500/20 text-white" : "text-gray-300 hover:bg-slate-800/20"
                  }`}
                >
                  <td className="py-3 px-4 text-center font-bold">
                    {row.rank === 1 ? <span className="text-amber-400 flex items-center justify-center">🏆</span> :
                     row.rank === 2 ? <span className="text-slate-300">🥈</span> :
                     row.rank === 3 ? <span className="text-amber-600">🥉</span> :
                     row.rank}
                  </td>
                  <td className="py-3 px-4 font-semibold">
                    <div className="flex items-center gap-2">
                      <span>{row.name}</span>
                      {isUser && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-indigo-500/20 text-indigo-400 rounded-md">
                          You
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-gray-400 font-medium">
                      {"badge" in row ? (row as any).badge : "Sprint Star"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-amber-400 font-bold font-mono">
                    {row.XP} XP
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-white">
                    {row.solved}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Badges and milestones display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel p-5 rounded-xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Award className="h-5 w-5 text-indigo-400" />
            <span>Badges Milestones</span>
          </h3>
          <div className="grid grid-cols-2 gap-3.5">
            {[
              { title: "First Steps", desc: "Solve 1 DSA challenge", active: stats.solvedCount >= 1 },
              { title: "Code Warrior", desc: "Acquire 100 XP", active: stats.coins >= 100 },
              { title: "Algorithm Maestro", desc: "Unlock 200 XP", active: stats.coins >= 200 },
              { title: "Binary Sensei", desc: "Solve 5 challenges", active: stats.solvedCount >= 5 }
            ].map((b, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg border flex flex-col justify-between ${
                  b.active ? "bg-slate-900 border-indigo-500/30 text-white" : "bg-slate-950/40 border-slate-900 text-gray-600"
                }`}
              >
                <div>
                  <h4 className={`text-xs font-bold ${b.active ? "text-indigo-400" : "text-gray-500"}`}>{b.title}</h4>
                  <p className="text-[10px] text-gray-400 mt-1 leading-normal">{b.desc}</p>
                </div>
                <div className="text-right mt-3">
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                    b.active ? "bg-indigo-500/20 text-indigo-300" : "bg-slate-900 text-gray-600"
                  }`}>
                    {b.active ? "Unlocked" : "Locked"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Zap className="h-5 w-5 text-indigo-400" />
              <span>XP Level Progression</span>
            </h3>
            <p className="text-xs text-gray-400 mt-1 leading-normal">
              Acquire XP by completing preloaded or procedurally designed tasks, or participating in virtual contest matches. Every 500 XP level boosts candidate profiles!
            </p>
          </div>

          <div className="space-y-2 mt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Level 1 Trainee</span>
              <span className="text-indigo-400 font-bold">{stats.coins} / 500 XP</span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-850">
              <div
                className="bg-indigo-500 h-full rounded-full duration-500 transition-all"
                style={{ width: `${Math.min(100, (stats.coins / 500) * 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-500">
              Unlock the next tier "Level 2 Elite Developer" at 500 XP points!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
