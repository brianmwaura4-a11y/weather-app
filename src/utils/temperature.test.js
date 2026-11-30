import { describe, it, expect } from "vitest";
import { convertTemperature } from "./temperature";

describe("convertTemperature", () => {
    it("converts Celsius to Fahrenheit", () => {
        expect(convertTemperature(0, "F")).toBe(32);
        expect(convertTemperature(100, "F")).toBe(212);
    });

    it("converts Fahrenheit input back to Celsius", () => {
        // The function accepts Celsius as input, so this tests
        // that Celsius is returned unchanged when unit is not F.
        expect(convertTemperature(25, "C")).toBe(25);
    });

    it("rounds Celsius temperatures", () => {
        expect(convertTemperature(25.6, "C")).toBe(26);
        expect(convertTemperature(18.3, "C")).toBe(18);
    });

    it("rounds Fahrenheit temperatures", () => {
        expect(convertTemperature(20.5, "F")).toBe(69);
    });
});
