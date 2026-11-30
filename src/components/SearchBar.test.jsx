import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "./SearchBar";

describe("SearchBar", () => {
    it("renders the search input and buttons", () => {
        render(<SearchBar onSearch={vi.fn()} onLocation={vi.fn()} />);

        expect(
            screen.getByPlaceholderText("Search for a city...")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Search" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Use current location" })
        ).toBeInTheDocument();
    });

    it("allows the user to type a city", async () => {
        const user = userEvent.setup();

        render(<SearchBar onSearch={vi.fn()} onLocation={vi.fn()} />);

        const input = screen.getByPlaceholderText("Search for a city...");

        await user.type(input, "Nairobi");

        expect(input).toHaveValue("Nairobi");
    });

    it("calls onSearch with the entered city", async () => {
        const user = userEvent.setup();
        const onSearch = vi.fn();

        render(<SearchBar onSearch={onSearch} onLocation={vi.fn()} />);

        await user.type(
            screen.getByPlaceholderText("Search for a city..."),
            "Nairobi"
        );

        await user.click(screen.getByRole("button", { name: "Search" }));

        expect(onSearch).toHaveBeenCalledWith("Nairobi");
    });

    it("trims spaces before submitting a city", async () => {
        const user = userEvent.setup();
        const onSearch = vi.fn();

        render(<SearchBar onSearch={onSearch} onLocation={vi.fn()} />);

        await user.type(
            screen.getByPlaceholderText("Search for a city..."),
            "  Nairobi  "
        );

        await user.click(screen.getByRole("button", { name: "Search" }));

        expect(onSearch).toHaveBeenCalledWith("Nairobi");
    });

    it("does not search when the input is empty", async () => {
        const user = userEvent.setup();
        const onSearch = vi.fn();

        render(<SearchBar onSearch={onSearch} onLocation={vi.fn()} />);

        await user.click(screen.getByRole("button", { name: "Search" }));

        expect(onSearch).not.toHaveBeenCalled();
    });

    it("calls onLocation when the location button is clicked", async () => {
        const user = userEvent.setup();
        const onLocation = vi.fn();

        render(<SearchBar onSearch={vi.fn()} onLocation={onLocation} />);

        await user.click(
            screen.getByRole("button", { name: "Use current location" })
        );

        expect(onLocation).toHaveBeenCalledTimes(1);
    });
});
