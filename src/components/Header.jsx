import { CloudSun, Heart, Moon } from "lucide-react";

function Header() {
    return (
        <header className="flex items-center justify-between py-5">
            <div className="flex items-center gap-2">
                <CloudSun size={32} className="text-sky-600" />

                <h1 className="text-2xl font-bold text-slate-800">
                    WeatherCast
                </h1>
            </div>

            <nav className="flex items-center gap-4">
                <button className="rounded-full bg-white/50 p-3 text-slate-700 hoover:bg-white/80" aria-label="Favorites">
                        <Heart size={21} />
                </button>

                <button className="rounded-full bg-white/50 p-3 text-slate-700 hover:bg-white/80" aria-label="Toggle dark mode">
                        <Moon size={21} />
                </button>
            </nav>
        </header>
    );
}

export default Header;
