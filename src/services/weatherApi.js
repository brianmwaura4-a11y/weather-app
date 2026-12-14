const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Search for a city
export async function searchCity(city) {
    const params = new URLSearchParams({
        name: city,
        count: 5,
        language: "en",
        format: "json",
    });
    const response = await fetch(`${GEOCODING_URL}?${params}`);

    if (!response.ok) {
        throw new Error("Unable to search for this city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Try another city.");
    }
    return data.results;
}

// Get weather using geographical coordinates
export async function getWeather(latitude, longitude) {
    const params = new URLSearchParams({
        latitude,
        longitude,
        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m",
            "is_day",
        ].join(","),
        hourly: [
            "temperature_2m",
            "weather_code",
            "visibility",
            "is_day",
        ].join(","),
        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "sunrise",
            "sunset",
        ].join(","),
        timezone: "auto",
        forecast_days: 7,
    });

    const response = await fetch(`${WEATHER_URL}?${params}`);

    if (!response.ok) {
        throw new Error("Unable to retrieve weather information.");
    }

    return response.json();
}
// Get current weather from our secure server-side endpoint
export async function getCurrentWeather(location) {
    const params = new URLSearchParams({
        q: location,
    });

    const response = await fetch(
        `/api/current-weather?${params}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Unable to retrieve current weather."
        );
    }

    return data;
}
