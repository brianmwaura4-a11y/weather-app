import { Heart, MapPin } from "lucide-react";
import WeatherIcon from "../utils/WeatherIcon";
import { convertTemperature } from "../utils/temperature";

function CurrentWeather({ weather, unit, isFavorite, onToggleFavorite }) {
    return (
        <section className="relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-sky-400 to-blue-500 p-6 text-white shadow-xl transition-colors duration-300 dark:border-slate-700 dark:from-slate-800 dark:to-slate-950 sm:p-8">

            <div className="flex items-start justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                      <MapPin size={18} />
    
                      <h2 className="text-lg font-semibold sm:text-xl">
                        {weather.city}, {weather.country}
                      </h2>
                    </div>
    
                    <p className="mt-2 text-sm text-white/80">
                       Current weather
                    </p>
                </div>

                <button
                  onClick={onToggleFavorite}
                  aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                  className="rounded-full bg-white/20 p-3 transition hover:bg-white/30"
                >
                    <Heart
                     size={22}
                     fill={isFavorite ? "currentColor" : "none"}
                     className={isFavorite ? "text-rose-200" : "text-white"} />
                </button>
            </div>
            
            <div className="mt-8 flex items-center justify-between gap-3">
                <div>
                    <p className="text-6xl font-light tracking-tight sm:text-7xl">
                        {convertTemperature(weather.temperature, unit)}°
                    </p>

                    <p className="mt-2 text-xl font-medium">
                        {weather.condition}
                    </p>

                    <p className="mt-2 text-sm text-white/80">
                        Feels like {convertTemperature(weather.feelsLike, unit)}°
                    </p>
                </div>

                <WeatherIcon
                  condition={weather.icon}
                  size={90}
                  className="shrink-0 text-yellow-100 sm:size-[110px]"
                />
            </div>

            <div className="mt-8 flex gap-5 border-t border-white/30 pt-5 text-sm">
                <p>
                    H: {convertTemperature(weather.high, unit)}°
                </p>

                <p>
                    L: {convertTemperature(weather.low, unit)}°
                </p>
            </div>
        </section>
    );
}

export default CurrentWeather;
