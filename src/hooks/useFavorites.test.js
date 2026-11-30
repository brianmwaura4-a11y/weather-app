import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useFavorites from "./useFavorites";

beforeEach(() => {
    localStorage.clear();
});

describe("useFavorites", () => {
    it("starts with an empty favorites list", () => {
        const { result } = renderHook(() => useFavorites());

        expect(result.current.favorites).toEqual([]);
    });

    it("loads saved favorites from localStorage", () => {
        localStorage.setItem(
            "weathercast-favorites",
            JSON.stringify(["Nairobi", "Mombasa"])
        );

        const { result } = renderHook(() => useFavorites());

        expect(result.current.favorites).toEqual(["Nairobi", "Mombasa"]);
    });

    it("adds a city to favorites", () => {
        const { result } = renderHook(() => useFavorites());

        act(() => {
            result.current.toggleFavorite("Nairobi");
        });

        expect(result.current.favorites).toEqual(["Nairobi"]);
        expect(
            JSON.parse(localStorage.getItem("weathercast-favorites"))
        ).toEqual(["Nairobi"]);
    });

    it("removes a city from favorites", () => {
        localStorage.setItem(
            "weathercast-favorites",
            JSON.stringify(["Nairobi", "Mombasa"])
        );

        const { result } = renderHook(() => useFavorites());

        act(() => {
            result.current.toggleFavorite("Nairobi");
        });

        expect(result.current.favorites).toEqual(["Mombasa"]);
        expect(
            JSON.parse(localStorage.getItem("weathercast-favorites"))
        ).toEqual(["Mombasa"]);
    });

    it("removes a favorite regardless of letter case", () => {
        localStorage.setItem(
            "weathercast-favorites",
            JSON.stringify(["Nairobi"])
        );

        const { result } = renderHook(() => useFavorites());

        act(() => {
            result.current.toggleFavorite("NAIROBI");
        });

        expect(result.current.favorites).toEqual([]);
    });
});
