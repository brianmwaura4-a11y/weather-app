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
            className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/40 p-3 shadow-lg backdrop-blur-xl">
            <Search className="shrink-0 text-sky-600" size={22} />

            <input
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Search for a city..."
              className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-500" 
            />

            <button
              type="submit"
              className="shrink-0 rounded-xl bg-sky-500 px-5 py-3 text-white transition hover:bg-sky-600" >
                Search
            </button>

            <button
              type="button"
              onClick={onLocation}
              className="shrink-0 rounded-xl bg-white p-3 text-sky-600 transition hover:bg-sky-50" aria-label="Use current location">
                <MapPin size={20} />
              </button>
        </form>
    );
}

export default SearchBar;
