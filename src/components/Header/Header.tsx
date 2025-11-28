import { Bitcoin, Moon, Sun } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

export function Header() {
  const { darkMode, toggleDarkMode, cardBg, borderColor, textSecondary } = useTheme();
  return (
    <header className={`${cardBg} ${borderColor} border-b sticky top-0 z-50 backdrop-blur-sm bg-opacity-90`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500 bg-opacity-20 rounded-lg">
              <Bitcoin className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold">BTC Reserve Pool</h1>
              <p className={`text-xs ${textSecondary}`}>Multi-Company Treasury</p>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg ${borderColor} border transition-colors hover:bg-opacity-50 ${cardBg}`}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

