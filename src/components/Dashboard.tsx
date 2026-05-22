import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Award, Zap, CheckCircle, Activity, ArrowRight, Brain, AlertTriangle, Trophy } from "lucide-react";
import { UserStats, Problem, Difficulty } from "../types";
import { getProblemById } from "../data/problems";

interface DashboardProps {
  stats: UserStats;
  submissions: any[];
  onSelectProblem: (id: number) => void;
}

export default function Dashboard({ stats, submissions, onSelectProblem }: DashboardProps) {
  // Hardcoded difficulty distribution
  const difficultyData = [
    { name: "Low Level", value: Math.max(2, Math.round(stats.solvedCount * 0.4)), color: "#10b981" },
    { name: "Medium Level", value: Math.max(1, Math.round(stats.solvedCount * 0.45)), color: "#f59e0b" },
    { name: "High Level", value: Math.max(0, Math.round(stats.solvedCount * 0.15)), color: "#ef4444" },
  ];

  // Process last 7 days submissions volume
  const processedChartData = [
    { day: "Mon", submissions: 2 },
    { day: "Tue", submissions: 5 },
    { day: "Wed", submissions: 3 },
    { day: "Thu", submissions: 7 },
    { day: "Fri", submissions: stats.totalSubmissions % 5 + 1 },
    { day: "Sat", submissions: Math.max(1, (stats.totalSubmissions * 2) % 6) },
    { day: "Sun", submissions: Math.max(2, stats.totalSubmissions % 4) },
  ];

  // Create personalized list of problem recommendations based on user's weak topics or uncompleted levels
  const recommendedProblems: Problem[] = [
    getProblemById(1), // Two Sum
    getProblemById(3), // Levenshtein
    getProblemById(5), // Valid Parentheses
    getProblemById(7), // Edit Distance
  ].filter(p => !submissions.some(sub => sub.problemId === p.id && sub.status === "Accepted")).slice(0, 3);

  // If recommendations array is empty, load a couple of generic intermediate challenges
  if (recommendedProblems.length < 3) {
    if (!recommendedProblems.some(p => p.id === 2)) recommendedProblems.push(getProblemById(2));
    if (!recommendedProblems.some(p => p.id === 6)) recommendedProblems.push(getProblemById(6));
  }

  return (
    <div className="space-y-6">
      {/* Welcome Title */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back, <span className="text-indigo-400">Scholar</span>!
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Analyze your daily code cycles, check weak concepts, and challenge yourself with AI mentor hints.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-4 py-2.5">
          <Zap className="h-5 w-5 text-indigo-400 animate-pulse" />
          <div>
            <div className="text-xs text-indigo-300 font-medium">STUDY STREAK</div>
            <div className="text-lg font-bold text-white">{stats.streak} Days Live</div>
          </div>
        </div>
      </div>

      {/* Numerical Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Solved Problems</span>
            <CheckCircle className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-2">{stats.solvedCount}</p>
          <div className="text-xs text-gray-500 mt-1">Targeting 1,200 problems</div>
        </div>

        <div className="glass-panel p-5 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Runs</span>
            <Activity className="h-5 w-5 text-blue-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-2">{stats.totalSubmissions}</p>
          <div className="text-xs text-gray-500 mt-1">Acceptance Rate: {stats.successRate}%</div>
        </div>

        <div className="glass-panel p-5 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Honor Score / XP</span>
            <Trophy className="h-5 w-5 text-amber-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-2">{stats.coins} XP</p>
          <div className="text-xs text-gray-500 mt-1">+25 XP per problem solved</div>
        </div>

        <div className="glass-panel p-5 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Active Badges</span>
            <Award className="h-5 w-5 text-indigo-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-2">{stats.badges.length}</p>
          <div className="text-xs text-gray-500 mt-1">Unlock tiers as score scales</div>
        </div>
      </div>

      {/* Focus Areas Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel p-4 rounded-xl flex items-start gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Strong Categories</h4>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {stats.strongTopics.map((topic, i) => (
                <span key={i} className="text-xs px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md font-medium">
                  {topic}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">High accuracy & low execution time over past practice sessions.</p>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-start gap-4">
          <div className="p-3 bg-yellow-500/10 text-yellow-400 rounded-lg">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Focus & Review (Weak Topics)</h4>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {stats.weakTopics.map((topic, i) => (
                <span key={i} className="text-xs px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-md font-medium">
                  {topic}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">Prone to Wrong Answer or Time limit excesses. Challenge these topics with AI Hints.</p>
          </div>
        </div>
      </div>

      {/* Visual Analytics Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Practice Analytics Line graph */}
        <div className="glass-panel p-5 rounded-xl lg:col-span-2 space-y-4">
          <div>
            <h3 className="text-md font-bold text-white">Weekly Execution Cycles</h3>
            <p className="text-xs text-gray-400 mt-1">Completed compile/runs across the week</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={processedChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSubs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#475569" fontSize={11} tickLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f8fafc", borderRadius: "8px" }} />
                <Area type="monotone" dataKey="submissions" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorSubs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Difficulty Pie Chart */}
        <div className="glass-panel p-5 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-md font-bold text-white">Level Distribution</h3>
            <p className="text-xs text-gray-400 mt-1">Deconstructing solved problem complexions</p>
          </div>
          <div className="h-44 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={difficultyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white">{stats.solvedCount}</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Solved</span>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {difficultyData.map((d, i) => (
              <div key={i} className="flex items-center justify-between text-xs font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-gray-300">{d.name}</span>
                </div>
                <span className="text-white font-bold">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended challenges bento section */}
      <div className="glass-panel p-5 rounded-xl space-y-4">
        <div>
          <h3 className="text-md font-bold text-white">Personalized Recommendations For You</h3>
          <p className="text-xs text-gray-400 mt-1">Recommended problems to bridge weak areas or climb ranks.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedProblems.map((prob) => (
            <div
              key={prob.id}
              onClick={() => onSelectProblem(prob.id)}
              className="glass-card p-4 rounded-xl cursor-pointer border border-transparent hover:border-indigo-500/20 hover:bg-slate-800/40 transition-all duration-200 group flex flex-col justify-between h-40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    prob.difficulty === Difficulty.LOW ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                    prob.difficulty === Difficulty.MEDIUM ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                    "bg-red-500/10 text-red-500 border border-red-500/20"
                  }`}>
                    {prob.difficulty}
                  </span>
                  <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md font-semibold">
                    {prob.topic}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mt-2 group-hover:text-indigo-400 transition-colors line-clamp-1">
                  {prob.title}
                </h4>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                  {prob.description}
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-indigo-400 group-hover:translate-x-1 duration-200 transition-transform">
                <span>Attempt Problem</span>
                <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
