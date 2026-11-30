import { CloudSun, Heart, Moon } from "lucide-react";

function Header({ unit, onUnitChange }) {
    return (
        <header className="flex items-center justify-between py-5">
            <div className="flex items-center gap-2">
                <CloudSun size={32} className="text-sky-600" />

                <h1 className="text-2xl font-bold text-slate-800">
                    WeatherCast
                </h1>
            </div>

            <nav className="flex items-center gap-3">
                <button className="rounded-full bg-white/50 p-3 text-slate-700 hoover:bg-white/80" aria-label="Favorites">
                        <Heart size={21} />
                </button>

                <div className="flex rounded-full bg-white/50 p-1">
                    <button
                      onClick={() => onUnitChange("C")}
                      className={`rounded-full px-3 py-2 text-sm font-semibold ${
                        unit === "C" ? "bg-sky-500 text-white" : "text-slate-700"
                      }`}>
                        °C
                    </button>

                    <button 
                      onClick={() => onUnitChange("F")}
                      className={`rounded-full px-3 py-2 text-sm font-semibold ${
                        unit === "F" ? "bg-sky-500 text-white" : "text-slate-700"
                      }`}>
                        °F
                      </button>
                </div>
            </nav>
        </header>
    );
}

export default Header;
