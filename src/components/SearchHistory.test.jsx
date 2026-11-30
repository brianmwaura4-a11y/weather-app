import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchHistory from "./SearchHistory";

describe("SearchHistory", () => {
    const mockHistory = ["Nairobi", "Mombasa", "Kisumu"];

    it("displays the recent searches heading and cities", () => {
        render(
            <SearchHistory
                history={mockHistory}
                onSelect={vi.fn()}
                onClear={vi.fn()}
            />
        );

        expect(screen.getByText("Recent Searches")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Nairobi" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Mombasa" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Kisumu" })).toBeInTheDocument();
    });

    it("calls onSelect when a previous search is clicked", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        render(
            <SearchHistory
                history={mockHistory}
                onSelect={onSelect}
                onClear={vi.fn()}
            />
        );

        await user.click(screen.getByRole("button", { name: "Nairobi" }));

        expect(onSelect).toHaveBeenCalledWith("Nairobi");
        expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it("calls onClear when the Clear button is clicked", async () => {
        const user = userEvent.setup();
        const onClear = vi.fn();

        render(
            <SearchHistory
                history={mockHistory}
                onSelect={vi.fn()}
                onClear={onClear}
            />
        );

        await user.click(screen.getByRole("button", { name: /clear/i }));

        expect(onClear).toHaveBeenCalledTimes(1);
    });

    it("renders nothing when search history is empty", () => {
        const { container } = render(
            <SearchHistory
                history={[]}
                onSelect={vi.fn()}
                onClear={vi.fn()}
            />
        );

        expect(container.firstChild).toBeNull();
    });
});
