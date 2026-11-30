import { Heart, X } from "lucide-react";

function FavoriteCities({ favorites, onSelect, onRemove }) {
    if (favorites.length === 0) {
        return null;
    }

    return (
        <section className="mt-4 rounded-2xl border border-white/50 bg-white/40 p-5 shadow-md backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2">
                <Heart size={18} className="text-rose-500" />

                <h2 className="font-semibold text-slate-800">
                    Favorite Cities
                </h2>
            </div>

            <div className="flex flex-wrap gap-2">
                {favorites.map((city) => (
                    <div key={city} className="flex items-center gap-2 rounded-full bg-white/70 py-2 pl-4 pr-2">
                        <button
                          onClick={() => onSelect(city)}
                          className="text-sm text-slate-700 hover:text-sky-600">
                            {city}
                          </button>

                          <button
                            onClick={() => onRemove(city)}
                            aria-label={`Remove ${city} from favorites`}
                            className="rounded-full p-1 text-slate-400 hover:bg-rose-100 hover:text-rose-500">
                                <X size={15} />
                            </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FavoriteCities;
