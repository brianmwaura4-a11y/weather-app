import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FavoriteCities from "./FavoriteCities";

describe("FavoriteCities", () => {
    const mockFavorites = ["Nairobi", "Mombasa", "Kisumu"];

    it("displays the favorite cities heading and cities", () => {
        render(
            <FavoriteCities
                favorites={mockFavorites}
                onSelect={vi.fn()}
                onRemove={vi.fn()}
            />
        );

        expect(screen.getByText("Favorite Cities")).toBeInTheDocument();
        expect(screen.getByText("Nairobi")).toBeInTheDocument();
        expect(screen.getByText("Mombasa")).toBeInTheDocument();
        expect(screen.getByText("Kisumu")).toBeInTheDocument();
    });

    it("calls onSelect when a city is clicked", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        render(
            <FavoriteCities
                favorites={mockFavorites}
                onSelect={onSelect}
                onRemove={vi.fn()}
            />
        );

        await user.click(screen.getByRole("button", { name: "Nairobi" }));

        expect(onSelect).toHaveBeenCalledWith("Nairobi");
        expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it("calls onRemove when the remove button is clicked", async () => {
        const user = userEvent.setup();
        const onRemove = vi.fn();

        render(
            <FavoriteCities
                favorites={mockFavorites}
                onSelect={vi.fn()}
                onRemove={onRemove}
            />
        );

        await user.click(
            screen.getByRole("button", {
                name: "Remove Nairobi from favorites",
            })
        );

        expect(onRemove).toHaveBeenCalledWith("Nairobi");
        expect(onRemove).toHaveBeenCalledTimes(1);
    });

    it("renders nothing when there are no favorite cities", () => {
        const { container } = render(
            <FavoriteCities
                favorites={[]}
                onSelect={vi.fn()}
                onRemove={vi.fn()}
            />
        );

        expect(container.firstChild).toBeNull();
    });
});
