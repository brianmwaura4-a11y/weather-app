import WeatherIcon from "../utils/WeatherIcon";
import { convertTemperature } from "../utils/temperature";

function HourlyForecast({ forecasts, unit }) {
    return (
        <section className="rounded-3xl border border-white/50 bg-white/40 p-6 shadow-lg backdrop-blur-xl">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Hourly Forecast
            </h2>

            <div className="flex gap-6 overflow-x-auto pb-3">
                {forecasts.map((forecast) => (
                    <div key={forecast.time} className="flex min-w-16 flex-col items-center gap-3">
                        <p className="text-sm text-slate-500">
                            {forecast.time}
                        </p>

                        <WeatherIcon condition={forecast.icon} size={30} className="text-sky-600" />

                        <p className="font-bold text-slate-800">
                            {convertTemperature(forecast.temperature, unit)}°
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default HourlyForecast;
