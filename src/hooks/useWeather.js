import { useState } from "react";
import { searchCity, getWeather } from "../services/weatherApi";
import { getWeatherInfo } from "../utils/weatherCodes";

function useWeather() {
    const [weather, setWeather] = useState(null);
    const [hourlyForecast, setHourlyForecast] = useState([]);
    const [weeklyForecast, setWeeklyForecast] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function fetchWeather(city) {
        try {
            setLoading(true);
            setError("");

            // Find the city
            const cities = await searchCity(city);
            const selectedCity = cities[0];

            // Get weather using its coordinates
            const data = await getWeather(
                selectedCity.latitude,
                selectedCity.longitude
            );

            const current = data.current;
            const currentInfo = getWeatherInfo(current.weather_code);

            const currentHourIndex = data.hourly.time.findIndex((time) => new Date(time) >= new Date(current.time));

            const forecastStartIndex = Math.max(currentHourIndex, 0);

            // Prepare current weather
            setWeather({
                city: selectedCity.name,
                country: selectedCity.country,
                temperature: Math.round(current.temperature_2m),
                feelsLike: Math.round(current.apparent_temperature),
                condition: currentInfo.description,
                icon: currentInfo.icon,
                humidity: current.relative_humidity_2m,
                windSpeed: current.wind_speed_10m,
                visibility: Math.round(data.hourly.visibility[forecastStartIndex] / 1000),
                high: Math.round(data.daily.temperature_2m_max[0]),
                low: Math.round(data.daily.temperature_2m_min[0]),
            });

            // Prepare hourly forecast
            const hours = data.hourly.time.slice(forecastStartIndex, forecastStartIndex + 6);

            const hourly = hours.map((time, index) => {
                const actualIndex = forecastStartIndex + index;
                const info = getWeatherInfo(data.hourly.weather_code[actualIndex]);

                return {
                    time: new Date(time).toLocaleTimeString("en", {
                        hour: "numeric",
                        hour12: true,
                    }),
                    temperature: Math.round(data.hourly.temperature_2m[actualIndex]),
                    icon: info.icon,
                };
            });

            setHourlyForecast(hourly);

            // Prepare weekly forecast
            const weekly = data.daily.time.map((day, index) => {
                const info = getWeatherInfo(data.daily.weather_code[index]);

                return {
                    day: new Date(day + "T12:00:00").toLocaleDateString("en", {
                        weekday: "long",
                    }),
                    high: Math.round(data.daily.temperature_2m_max[index]),
                    low: Math.round(data.daily.temperature_2m_min[index]),
                    icon: info.icon,
                };
            });

            setWeeklyForecast(weekly);
                return true;
        } catch (err) {
            setError(err.message || "Something went wrong.");
            return false;
        } finally {
            setLoading(false);
        }
    }


    async function fetchWeatherByLocation() {
        try {
            setLoading(true);
            setError("");
        
            if (!navigator.geolocation) {
                throw new Error("Geolocation is not supported by your browser.");
            }
        
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;
                    
                        const data = await getWeather(latitude, longitude);
                        const current = data.current;
                        const currentInfo = getWeatherInfo(current.weather_code);
                    
                        const currentHourIndex = data.hourly.time.findIndex(
                            (time) => new Date(time) >= new Date(current.time)
                        );
                    
                        const forecastStartIndex = Math.max(currentHourIndex, 0);
                    
                        setWeather({
                            city: "Your Location",
                            country: "",
                            temperature: Math.round(current.temperature_2m),
                            feelsLike: Math.round(current.apparent_temperature),
                            condition: currentInfo.description,
                            icon: currentInfo.icon,
                            humidity: current.relative_humidity_2m,
                            windSpeed: current.wind_speed_10m,
                            visibility: Math.round(
                                data.hourly.visibility[forecastStartIndex] / 1000
                            ),
                            high: Math.round(data.daily.temperature_2m_max[0]),
                            low: Math.round(data.daily.temperature_2m_min[0]),
                        });
                    
                        const hours = data.hourly.time.slice(
                            forecastStartIndex,
                            forecastStartIndex + 6
                        );
                    
                        const hourly = hours.map((time, index) => {
                            const actualIndex = forecastStartIndex + index;
                            const info = getWeatherInfo(
                                data.hourly.weather_code[actualIndex]
                            );
                        
                            return {
                                time: new Date(time).toLocaleTimeString("en", {
                                    hour: "numeric",
                                    hour12: true,
                                }),
                                temperature: Math.round(
                                    data.hourly.temperature_2m[actualIndex]
                                ),
                                icon: info.icon,
                            };
                        });
                    
                        setHourlyForecast(hourly);
                    
                        const weekly = data.daily.time.map((day, index) => {
                            const info = getWeatherInfo(data.daily.weather_code[index]);
                        
                            return {
                                day: new Date(day + "T12:00:00").toLocaleDateString(
                                    "en",
                                    { weekday: "long" }
                                ),
                                high: Math.round(data.daily.temperature_2m_max[index]),
                                low: Math.round(data.daily.temperature_2m_min[index]),
                                icon: info.icon,
                            };
                        });
                    
                        setWeeklyForecast(weekly);
                    } catch (err) {
                        setError(err.message || "Unable to retrieve local weather.");
                    } finally {
                        setLoading(false);
                    }
                },
                () => {
                    setError("Location permission denied or unavailable.");
                    setLoading(false);
                }
            );
        } catch (err) {
            setError(err.message || "Unable to retrieve local weather.");
            setLoading(false);
        }
    }


    return {
        weather,
        hourlyForecast,
        weeklyForecast,
        loading,
        error,
        fetchWeather,
        fetchWeatherByLocation,
    };
}

export default useWeather;
