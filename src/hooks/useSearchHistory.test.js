import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useSearchHistory from "./useSearchHistory";

beforeEach(() => {
    localStorage.clear();
});

describe("useSearchHistory", () => {
    it("starts with an empty search history", () => {
        const { result } = renderHook(() => useSearchHistory());

        expect(result.current.history).toEqual([]);
    });

    it("loads saved history from localStorage", () => {
        localStorage.setItem(
            "weathercast-history",
            JSON.stringify(["Nairobi", "Mombasa"])
        );

        const { result } = renderHook(() => useSearchHistory());

        expect(result.current.history).toEqual(["Nairobi", "Mombasa"]);
    });

    it("adds a city to the beginning of history", () => {
        const { result } = renderHook(() => useSearchHistory());

        act(() => {
            result.current.addToHistory("Nairobi");
        });

        expect(result.current.history).toEqual(["Nairobi"]);
    });

    it("moves an existing city to the beginning without duplicates", () => {
        localStorage.setItem(
            "weathercast-history",
            JSON.stringify(["Nairobi", "Mombasa"])
        );

        const { result } = renderHook(() => useSearchHistory());

        act(() => {
            result.current.addToHistory("Nairobi");
        });

        expect(result.current.history).toEqual(["Nairobi", "Mombasa"]);
    });

    it("keeps only the five most recent searches", () => {
        const { result } = renderHook(() => useSearchHistory());

        act(() => {
            result.current.addToHistory("Nairobi");
        });

        act(() => {
            result.current.addToHistory("Mombasa");
        });

        act(() => {
            result.current.addToHistory("Kisumu");
        });

        act(() => {
            result.current.addToHistory("Nakuru");
        });

        act(() => {
            result.current.addToHistory("Eldoret");
        });

        act(() => {
            result.current.addToHistory("Thika");
        });

        expect(result.current.history).toEqual([
            "Thika",
            "Eldoret",
            "Nakuru",
            "Kisumu",
            "Mombasa",
        ]);
    });

    it("clears history from state and localStorage", () => {
        localStorage.setItem(
            "weathercast-history",
            JSON.stringify(["Nairobi", "Mombasa"])
        );

        const { result } = renderHook(() => useSearchHistory());

        act(() => {
            result.current.clearHistory();
        });

        expect(result.current.history).toEqual([]);
        expect(localStorage.getItem("weathercast-history")).toBeNull();
    });
});
