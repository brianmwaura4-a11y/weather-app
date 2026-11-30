import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CurrentWeather from "./CurrentWeather";

const mockWeather = {
    city: "Nairobi",
    country: "Kenya",
    temperature: 25,
    feelsLike: 27,
    condition: "Mainly clear",
    icon: "sun",
    high: 28,
    low: 18,
};

describe("CurrentWeather", () => {
    it("displays the city and country", () => {
        render(
            <CurrentWeather
                weather={mockWeather}
                unit="C"
                isFavorite={false}
                onToggleFavorite={vi.fn()}
            />
        );

        expect(screen.getByText("Nairobi, Kenya")).toBeInTheDocument();
    });

    it("displays the current temperature", () => {
        render(
            <CurrentWeather
                weather={mockWeather}
                unit="C"
                isFavorite={false}
                onToggleFavorite={vi.fn()}
            />
        );

        expect(screen.getByText("25°")).toBeInTheDocument();
    });

    it("displays the weather condition", () => {
        render(
            <CurrentWeather
                weather={mockWeather}
                unit="C"
                isFavorite={false}
                onToggleFavorite={vi.fn()}
            />
        );

        expect(screen.getByText("Mainly clear")).toBeInTheDocument();
    });

    it("displays the feels-like, high and low temperatures", () => {
        render(
            <CurrentWeather
                weather={mockWeather}
                unit="C"
                isFavorite={false}
                onToggleFavorite={vi.fn()}
            />
        );

        expect(screen.getByText("Feels like 27°")).toBeInTheDocument();
        expect(screen.getByText("H: 28°")).toBeInTheDocument();
        expect(screen.getByText("L: 18°")).toBeInTheDocument();
    });

    it("converts temperatures to Fahrenheit", () => {
        render(
            <CurrentWeather
                weather={mockWeather}
                unit="F"
                isFavorite={false}
                onToggleFavorite={vi.fn()}
            />
        );

        expect(screen.getByText("77°")).toBeInTheDocument();
        expect(screen.getByText("Feels like 81°")).toBeInTheDocument();
    });

    it("calls onToggleFavorite when the favorite button is clicked", async () => {
        const user = userEvent.setup();
        const onToggleFavorite = vi.fn();

        render(
            <CurrentWeather
                weather={mockWeather}
                unit="C"
                isFavorite={false}
                onToggleFavorite={onToggleFavorite}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Add to favorites" })
        );

        expect(onToggleFavorite).toHaveBeenCalledTimes(1);
    });
});
