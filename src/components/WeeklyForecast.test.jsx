import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WeeklyForecast from "./WeeklyForecast";

describe("WeeklyForecast", () => {
    const mockForecasts = [
        {
            day: "Monday",
            high: 28,
            low: 18,
            icon: "sun",
        },
        {
            day: "Tuesday",
            high: 25,
            low: 16,
            icon: "cloud",
        },
        {
            day: "Wednesday",
            high: 23,
            low: 17,
            icon: "rain",
        },
    ];

    it("displays the weekly forecast heading", () => {
        render(<WeeklyForecast forecasts={mockForecasts} unit="C" />);

        expect(screen.getByText("7-Day Forecast")).toBeInTheDocument();
    });

    it("displays all forecast days", () => {
        render(<WeeklyForecast forecasts={mockForecasts} unit="C" />);

        expect(screen.getByText("Monday")).toBeInTheDocument();
        expect(screen.getByText("Tuesday")).toBeInTheDocument();
        expect(screen.getByText("Wednesday")).toBeInTheDocument();
    });

    it("displays daily high and low temperatures in Celsius", () => {
        render(<WeeklyForecast forecasts={mockForecasts} unit="C" />);

        expect(screen.getByText("28°")).toBeInTheDocument();
        expect(screen.getByText("18°")).toBeInTheDocument();
        expect(screen.getByText("25°")).toBeInTheDocument();
        expect(screen.getByText("16°")).toBeInTheDocument();
    });

    it("converts daily temperatures to Fahrenheit", () => {
        render(<WeeklyForecast forecasts={mockForecasts} unit="F" />);

        expect(screen.getByText("82°")).toBeInTheDocument();
        expect(screen.getByText("64°")).toBeInTheDocument();
        expect(screen.getByText("77°")).toBeInTheDocument();
        expect(screen.getByText("61°")).toBeInTheDocument();
    });

    it("renders without errors when there are no forecasts", () => {
        render(<WeeklyForecast forecasts={[]} unit="C" />);

        expect(screen.getByText("7-Day Forecast")).toBeInTheDocument();
    });
});
