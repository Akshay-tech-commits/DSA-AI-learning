import { useState, useEffect } from "react";
import {
  Trophy,
  BookOpen,
  LayoutDashboard,
  Layers,
  Sparkles,
  MessageSquare,
  Award,
  Flame,
  LogOut,
  Sun,
  Moon
} from "lucide-react";
import { UserStats } from "./types";
import { getProblemById } from "./data/problems";
import { useAuth } from "./contexts/AuthContext";
import AuthPanel from "./components/AuthPanel";
import { authFetch } from "./lib/api";

// Load subcomponents
import Dashboard from "./components/Dashboard";
import ProblemLibrary from "./components/ProblemLibrary";
import CodingWorkspace from "./components/CodingWorkspace";
import Leaderboard from "./components/Leaderboard";
import Contests from "./components/Contests";
import Community from "./components/Community";
import Roadmaps from "./components/Roadmaps";
import MobileNav from "./components/MobileNav";

export default function App() {
  const { user, loading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<"dashboard" | "library" | "roadmaps" | "leaderboard" | "contests" | "community" | "workspace">("dashboard");
  const [activeProblemId, setActiveProblemId] = useState<number | null>(null);

  const displayName =
    (user?.profile as { name?: string } | undefined)?.name ||
    user?.email?.split("@")[0] ||
    "Scholar";
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("dsa_mentor_theme") as "dark" | "light") || "dark";
  });

  // Track state syncing properly
  const [userStats, setUserStats] = useState<UserStats>({
    solvedCount: 0,
    totalSubmissions: 0,
    successRate: 0,
    weakTopics: ["Recursion", "Dynamic Programming"],
    strongTopics: ["Arrays", "Stacks"],
    streak: 1,
    coins: 120,
    badges: ["First Steps", "Code Warrior"]
  });
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync theme with document class list
  useEffect(() => {
    localStorage.setItem("dsa_mentor_theme", theme);
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
  }, [theme]);

  // Sync state from server database
  const syncState = async () => {
    if (!user) return;
    try {
      const resp = await authFetch("/api/state");
      const data = await resp.json();
      if (data) {
        if (data.userStats) setUserStats(data.userStats);
        if (data.submissions) setSubmissions(data.submissions);
      }
    } catch (err) {
      console.error("Failed to sync backend state:", err);
    }
  };

  useEffect(() => {
    if (user) syncState();
  }, [activeTab, user]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  const selectProblem = (id: number) => {
    setActiveProblemId(id);
    setActiveTab("workspace");
    setIsMobileMenuOpen(false);
  };

  const handleBackToLibrary = () => {
    setActiveProblemId(null);
    setActiveTab("library");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#060813] text-gray-400">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <AuthPanel />;
  }

  const tabLabels: Record<string, string> = {
    dashboard: "Dashboard",
    library: "Problems",
    workspace: "Coding",
    roadmaps: "Roadmaps",
    leaderboard: "Leaderboard",
    contests: "Contests",
    community: "Community",
  };

  const handleMobileTab = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab !== "workspace") setActiveProblemId(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row font-sans overflow-x-hidden transition-colors duration-300 ${
      theme === "light" ? "bg-slate-50 text-slate-900" : "bg-[#060813] text-gray-100"
    }`}>
      
      {/* Mobile top bar */}
      <header className={`lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b shrink-0 ${
        theme === "light" ? "bg-white border-slate-200" : "bg-[#080b18] border-slate-800/80"
      }`}>
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="h-5 w-5 text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">DSA Mentor AI</p>
            <p className="text-[10px] text-gray-500 truncate">
              {tabLabels[activeTab] ?? "Home"} · {displayName}
            </p>
          </div>
        </div>
        <div className={`text-[10px] font-bold px-2 py-1 rounded-full shrink-0 ${
          theme === "light" ? "bg-amber-100 text-amber-700" : "bg-amber-500/10 text-amber-400"
        }`}>
          {userStats.streak}🔥
        </div>
      </header>

      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col w-64 border-r h-screen sticky top-0 shrink-0 justify-between transition-colors duration-300 ${
        theme === "light" ? "bg-white border-slate-205 border-slate-200" : "bg-[#080b18] border-slate-900/80"
      }`}>
        <div>
          {/* Brand Logo Header */}
          <div className={`p-4 lg:p-5 border-b flex items-center justify-center lg:justify-start gap-3 transition-colors ${
            theme === "light" ? "bg-slate-50/50 border-slate-100" : "bg-slate-950/20 border-slate-900/60"
          }`}>
            <div className={`w-8 h-8 lg:w-9 lg:h-9 rounded-lg flex items-center justify-center shrink-0 ${
              theme === "light" ? "bg-indigo-600/10 border border-indigo-500/10 text-indigo-600" : "bg-indigo-600/20 border border-indigo-500/30 text-indigo-400"
            }`}>
              <Sparkles className="h-4 lg:h-4.5 lg:w-4.5 animate-pulse" />
            </div>
            <div className="hidden lg:block min-w-0">
              <h1 className={`text-sm font-extrabold tracking-tight flex items-center gap-1.5 ${
                theme === "light" ? "text-slate-900" : "text-white"
              }`}>
                <span>DSA Mentor AI</span>
                <span className="text-[8px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-1 py-0.5 rounded uppercase">
                  v1.2
                </span>
              </h1>
              <p className="text-[10px] text-gray-500 font-medium">Funded Scholar Edition</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-2 lg:px-3 py-5 space-y-2">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "library", label: "Problem Library", icon: BookOpen },
              { id: "roadmaps", label: "Roadmaps", icon: Layers },
              { id: "leaderboard", label: "Leaderboard", icon: Trophy },
              { id: "contests", label: "Contests", icon: Award },
              { id: "community", label: "Community", icon: MessageSquare }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id || (tab.id === "library" && activeTab === "workspace");
              const activeBtnStyle = theme === "light"
                ? "bg-indigo-50 border border-indigo-200/50 text-indigo-600 font-extrabold"
                : "bg-indigo-600/15 border border-indigo-500/25 text-indigo-400 font-bold";
              const inactiveBtnStyle = theme === "light"
                ? "text-slate-600 hover:text-slate-900 border border-transparent hover:bg-slate-100/60"
                : "text-gray-400 hover:text-white border border-transparent hover:bg-slate-800/40";
              
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setActiveProblemId(null);
                  }}
                  className={`flex items-center justify-center lg:justify-start gap-3 p-3 lg:px-3.5 lg:py-2.5 rounded-lg w-full text-xs font-semibold uppercase tracking-wider transition-all text-left ${
                    isActive ? activeBtnStyle : inactiveBtnStyle
                  }`}
                  title={tab.label}
                >
                  <Icon className="h-5 w-5 lg:h-4 lg:w-4 shrink-0" />
                  <span className="hidden lg:block truncate">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Stats Snapshot & Profile (Adaptive style) */}
        <div className={`p-3 lg:p-4 border-t space-y-3.5 ${
          theme === "light" ? "border-slate-100 bg-slate-50/40" : "border-slate-900 bg-slate-950/40"
        }`}>
          <div className={`flex items-center gap-2 p-2 lg:px-3 lg:py-2 rounded-lg text-xs font-bold justify-center ${
            theme === "light" 
              ? "bg-amber-500/10 border border-amber-500/20 text-amber-700" 
              : "bg-amber-500/10 border border-amber-500/10 text-amber-400"
          }`} title={`${userStats.streak} Day Streak`}>
            <Flame className="h-4.5 w-4.5 text-amber-500 shrink-0 animate-pulse" />
            <span className="hidden lg:inline">{userStats.streak} Day Streak</span>
            <span className="lg:hidden text-[10px]">{userStats.streak}D</span>
          </div>

          <div className={`flex items-center justify-center lg:justify-start gap-2.5 p-2 lg:p-2.5 rounded-lg border ${
            theme === "light" ? "bg-slate-100/60 border-slate-200/50" : "bg-slate-900/20 border-slate-900/40"
          }`}>
            <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center uppercase shrink-0 border ${
              theme === "light" ? "bg-indigo-100 text-indigo-700 border-indigo-200" : "bg-slate-800 text-indigo-400 border-slate-700"
            }`}>
              {displayName.substring(0, 2)}
            </div>
            <div className="hidden lg:block text-left min-w-0 flex-1">
              <p className={`text-xs font-extrabold truncate ${
                theme === "light" ? "text-slate-800" : "text-white"
              }`}>
                {displayName}
              </p>
              <p className={`text-[10px] leading-normal mt-0.5 truncate ${
                theme === "light" ? "text-slate-500" : "text-gray-500"
              }`}>
                {user.email}
              </p>
              <div className={`text-[10px] leading-normal mt-1 truncate ${
                theme === "light" ? "text-slate-500" : "text-gray-450"
              }`}>XP: {userStats.coins}</div>
            </div>
          </div>

          <button
            onClick={() => signOut()}
            className={`w-full p-2 rounded-lg flex items-center justify-center gap-2 text-[10px] uppercase font-bold transition-all border ${
              theme === "light"
                ? "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200/80"
                : "bg-slate-900/50 border-slate-800 text-gray-400 hover:text-white hover:bg-slate-800"
            }`}
            title="Sign out"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Sign Out</span>
          </button>

          {/* Quick Settings Action Row (Theme Toggle) */}
          <div className="pt-1 font-mono">
            <button
              onClick={handleToggleTheme}
              className={`w-full p-2.5 rounded-lg flex items-center justify-center gap-2 text-[10px] uppercase font-bold transition-all border cursor-pointer ${
                theme === "light"
                  ? "bg-slate-100 border-slate-200 text-slate-750 text-slate-705 text-slate-700 hover:bg-slate-200/80"
                  : "bg-slate-900/50 border-slate-800 text-gray-300 hover:bg-slate-800 hover:text-white"
              }`}
              title={theme === "light" ? "Enable Dark Mode" : "Enable Light Mode"}
            >
              {theme === "light" ? (
                <>
                  <Moon className="h-4 w-4 text-indigo-600" />
                  <span className="hidden lg:inline ml-1 text-[9px]">Dark Canvas</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 text-amber-500" />
                  <span className="hidden lg:inline ml-1 text-[9px]">Light Canvas</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto mobile-main-pad lg:pb-0">
        
        <div className={`hidden sm:block text-center py-2 px-4 transition-all text-[11px] shrink-0 border-b ${
          theme === "light" 
            ? "bg-indigo-50 text-indigo-700 border-indigo-100 font-semibold" 
            : "bg-indigo-900/35 text-indigo-200 border-indigo-500/15"
        }`}>
          🚀 <span className={`font-extrabold ${theme === "light" ? "text-indigo-850" : "text-white"}`}>DSA Mentor AI:</span> Level up your algorithmic capacity under custom-guided live tutoring feedback.
        </div>

        <main className="flex-1 w-full max-w-7xl mx-auto p-3 sm:p-6 lg:p-8">
          {activeTab === "dashboard" && (
            <Dashboard
              stats={userStats}
              submissions={submissions}
              onSelectProblem={selectProblem}
            />
          )}

          {activeTab === "library" && (
            <ProblemLibrary
              onSelectProblem={selectProblem}
              submissions={submissions}
            />
          )}

          {activeTab === "roadmaps" && (
            <Roadmaps
              onSelectProblem={selectProblem}
              submissions={submissions}
            />
          )}

          {activeTab === "leaderboard" && (
            <Leaderboard stats={userStats} />
          )}

          {activeTab === "contests" && (
            <Contests onSelectProblem={selectProblem} />
          )}

          {activeTab === "community" && (
            <Community />
          )}

          {activeTab === "workspace" && activeProblemId && (
            <CodingWorkspace
              problem={getProblemById(activeProblemId)}
              onBack={handleBackToLibrary}
              onSubmissionSuccess={syncState}
            />
          )}
        </main>
      </div>

      <MobileNav
        activeTab={activeTab}
        onTabChange={handleMobileTab}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSignOut={signOut}
        isMenuOpen={isMobileMenuOpen}
        onMenuOpenChange={setIsMobileMenuOpen}
      />
    </div>
  );
}
