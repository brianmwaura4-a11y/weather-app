import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WeatherDetails from "./WeatherDetails";

describe("WeatherDetails", () => {
    const mockWeather = {
        humidity: 65,
        windSpeed: 12,
        visibility: 10,
    };

    it("displays humidity", () => {
        render(<WeatherDetails weather={mockWeather} />);

        expect(screen.getByText("Humidity")).toBeInTheDocument();
        expect(screen.getByText("65%")).toBeInTheDocument();
    });

    it("displays wind speed", () => {
        render(<WeatherDetails weather={mockWeather} />);

        expect(screen.getByText("Wind Speed")).toBeInTheDocument();
        expect(screen.getByText("12 km/h")).toBeInTheDocument();
    });

    it("displays visibility", () => {
        render(<WeatherDetails weather={mockWeather} />);

        expect(screen.getByText("Visibility")).toBeInTheDocument();
        expect(screen.getByText("10 km")).toBeInTheDocument();
    });

    it("displays all three weather measurements", () => {
        render(<WeatherDetails weather={mockWeather} />);

        expect(screen.getByText("Humidity")).toBeInTheDocument();
        expect(screen.getByText("Wind Speed")).toBeInTheDocument();
        expect(screen.getByText("Visibility")).toBeInTheDocument();
    });
});
