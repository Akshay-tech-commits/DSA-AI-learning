import { Award, Layers, Sparkles, Compass, CheckCircle } from "lucide-react";

interface RoadmapsProps {
  onSelectProblem: (id: number) => void;
  submissions: any[];
}

export default function Roadmaps({ onSelectProblem, submissions }: RoadmapsProps) {
  const solvedSet = new Set(
    submissions.filter(s => s.status === "Accepted").map(s => s.problemId)
  );

  const roadmaps = [
    {
      id: "rm-1",
      title: "Arrays, Strings & Basic Stacks",
      difficulty: "Low Level",
      description: "Establish strong foundations in linear structures, looking up complements, and verifying string margins.",
      xpReward: 150,
      steps: [
        { id: 1, title: "Two Sum", solved: solvedSet.has(1) },
        { id: 5, title: "Valid Parentheses", solved: solvedSet.has(5) },
        { id: 3, title: "Longest Substring Without Repeating Characters", solved: solvedSet.has(3) }
      ]
    },
    {
      id: "rm-2",
      title: "Linked Lists & Binary Trees Core",
      difficulty: "Medium Level",
      description: "Master recursive trace routines, pointer reverses, DFS structures, and dynamic list splits.",
      xpReward: 300,
      steps: [
        { id: 2, title: "Reverse a Linked List", solved: solvedSet.has(2) },
        { id: 6, title: "Binary Tree Inorder Traversal", solved: solvedSet.has(6) },
        { id: 4, title: "Merge k Sorted Lists", solved: solvedSet.has(4) }
      ]
    },
    {
      id: "rm-3",
      title: "Advanced DP, Graphs & Optimization",
      difficulty: "High Level",
      description: "Conquer complex state transitions, matrix paths, graph partitions, and backtracking routines.",
      xpReward: 500,
      steps: [
        { id: 7, title: "Edit Distance (Levenshtein)", solved: solvedSet.has(7) },
        { id: 9, title: "Number of Islands", solved: solvedSet.has(9) },
        { id: 14, title: "0-1 Knapsack Optimizer", solved: solvedSet.has(14) }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white sm:text-2xl flex items-center gap-2">
          <Layers className="h-6 w-6 text-indigo-400" />
          <span>Interactive Topic-wise Roadmaps</span>
        </h2>
        <p className="text-gray-400 text-xs mt-1">
          Follow visual milestone sequences curated by engineering mentors to ramp from absolute beginner to FAANG interview ready.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roadmaps.map((rm) => {
          const solvedStepsCount = rm.steps.filter(s => s.solved).length;
          const pct = Math.round((solvedStepsCount / rm.steps.length) * 100);

          return (
            <div
              key={rm.id}
              className="glass-panel p-5 rounded-xl flex flex-col justify-between border-transparent hover:border-slate-800 transition-all duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded ${
                    rm.difficulty === "Low Level" ? "bg-emerald-500/10 text-emerald-400" :
                    rm.difficulty === "Medium Level" ? "bg-amber-500/10 text-amber-400" :
                    "bg-red-500/10 text-red-500"
                  }`}>
                    {rm.difficulty}
                  </span>
                  <span className="text-[10px] text-amber-400 font-bold font-mono">+{rm.xpReward} XP Bundle</span>
                </div>

                <div>
                  <h3 className="text-md font-bold text-white leading-tight">{rm.title}</h3>
                  <p className="text-xs text-gray-400 mt-1 lines-clamp-3 leading-normal">
                    {rm.description}
                  </p>
                </div>

                {/* Road Progression Tracker */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-gray-400">Progression</span>
                    <span className="text-indigo-400">{pct}% Complete</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
                    <div
                      className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Steps Visual Sequence Timeline */}
                <div className="space-y-3 pt-2">
                  {rm.steps.map((st, sIdx) => (
                    <div
                      key={st.id}
                      onClick={() => onSelectProblem(st.id)}
                      className="group bg-slate-900/60 p-3 rounded-lg border border-slate-850 cursor-pointer hover:border-indigo-500/20 hover:bg-slate-850/40 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center font-mono text-xs font-bold ${
                          st.solved ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-400" : "bg-slate-950 border-slate-800 text-gray-500"
                        }`}>
                          {st.solved ? <CheckCircle className="h-3.5 w-3.5" /> : sIdx + 1}
                        </div>
                        <span className="text-xs font-bold text-gray-300 group-hover:text-indigo-400 transition-colors">
                          {st.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono">#{st.id}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center gap-1 text-[11px] text-gray-500 uppercase font-bold tracking-widest justify-center">
                <Compass className="h-3.5 w-3.5 animate-pulse" />
                <span>Follow Curated Roadmap Sequence</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
