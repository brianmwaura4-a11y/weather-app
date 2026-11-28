import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";

import {
  currentWeather,
  hourlyForecast,
  weeklyForecast,
} from "./data/weatherData";

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-200 via-sky-100 to-blu-200 px-4 py-6 sm:px-8">

      <div className="mx-auto max-w-6xl">
        <Header />

        <section className="mx-auto mt-8 max-w-2xl">
          <SearchBar />
        </section>

        <section className="mt-8">
          <CurrentWeather weather={currentWeather} />
        </section>

        <section className="mt-6">
          <WeatherDetails weather={currentWeather} />
        </section>

        <section className="mt-6">
          <HourlyForecast forecasts={hourlyForecast} />
        </section>

        <section className="mt-6">
          <WeeklyForecast forecasts={weeklyForecast} />
        </section>

        <footer className="py-8 text-center text-sm text-slate-500">
          WeatherCast Weather App
        </footer>

      </div>

    </main>
  );
}

export default App;
