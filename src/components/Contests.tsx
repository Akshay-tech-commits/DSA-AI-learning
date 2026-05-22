import { useState, useEffect } from "react";
import { Timer, Trophy, ShieldAlert, CheckSquare, Calendar, Users, HelpCircle } from "lucide-react";

interface ContestsProps {
  onSelectProblem: (id: number) => void;
}

export default function Contests({ onSelectProblem }: ContestsProps) {
  const [activeContest, setActiveContest] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours countdown

  useEffect(() => {
    if (activeContest) {
      const interval = setInterval(() => {
        setTimeLeft(t => Math.max(0, t - 1));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeContest]);

  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const scheduledContests = [
    { id: "contest-1", title: "DSA Biweekly Sprint #12", startTime: "2026-05-25T18:00:00Z", duration: "1.5 hours", participants: 420 },
    { id: "contest-2", title: "Dynamic Programming Grand Championship", startTime: "2026-06-03T15:00:00Z", duration: "3.0 hours", participants: 1205 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white sm:text-2xl flex items-center gap-2">
          <Trophy className="h-6 w-6 text-indigo-400" />
          <span>Contest Hall & Arena</span>
        </h2>
        <p className="text-gray-400 text-xs mt-1">
          Challenge yourself with timed, balanced problem sets representing real FAANG interviewing guidelines.
        </p>
      </div>

      {activeContest ? (
        /* Active Virtual Contest Session Dashboard */
        <div className="glass-panel p-6 rounded-xl border border-indigo-500/20 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded">
                Virtual Simulation Active
              </span>
              <h3 className="text-lg font-bold text-white mt-1">Mock Interview Mastery Sprint #1</h3>
            </div>
            <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 px-4 py-2 rounded-lg text-rose-400 font-mono text-lg font-bold">
              <Timer className="h-5 w-5 animate-spin" />
              <span>{formatTime(timeLeft)} Left</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { id: 1, title: "Two Sum", points: 100, difficulty: "Low Level" },
              { id: 3, title: "Longest Substring Without Repeating Characters", points: 250, difficulty: "Medium Level" },
              { id: 5, title: "Valid Parentheses", points: 100, difficulty: "Low Level" }
            ].map((p, i) => (
              <div
                key={i}
                onClick={() => onSelectProblem(p.id)}
                className="bg-slate-900 border border-slate-800 p-4 rounded-xl cursor-pointer hover:border-indigo-500/30 transition-all flex flex-col justify-between h-36"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-gray-400">
                    <span>Task {i + 1}</span>
                    <span className="text-indigo-400">{p.points} Points</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-2 mb-1">{p.title}</h4>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {p.difficulty}
                  </span>
                </div>
                <div className="text-xs text-indigo-400 font-medium text-right">
                  Open Problem &rarr;
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-950 p-4 rounded-lg flex items-center gap-3 border border-slate-900">
            <ShieldAlert className="h-5 w-5 text-amber-500" />
            <p className="text-xs text-gray-400 leading-normal">
              Closing this tab or pausing the browser layout will continue the timer. Submissions will be evaluated against dynamic edge test models automatically.
            </p>
          </div>

          <button
            onClick={() => { setActiveContest(null); }}
            className="w-full py-2 bg-slate-800 text-xs font-bold text-white rounded-lg hover:bg-slate-700 transition"
          >
            End and Evaluate Contest Practice
          </button>
        </div>
      ) : (
        /* Overview of Schedules and starting Mock Sprint */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-panel p-5 rounded-xl lg:col-span-2 space-y-4">
            <h3 className="text-md font-bold text-white">Upcoming Timed Matches</h3>
            <div className="space-y-3">
              {scheduledContests.map((c) => (
                <div key={c.id} className="bg-slate-900/40 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">{c.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(c.startTime).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Timer className="h-3.5 w-3.5" />
                        {c.duration}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20 font-bold">
                    <Users className="h-3.5 w-3.5" />
                    <span>{c.participants} Registered</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-indigo-500/20 flex flex-col justify-between bg-gradient-to-br from-indigo-950/10 to-transparent">
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded">
                Always Live
              </span>
              <h3 className="text-md font-bold text-white">Start Virtual Interview Practice</h3>
              <p className="text-xs text-gray-400 leading-normal">
                No need to wait for grand match schedules. Launch a virtual contest immediately consisting of 3 random problems covering dynamic programming, graphs or stacks.
              </p>
            </div>

            <button
              onClick={() => { setActiveContest("mock-1"); setTimeLeft(7200); }}
              className="mt-6 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg shadow-lg shadow-indigo-500/20 transition-all text-center flex items-center justify-center gap-1"
            >
              <Timer className="h-4 w-4" />
              <span>Launch Virtual Contest</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
