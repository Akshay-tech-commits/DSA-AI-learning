import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Trophy,
  Menu,
  Layers,
  Award,
  LogOut,
  Sun,
  Moon,
  X,
} from "lucide-react";

type TabId =
  | "dashboard"
  | "library"
  | "roadmaps"
  | "leaderboard"
  | "contests"
  | "community"
  | "workspace";

interface MobileNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onSignOut: () => void;
  isMenuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
}

const bottomTabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "library", label: "Practice", icon: BookOpen },
  { id: "community", label: "Forum", icon: MessageSquare },
  { id: "leaderboard", label: "Ranks", icon: Trophy },
];

export default function MobileNav({
  activeTab,
  onTabChange,
  theme,
  onToggleTheme,
  onSignOut,
  isMenuOpen,
  onMenuOpenChange,
}: MobileNavProps) {
  const isLight = theme === "light";

  return (
    <>
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => onMenuOpenChange(false)}
          aria-hidden
        />
      )}

      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-50 border-t ${
          isLight
            ? "bg-white border-slate-200"
            : "bg-[#080b18] border-slate-800/80"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <nav className="flex items-stretch justify-around px-1 pt-1">
          {bottomTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              activeTab === tab.id ||
              (tab.id === "library" && activeTab === "workspace");
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onTabChange(tab.id);
                  onMenuOpenChange(false);
                }}
                className={`flex flex-col items-center justify-center gap-0.5 min-w-[4rem] min-h-[3.25rem] px-2 py-2 rounded-lg transition-colors ${
                  isActive
                    ? isLight
                      ? "text-indigo-600"
                      : "text-indigo-400"
                    : isLight
                      ? "text-slate-500"
                      : "text-gray-500"
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? "scale-110" : ""}`} />
                <span className="text-[10px] font-semibold">{tab.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onMenuOpenChange(!isMenuOpen)}
            className={`flex flex-col items-center justify-center gap-0.5 min-w-[4rem] min-h-[3.25rem] px-2 py-2 rounded-lg ${
              isMenuOpen
                ? isLight
                  ? "text-indigo-600"
                  : "text-indigo-400"
                : isLight
                  ? "text-slate-500"
                  : "text-gray-500"
            }`}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="text-[10px] font-semibold">More</span>
          </button>
        </nav>
      </div>

      {isMenuOpen && (
        <div
          className={`lg:hidden fixed inset-x-3 bottom-[4.5rem] z-50 rounded-xl border p-3 space-y-1 shadow-2xl ${
            isLight
              ? "bg-white border-slate-200"
              : "bg-[#0c1020] border-slate-700"
          }`}
          style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          {[
            { id: "roadmaps" as TabId, label: "Roadmaps", icon: Layers },
            { id: "contests" as TabId, label: "Contests", icon: Award },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onTabChange(item.id);
                  onMenuOpenChange(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold ${
                  activeTab === item.id
                    ? isLight
                      ? "bg-indigo-50 text-indigo-700"
                      : "bg-indigo-600/15 text-indigo-300"
                    : isLight
                      ? "text-slate-700 hover:bg-slate-50"
                      : "text-gray-300 hover:bg-slate-800/50"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold ${
              isLight ? "text-slate-700" : "text-gray-300"
            }`}
          >
            {isLight ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            {isLight ? "Dark mode" : "Light mode"}
          </button>
          <button
            type="button"
            onClick={() => {
              onMenuOpenChange(false);
              onSignOut();
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold ${
              isLight ? "text-red-600" : "text-red-400"
            }`}
          >
            <LogOut className="h-5 w-5" />
            Sign out
          </button>
        </div>
      )}
    </>
  );
}
