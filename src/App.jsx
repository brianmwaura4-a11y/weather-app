import { useEffect, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import SearchHistory from "./components/SearchHistory";
import FavoriteCities from "./components/FavoriteCities";

import useWeather from "./hooks/useWeather";
import useSearchHistory from "./hooks/useSearchHistory";
import useFavorites from "./hooks/useFavorites";

function App() {
  const [unit, setUnit] = useState("C");
  const [ darkMode, setDarkMode ] = useState(() => {
    return localStorage.getItem("weathercast-theme") === "dark";
  })
  const { history, addToHistory, clearHistory } = useSearchHistory();
  const { favorites, toggleFavorite } = useFavorites();
  const {
    weather,
    hourlyForecast,
    weeklyForecast,
    loading,
    error,
    fetchWeather,
    fetchWeatherByLocation,
  } = useWeather();

  async function handleCitySearch(city) {
    const success = await fetchWeather(city);

    if (success) {
      addToHistory(city);
    }
  }

  //Load Nairobi weather when the app starts
  useEffect(() => {
    fetchWeather("Nairobi");
  }, [fetchWeather]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("weathercast-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("weathercast-theme", "light");
    }
  }, [darkMode]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-200 via-sky-100 to-blue-200 px-3 py-4 text-slate-900 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 dark:text-white sm:px-6 sm:py-6 lg:px-8">

      <div className="mx-auto w-full max-w-6xl">
        <Header
          unit={unit} 
          onUnitChange={setUnit}
          darkMode={darkMode}
          onThemeChange={() => setDarkMode(!darkMode)} />

        <section className="mx-auto mt-6 w-full max-w-2xl sm:mt-8">
          <SearchBar
            onSearch={handleCitySearch}
            onLocation={fetchWeatherByLocation}
          />
        </section>

        <section className="mx-auto max-w-2xl">
          <SearchHistory
            history={history}
            onSelect={handleCitySearch}
            onClear={clearHistory}
          />
        </section>

        <section className="mx-auto max-w-2xl">
          <FavoriteCities
            favorites={favorites}
            onSelect={handleCitySearch}
            onRemove={toggleFavorite} />
        </section>

        {loading && (
          <p className="mt-10 rounded-xl bg-red-100 p-4 text-center text-sky-700 dark:bg-sky-950 dark:text-sky-200">
            Loading weather information...
          </p>
        )}

        {error && (
          <p className="mt-10 rounded-xl bg-red-100 p-4 text-center text-red-700 dark:bg-red-950 dark:text-red-200">
            {error}
          </p>
        )}

        {weather && !loading && (
          <>
            <section className="mt-6 sm:mt-8">
              <CurrentWeather
                weather={weather}
                unit={unit}
                isFavorite={favorites.some((city) => city.toLowerCase() === weather.city.toLowerCase())}
                onToggleFavorite={() => toggleFavorite(weather.city)} 
              />
            </section>

            <section className="mt-6">
              <WeatherDetails weather={weather} />
            </section>

            <section className="mt-6">
              <HourlyForecast forecasts={hourlyForecast} unit={unit} />
            </section>

            <section className="mt-6">
              <WeeklyForecast forecasts={weeklyForecast} unit={unit} />
            </section>
          </>
        )}

        <footer className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          WeatherCast Weather App
        </footer>

      </div>

    </main>
  );
}

export default App;
