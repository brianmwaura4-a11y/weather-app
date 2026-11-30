import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import useWeather from "./hooks/useWeather";

vi.mock("./hooks/useWeather", () => ({
    default: vi.fn(),
}));

vi.mock("./components/Header", () => ({
    default: () => <header>WeatherCast</header>,
}));

const mockWeather = {
    city: "Nairobi",
    country: "Kenya",
    temperature: 25,
    feelsLike: 27,
    condition: "Mainly clear",
    icon: "sun",
    high: 28,
    low: 18,
    humidity: 65,
    windSpeed: 12,
    visibility: 10,
};

describe("App", () => {
    let fetchWeather;
    let fetchWeatherByLocation;

    beforeEach(() => {
        localStorage.clear();
        document.documentElement.classList.remove("dark");

        fetchWeather = vi.fn().mockResolvedValue(true);
        fetchWeatherByLocation = vi.fn();

        useWeather.mockReturnValue({
            weather: null,
            hourlyForecast: [],
            weeklyForecast: [],
            loading: false,
            error: null,
            fetchWeather,
            fetchWeatherByLocation,
        });
    });

    it("renders the application and loads Nairobi weather on startup", () => {
        render(<App />);

        expect(screen.getByText("WeatherCast")).toBeInTheDocument();
        expect(screen.getByText("WeatherCast Weather App")).toBeInTheDocument();

        expect(fetchWeather).toHaveBeenCalledWith("Nairobi");
    });

    it("displays weather information when weather data is available", () => {
        useWeather.mockReturnValue({
            weather: mockWeather,
            hourlyForecast: [],
            weeklyForecast: [],
            loading: false,
            error: null,
            fetchWeather,
            fetchWeatherByLocation,
        });

        render(<App />);

        expect(screen.getByText("Nairobi, Kenya")).toBeInTheDocument();
        expect(screen.getByText("Mainly clear")).toBeInTheDocument();
        expect(screen.getByText("65%")).toBeInTheDocument();
    });

    it("displays the loading message when weather is loading", () => {
        useWeather.mockReturnValue({
            weather: null,
            hourlyForecast: [],
            weeklyForecast: [],
            loading: true,
            error: null,
            fetchWeather,
            fetchWeatherByLocation,
        });

        render(<App />);

        expect(
            screen.getByText("Loading weather information...")
        ).toBeInTheDocument();
    });

    it("displays an error message when weather retrieval fails", () => {
        useWeather.mockReturnValue({
            weather: null,
            hourlyForecast: [],
            weeklyForecast: [],
            loading: false,
            error: "City not found.",
            fetchWeather,
            fetchWeatherByLocation,
        });

        render(<App />);

        expect(screen.getByText("City not found.")).toBeInTheDocument();
    });

    it("adds a city to search history after a successful search", async () => {
        const user = userEvent.setup();

        render(<App />);

        const searchInput = screen.getByPlaceholderText(
            "Search for a city..."
        );

        await user.type(searchInput, "Mombasa");
        await user.click(screen.getByRole("button", { name: "Search" }));

        await waitFor(() => {
            expect(screen.getByText("Recent Searches")).toBeInTheDocument();
            expect(screen.getByRole("button", { name: "Mombasa" }))
                .toBeInTheDocument();
        });

        expect(fetchWeather).toHaveBeenCalledWith("Mombasa");
    });

    it("does not add a city to history after an unsuccessful search", async () => {
        const user = userEvent.setup();

        fetchWeather.mockResolvedValue(false);

        render(<App />);

        const searchInput = screen.getByPlaceholderText(
            "Search for a city..."
        );

        await user.type(searchInput, "UnknownCity");
        await user.click(screen.getByRole("button", { name: "Search" }));

        await waitFor(() => {
            expect(fetchWeather).toHaveBeenCalledWith("UnknownCity");
        });

        expect(screen.queryByText("Recent Searches")).not.toBeInTheDocument();
    });

    it("allows the user to add the displayed city to favorites", async () => {
        const user = userEvent.setup();

        useWeather.mockReturnValue({
            weather: mockWeather,
            hourlyForecast: [],
            weeklyForecast: [],
            loading: false,
            error: null,
            fetchWeather,
            fetchWeatherByLocation,
        });

        render(<App />);

        await user.click(
            screen.getByRole("button", { name: "Add to favorites" })
        );

        expect(screen.getByText("Favorite Cities")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Nairobi" }))
            .toBeInTheDocument();
    });
});
