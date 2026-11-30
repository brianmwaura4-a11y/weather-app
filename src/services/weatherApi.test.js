import { describe, it, expect, vi, afterEach } from "vitest";
import { searchCity, getWeather } from "./weatherApi";

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("searchCity", () => {
    it("returns matching cities when the request succeeds", async () => {
        const mockCities = [
            {
                name: "Nairobi",
                country: "Kenya",
                latitude: -1.2864,
                longitude: 36.8172,
            },
        ];

        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => ({ results: mockCities }),
            })
        );

        const result = await searchCity("Nairobi");

        expect(result).toEqual(mockCities);
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch.mock.calls[0][0]).toContain("name=Nairobi");
    });

    it("throws an error when the city is not found", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => ({ results: [] }),
            })
        );

        await expect(searchCity("UnknownCity")).rejects.toThrow(
            "City not found. Try another city."
        );
    });

    it("throws an error when the search request fails", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: false,
            })
        );

        await expect(searchCity("Nairobi")).rejects.toThrow(
            "Unable to search for this city."
        );
    });
});

describe("getWeather", () => {
    it("returns weather data when the request succeeds", async () => {
        const mockWeather = {
            current: {
                temperature_2m: 25,
                relative_humidity_2m: 60,
                apparent_temperature: 27,
                weather_code: 1,
                wind_speed_10m: 12,
            },
        };

        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => mockWeather,
            })
        );

        const result = await getWeather(-1.2864, 36.8172);

        expect(result).toEqual(mockWeather);
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch.mock.calls[0][0]).toContain("latitude=-1.2864");
        expect(fetch.mock.calls[0][0]).toContain("longitude=36.8172");
    });

    it("throws an error when the weather request fails", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: false,
            })
        );

        await expect(getWeather(-1.2864, 36.8172)).rejects.toThrow(
            "Unable to retrieve weather information."
        );
    });
});
