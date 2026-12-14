import { describe, it, expect } from "vitest";
import { getWeatherApiInfo } from "./weatherApiCodes";

describe("getWeatherApiInfo", () => {
    it("returns clear sky during the day", () => {
        expect(getWeatherApiInfo(1000, 1)).toEqual({
            description: "Clear Sky",
            icon: "sun",
        });
    });

    it("returns moon at night for clear sky", () => {
        expect(getWeatherApiInfo(1000, 0)).toEqual({
            description: "Clear Sky",
            icon: "moon",
        });
    });

    it("returns partly cloudy during the day", () => {
        expect(getWeatherApiInfo(1003, 1).icon).toBe("cloud-sun");
    });

    it("returns partly cloudy at night", () => {
        expect(getWeatherApiInfo(1003, 0).icon).toBe("cloud-moon");
    });

    it("recognises overcast conditions", () => {
        expect(getWeatherApiInfo(1009)).toEqual({
            description: "Overcast",
            icon: "cloud",
        });
    });

    it("recognises rain", () => {
        expect(getWeatherApiInfo(1183).description).toBe("Light Rain");
    });

    it("recognises thunderstorms", () => {
        expect(getWeatherApiInfo(1087).icon).toBe("storm");
    });

    it("handles unknown weather codes", () => {
        expect(getWeatherApiInfo(9999)).toEqual({
            description: "Unknown Conditions",
            icon: "cloud",
        });
    });
});
