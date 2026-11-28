import Header from "./components/Header";
import Hearder from "./components/Header";
import SearchBar from "./components/SearchBar";

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-200 via-sky-100 to-blu-200 px-4 py-6 sm:px-8">

      <div className="mx-auto max-w-6xl">
        <Header />

        <section className="mx-auto mt-8 max-w-2xl">
          <SearchBar />
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-3xl font-bold text-slate-800">
            Welcome to WeatherCast
          </h2>

          <p className="mt-3 text-slate-600">
            Discover the weather wherever you are.
          </p>

        </section>

      </div>

    </main>
  );
}

export default App;
