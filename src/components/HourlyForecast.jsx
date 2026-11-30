import WeatherIcon from "../utils/WeatherIcon";
import { convertTemperature } from "../utils/temperature";

function HourlyForecast({ forecasts, unit }) {
    return (
        <section className="rounded-3xl border border-white/50 bg-white/40 p-6 shadow-lg backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/70">

            <h2 className="mb-6 text-xl font-bold text-slate-800 dark:text-white">
                Hourly Forecast
            </h2>

            <div className="flex gap-6 overflow-x-auto pb-3 [scrollbar-width:thin]">
                {forecasts.map((forecast) => (
                    <div key={forecast.time} className="flex min-w-16 flex-col items-center gap-3">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {forecast.time}
                        </p>

                        <WeatherIcon condition={forecast.icon} size={30} className="text-sky-600 dark:text-sky-400" />

                        <p className="font-bold text-slate-800 dark:text-white">
                            {convertTemperature(forecast.temperature, unit)}°
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default HourlyForecast;
