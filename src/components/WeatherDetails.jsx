import { Droplets, Wind, Eye } from "lucide-react";

function WeatherDetails({ weather }) {
    const details = [
        {
            label: "Humidity",
            value: `${weather.humidity}%`,
            icon: Droplets,
        },
        {
            label: "Wind Speed",
            value: `${weather.windSpeed} km/h`,
            icon: Wind,
        },
        {
            label: "Visibility",
            value: `${weather.visibility} km`,
            icon: Eye,
        },
    ];
    return (
        <section className="grid, grid-cols-1 gap-4 sm:grid-cols-3">
            {details.map((detail) => {
                const Icon = detail.icon;

                return(
                    <div key={detail.label} className="rounded-2xl border-white/50 bg-white/40 p-5 shadow-md backdrop-blur-xl">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-sky-100 p-3">
                                <Icon className="text-sky-600" size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    {detail.label}
                                </p>
                                <p className="mt-1 text-xl font-bold text-slate-800">
                                    {detail.value}
                                </p>
                            </div>
                        </div>                     
                    </div>
                );
            })}
        </section>
    );
}

export default WeatherDetails;
