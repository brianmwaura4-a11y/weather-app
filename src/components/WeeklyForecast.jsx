import WeatherIcon from "../utils/WeatherIcon";
import { convertTemperature } from "../utils/temperature";

function WeeklyForecast({ forecasts, unit }) {
    return (
        <section className="rounded-3xl border border-white/50 bg-white/40 p-6 shadow-lg backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/70">

            <h2 className="mb-6 text-xl font-bold text-slate-800 dark:text-white">
                7-Day Forecast
            </h2>

            <div className="space-y-5 sm:space-y-6">

                {forecasts.map((forecast) => (
                    <div  key={forecast.day} className="flex items-center justify-between gap-2 rounded-xl p-2 transition-colors hover:bg-sky-50 dark:hover:bg-slate-700/60 sm:gap-3">
                        <p className="w-24 text-sm font-medium text-slate-700 dark:text-slate-200">
                            {forecast.day}
                        </p>

                        <WeatherIcon condition={forecast.icon} size={26} className="text-sky-600 dark:text-sky-400" />

                        <div className="flex gap-4 text-sm">
                            <span className="font-bold text-slate-800 dark:text-white">
                                {convertTemperature(forecast.high, unit)}°
                            </span>

                            <span className="text-slate-500 dark:text-slate-200">
                                {convertTemperature(forecast.low, unit)}°
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WeeklyForecast;
