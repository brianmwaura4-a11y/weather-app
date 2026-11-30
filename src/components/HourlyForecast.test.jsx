import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HourlyForecast from "./HourlyForecast";

describe("HourlyForecast", () => {
    const mockForecasts = [
        {
            time: "15:00",
            temperature: 25,
            icon: "sun",
        },
        {
            time: "16:00",
            temperature: 23,
            icon: "cloud",
        },
        {
            time: "17:00",
            temperature: 21,
            icon: "rain",
        },
    ];

    it("displays the hourly forecast heading", () => {
        render(<HourlyForecast forecasts={mockForecasts} unit="C" />);

        expect(screen.getByText("Hourly Forecast")).toBeInTheDocument();
    });

    it("displays all forecast times", () => {
        render(<HourlyForecast forecasts={mockForecasts} unit="C" />);

        expect(screen.getByText("15:00")).toBeInTheDocument();
        expect(screen.getByText("16:00")).toBeInTheDocument();
        expect(screen.getByText("17:00")).toBeInTheDocument();
    });

    it("displays all forecast temperatures in Celsius", () => {
        render(<HourlyForecast forecasts={mockForecasts} unit="C" />);

        expect(screen.getByText("25°")).toBeInTheDocument();
        expect(screen.getByText("23°")).toBeInTheDocument();
        expect(screen.getByText("21°")).toBeInTheDocument();
    });

    it("converts forecast temperatures to Fahrenheit", () => {
        render(<HourlyForecast forecasts={mockForecasts} unit="F" />);

        expect(screen.getByText("77°")).toBeInTheDocument();
        expect(screen.getByText("73°")).toBeInTheDocument();
        expect(screen.getByText("70°")).toBeInTheDocument();
    });

    it("renders without errors when there are no forecasts", () => {
        render(<HourlyForecast forecasts={[]} unit="C" />);

        expect(screen.getByText("Hourly Forecast")).toBeInTheDocument();
    });
});
