import { Search, MapPin } from "lucide-react";

function SearchBar() {
    return (
        <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/40 p-3 shadow-lg backdrop-blur-xl">
            <Search className="text-sky-600" size={22} />

            <input
              type="text"
              placeholder="Search for a city..."
              className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-500" 
            />

            <button
              className="shrink-0 rounded-xl bg-sky-500 p-3 text-white transition hoover:bg-sky-600" aria-label="Use current location">
                <MapPin size={20} />
            </button>

        </div>
    );
}

export default SearchBar;
