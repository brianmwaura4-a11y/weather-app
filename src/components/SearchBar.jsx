import { useState } from "react";
import { Search, MapPin } from "lucide-react";

function SearchBar({ onSearch, onLocation }) {
    const [city, setCity] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedCity = city.trim();

        if (!trimmedCity) return;

        onSearch(trimmedCity);
        setCity("");
    }

    return (
        <form
            onSubmit={handleSubmit} 
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/60 bg-white/40 p-3 shadow-lg backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/70 sm:flex-nowrap sm:gap-3">
            <Search className="shrink-0 text-sky-600 dark:text-sky-400" size={22} />

            <input
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Search for a city..."
              className="min-w-0 flex-1 bg-transparent text-slate-800 outline-none placeholder:text-slate-500 dark:text-white dark:placeholder:text-slate-400"
            />

            <button
              type="submit"
              className="shrink-0 rounded-xl bg-sky-500 px-5 py-3 text-white transition hover:bg-sky-600" >
                Search
            </button>

            <button
              type="button"
              onClick={onLocation}
              className="shrink-0 rounded-xl bg-white p-3 text-sky-600 transition hover:bg-sky-50 dark:bg-slate-700 dark:text-sky-400 dark:hover:bg-slate-600" aria-label="Use current location">
                <MapPin size={20} />
              </button>
        </form>
    );
}

export default SearchBar;
