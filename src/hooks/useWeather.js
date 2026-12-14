import { useCallback, useState } from "react";

import {
    searchCity,
    getWeather,
    getCurrentWeather,
} from "../services/weatherApi";

import { getWeatherInfo } from "../utils/weatherCodes";
import { getWeatherApiInfo } from "../utils/weatherApiCodes";

function useWeather() {
    const [weather, setWeather] = useState(null);
    const [hourlyForecast, setHourlyForecast] = useState([]);
    const [weeklyForecast, setWeeklyForecast] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch weather using a city name
    const fetchWeather = useCallback(async (city) => {
        try {
            setLoading(true);
            setError("");

            // Find the selected city
            const cities = await searchCity(city);
            const selectedCity = cities[0];

            // Fetch current weather and forecasts
            const [currentData, forecastData] = await Promise.all([
                getCurrentWeather(
                    `${selectedCity.latitude},${selectedCity.longitude}`
                ),
                getWeather(
                    selectedCity.latitude,
                    selectedCity.longitude
                ),
            ]);

            // Prepare current weather using WeatherAPI
            const current = currentData.current;

            const currentInfo = getWeatherApiInfo(
                current.condition.code,
                current.is_day
            );

            setWeather({
                city: currentData.location.name,
                country: currentData.location.country,
                temperature: Math.round(current.temp_c),
                feelsLike: Math.round(current.feelslike_c),
                condition: currentInfo.description,
                icon: currentInfo.icon,
                humidity: current.humidity,
                windSpeed: current.wind_kph,
                visibility: current.vis_km,
                high: Math.round(
                    forecastData.daily.temperature_2m_max[0]
                ),
                low: Math.round(
                    forecastData.daily.temperature_2m_min[0]
                ),
            });

            // Find the current hour in the Open-Meteo forecast
            const currentHourIndex = forecastData.hourly.time.findIndex(
                (time) =>
                    new Date(time) >= new Date(forecastData.current.time)
            );

            const forecastStartIndex = Math.max(currentHourIndex, 0);

            // Prepare hourly forecast
            const hours = forecastData.hourly.time.slice(
                forecastStartIndex,
                forecastStartIndex + 6
            );

            const hourly = hours.map((time, index) => {
                const actualIndex = forecastStartIndex + index;

                const info = getWeatherInfo(
                    forecastData.hourly.weather_code[actualIndex],
                    forecastData.hourly.is_day[actualIndex]
                );

                return {
                    time: new Date(time).toLocaleTimeString("en", {
                        hour: "numeric",
                        hour12: true,
                    }),
                    temperature: Math.round(
                        forecastData.hourly.temperature_2m[actualIndex]
                    ),
                    icon: info.icon,
                };
            });

            setHourlyForecast(hourly);

            // Prepare weekly forecast
            const weekly = forecastData.daily.time.map((day, index) => {
                const info = getWeatherInfo(
                    forecastData.daily.weather_code[index]
                );

                return {
                    day: new Date(day + "T12:00:00").toLocaleDateString(
                        "en",
                        { weekday: "long" }
                    ),
                    high: Math.round(
                        forecastData.daily.temperature_2m_max[index]
                    ),
                    low: Math.round(
                        forecastData.daily.temperature_2m_min[index]
                    ),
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
    }, []);

    // Fetch weather using the device's GPS location
    async function fetchWeatherByLocation() {
        try {
            setLoading(true);
            setError("");

            if (!navigator.geolocation) {
                throw new Error(
                    "Geolocation is not supported by your browser."
                );
            }

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;

                        // Fetch current weather and forecasts
                        const [currentData, forecastData] = await Promise.all([
                            getCurrentWeather(`${latitude},${longitude}`),
                            getWeather(latitude, longitude),
                        ]);

                        // Prepare current weather using WeatherAPI
                        const current = currentData.current;

                        const currentInfo = getWeatherApiInfo(
                            current.condition.code,
                            current.is_day
                        );

                        setWeather({
                            city: currentData.location.name,
                            country: currentData.location.country,
                            temperature: Math.round(current.temp_c),
                            feelsLike: Math.round(current.feelslike_c),
                            condition: currentInfo.description,
                            icon: currentInfo.icon,
                            humidity: current.humidity,
                            windSpeed: current.wind_kph,
                            visibility: current.vis_km,
                            high: Math.round(
                                forecastData.daily.temperature_2m_max[0]
                            ),
                            low: Math.round(
                                forecastData.daily.temperature_2m_min[0]
                            ),
                        });

                        // Find the current hour
                        const currentHourIndex =
                            forecastData.hourly.time.findIndex(
                                (time) =>
                                    new Date(time) >=
                                    new Date(forecastData.current.time)
                            );

                        const forecastStartIndex = Math.max(
                            currentHourIndex,
                            0
                        );

                        // Prepare hourly forecast
                        const hours = forecastData.hourly.time.slice(
                            forecastStartIndex,
                            forecastStartIndex + 6
                        );

                        const hourly = hours.map((time, index) => {
                            const actualIndex = forecastStartIndex + index;

                            const info = getWeatherInfo(
                                forecastData.hourly.weather_code[actualIndex],
                                forecastData.hourly.is_day[actualIndex]
                            );

                            return {
                                time: new Date(time).toLocaleTimeString("en", {
                                    hour: "numeric",
                                    hour12: true,
                                }),
                                temperature: Math.round(
                                    forecastData.hourly.temperature_2m[
                                        actualIndex
                                    ]
                                ),
                                icon: info.icon,
                            };
                        });

                        setHourlyForecast(hourly);

                        // Prepare weekly forecast
                        const weekly = forecastData.daily.time.map(
                            (day, index) => {
                                const info = getWeatherInfo(
                                    forecastData.daily.weather_code[index]
                                );

                                return {
                                    day: new Date(
                                        day + "T12:00:00"
                                    ).toLocaleDateString("en", {
                                        weekday: "long",
                                    }),
                                    high: Math.round(
                                        forecastData.daily.temperature_2m_max[
                                            index
                                        ]
                                    ),
                                    low: Math.round(
                                        forecastData.daily.temperature_2m_min[
                                            index
                                        ]
                                    ),
                                    icon: info.icon,
                                };
                            }
                        );

                        setWeeklyForecast(weekly);
                    } catch (err) {
                        setError(
                            err.message ||
                            "Unable to retrieve local weather."
                        );
                    } finally {
                        setLoading(false);
                    }
                },
                () => {
                    setError(
                        "Location permission denied or unavailable."
                    );
                    setLoading(false);
                }
            );
        } catch (err) {
            setError(
                err.message || "Unable to retrieve local weather."
            );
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