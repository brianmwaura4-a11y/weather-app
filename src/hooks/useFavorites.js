import { useState } from "react";

function useFavorites() {
    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem("weathercast-favorites");

        return savedFavorites ? JSON.parse(savedFavorites) : [];
    });

    function toggleFavorite(city) {
        const exists = favorites.some((favorite) => favorite.toLowerCase() === city.toLowerCase());

        const updatedFavorites = exists ? favorites.filter((favorite) => favorite.toLowerCase() !== city.toLowerCase()) : [...favorites, city];
        setFavorites(updatedFavorites);

        localStorage.setItem(
            "weathercast-favorites",
            JSON.stringify(updatedFavorites)
        );
    }

    return {
        favorites,
        toggleFavorite,
    };
}

export default useFavorites;
