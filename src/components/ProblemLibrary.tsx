import { useState, useMemo } from "react";
import { Search, Filter, BookOpen, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Problem, Difficulty } from "../types";
import { TOPICS, getProblems } from "../data/problems";

interface ProblemLibraryProps {
  onSelectProblem: (id: number) => void;
  submissions: any[];
}

export default function ProblemLibrary({ onSelectProblem, submissions }: ProblemLibraryProps) {
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [page, setPage] = useState(1);
  const [isDiffOpen, setIsDiffOpen] = useState(false);
  const [isTopicOpen, setIsTopicOpen] = useState(false);
  const limit = 15;

  const currentFilters = useMemo(() => {
    return {
      topic: selectedTopic === "All" ? undefined : selectedTopic,
      difficulty: selectedDifficulty === "All" ? undefined : selectedDifficulty as Difficulty,
      search: search.trim() || undefined
    };
  }, [selectedTopic, selectedDifficulty, search]);

  // Retrieve matching problems from the library engine on change
  const { total, problems, totalPages } = useMemo(() => {
    return getProblems(page, limit, currentFilters);
  }, [page, currentFilters]);

  // Adjust page boundary if filters change
  const handleTopicChange = (topic: string) => {
    setSelectedTopic(topic);
    setPage(1);
  };

  const handleDifficultyChange = (diff: string) => {
    setSelectedDifficulty(diff);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  // Check if user solved the problem
  const solvedSet = useMemo(() => {
    return new Set(
      submissions.filter(s => s.status === "Accepted").map(s => s.problemId)
    );
  }, [submissions]);

  return (
    <div className="space-y-6">
      {/* Search and Filters Header */}
      <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search problems, topics or tags..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Difficulty Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => { setIsDiffOpen(!isDiffOpen); setIsTopicOpen(false); }}
              className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 text-xs text-white font-bold cursor-pointer hover:bg-slate-700 transition-colors"
            >
              <span className="text-gray-400 font-normal">Level:</span>
              <span>{selectedDifficulty === "All" ? "All Levels" : `${selectedDifficulty}`}</span>
            </button>
            {isDiffOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsDiffOpen(false)} />
                <div className="absolute left-0 lg:right-0 lg:left-auto mt-1 w-40 rounded-lg bg-[#0e1324] border border-slate-700 shadow-xl py-1 z-20 text-xs">
                  {[
                    { value: "All", label: "All Levels" },
                    { value: Difficulty.LOW, label: "Low Level" },
                    { value: Difficulty.MEDIUM, label: "Medium Level" },
                    { value: Difficulty.HIGH, label: "High Level" }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        handleDifficultyChange(opt.value);
                        setIsDiffOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 hover:bg-slate-800 transition-colors ${
                        selectedDifficulty === opt.value ? "text-indigo-400 font-bold bg-slate-800/45" : "text-gray-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Topic Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => { setIsTopicOpen(!isTopicOpen); setIsDiffOpen(false); }}
              className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 text-xs text-white font-bold cursor-pointer hover:bg-[#1a233b] transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
              <span className="text-gray-400 font-normal">Concept:</span>
              <span className="max-w-28 truncate">{selectedTopic === "All" ? "All Topics" : selectedTopic}</span>
            </button>
            {isTopicOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsTopicOpen(false)} />
                <div className="absolute right-0 mt-1 w-48 max-h-60 overflow-y-auto rounded-lg bg-[#0e1324] border border-slate-700 shadow-xl py-1 z-20 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      handleTopicChange("All");
                      setIsTopicOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 hover:bg-slate-800 transition-colors ${
                      selectedTopic === "All" ? "text-indigo-400 font-bold bg-slate-800/45" : "text-gray-300"
                    }`}
                  >
                    All Topics
                  </button>
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        handleTopicChange(topic);
                        setIsTopicOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 hover:bg-slate-800 transition-colors ${
                        selectedTopic === topic ? "text-indigo-400 font-bold bg-slate-800/45" : "text-gray-300"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Sub Heading with totals */}
      <div className="flex items-center justify-between text-xs text-gray-400 font-semibold uppercase tracking-wider px-2">
        <span>Available Problems ({total})</span>
        <span>Showing {problems.length} of {total}</span>
      </div>

      {/* Problems Table View */}
      <div className="glass-panel rounded-xl overflow-hidden border border-slate-800/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-900/40 text-xs font-semibold uppercase tracking-wider text-gray-400">
                <th className="py-3 px-4 w-12 text-center">Status</th>
                <th className="py-3 px-4 w-16">ID</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Topic</th>
                <th className="py-3 px-4 w-32">Difficulty</th>
                <th className="py-3 px-4 w-36">Tags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {problems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500 text-sm">
                    No algorithmic challenges matched your selected filters.<br/>
                    <button
                      onClick={() => { setSearch(""); setSelectedTopic("All"); setSelectedDifficulty("All"); }}
                      className="text-indigo-400 text-xs font-semibold mt-2 hover:underline"
                    >
                      Reset active queries
                    </button>
                  </td>
                </tr>
              ) : (
                problems.map((prob) => {
                  const isSolved = solvedSet.has(prob.id);
                  return (
                    <tr
                      key={prob.id}
                      onClick={() => onSelectProblem(prob.id)}
                      className="hover:bg-slate-800/30 cursor-pointer transition-colors group align-middle"
                    >
                      <td className="py-3.5 px-4 text-center">
                        <div className={`mx-auto w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                          isSolved ? "bg-emerald-500/20 border-emerald-400 text-emerald-400" : "border-slate-700 group-hover:border-slate-500"
                        }`}>
                          {isSolved && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-gray-500">
                        #{prob.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                          {prob.title}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-xs text-gray-400">
                          {prob.topic}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                          prob.difficulty === Difficulty.LOW ? "bg-emerald-500/10 text-emerald-400" :
                          prob.difficulty === Difficulty.MEDIUM ? "bg-amber-500/10 text-amber-400" :
                          "bg-red-500/10 text-red-400"
                        }`}>
                          {prob.difficulty}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {prob.tags.slice(0, 2).map((tag, i) => (
                            <span key={i} className="text-[10px] px-1.5 py-0.5 bg-slate-800 border border-slate-700/50 text-gray-400 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 text-xs">
          <span className="text-gray-400">
            Page <span className="font-bold text-white">{page}</span> of <span className="font-bold text-white">{totalPages}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 bg-slate-900 border border-slate-800 text-gray-400 rounded disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 bg-slate-900 border border-slate-800 text-gray-400 rounded disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
