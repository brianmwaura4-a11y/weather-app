import WeatherIcon from "../utils/WeatherIcon";
import { convertTemperature } from "../utils/temperature";

function WeeklyForecast({ forecasts, unit }) {
    return (
        <section className="rounded-3xl border border-white/50 bg-white/40 p-6 shadow-lg backdrop-blur-xl">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                7-Day Forecast
            </h2>

            <div className="space-y-5">

                {forecasts.map((forecast) => (
                    <div  key={forecast.day} className="flex items-center justify-between gap-3">
                        <p className="w-24 text-sm font-medium text-slate-700">
                            {forecast.day}
                        </p>

                        <WeatherIcon condition={forecast.icon} size={26} className="text-sky-600" />

                        <div className="flex gap-4 text-sm">
                            <span className="font-bold text-slate-800">
                                {convertTemperature(forecast.high, unit)}°
                            </span>

                            <span className="text-slate-500">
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
