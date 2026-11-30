import { Clock, Trash2 } from "lucide-react";

function SearchHistory({ history, onSelect, onClear }) {
    if (history.length === 0) {
        return null;
    }

    return (
        <section className="mt-4 rounded-2xl border border-white/50 bg-white/40 p-5 shadow-md backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/70">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Clock size={18} className="text-sky-600 dark:text-sky-400" />

                    <h2 className="font-semibold text-slate-800 dark:text-white">
                        Recent Searches
                    </h2>
                </div>

                <button
                  onClick={onClear}
                  className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700">
                    <Trash2 size={16} />
                    Clear  
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                {history.map((city) => (
                    <button
                      key={city}
                      onClick={() => onSelect(city)}
                      className="rounded-full bg-white/70 px-4 py-2 text-sm text-slate-700 transition hover:bg-sky-100 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600">
                        {city}
                    </button>
                ))}
            </div>
        </section>

    );
}

export default SearchHistory;
