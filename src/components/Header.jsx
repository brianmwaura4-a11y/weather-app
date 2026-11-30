import { CloudSun, Sun, Moon } from "lucide-react";

function Header({ unit, onUnitChange, darkMode, onThemeChange }) {
    return (
        <header className="flex flex-wrap items-center justify-between gap-4 py-5 sm:flex-nowrap">
            <div className="flex shrink-0 items-center gap-2">
                <CloudSun size={32} className="text-sky-600 dark:text-sky-400" />

                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                    WeatherCast
                </h1>
            </div>

            <nav className="flex shrink-0 items-center gap-2 sm:gap-3">
                <button
                    onClick={onThemeChange}
                    className="rounded-full bg-white/50 p-3 text-slate-700 transition hover:bg-white/80 dark:bg-slate-800 dark:text-yellow-400 dark:hover:bg-slate-700"
                    aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                    title= {darkMode ? "Switch to light mode" : "Switch to dark mode"}>
                        {darkMode ? <Sun size={21} /> : <Moon size={21} />}
                </button>

                <div className="flex rounded-full bg-white/50 p-1 dark:bg-slate-800">
                    <button
                      onClick={() => onUnitChange("C")}
                      className={`rounded-full px-3 py-2 text-sm font-semibold ${
                        unit === "C" ? "bg-sky-500 text-white" : "text-slate-700 dark:text-slate-300"
                      }`}>
                        °C
                    </button>

                    <button 
                      onClick={() => onUnitChange("F")}
                      className={`rounded-full px-3 py-2 text-sm font-semibold ${
                        unit === "F" ? "bg-sky-500 text-white" : "text-slate-700 dark:text-slate-300"
                      }`}>
                        °F
                      </button>
                </div>
            </nav>
        </header>
    );
}

export default Header;
