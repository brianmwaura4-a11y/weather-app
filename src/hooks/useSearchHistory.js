import { useState } from "react";

function useSearchHistory() {
    const [history, setHistory] = useState(() => {
        const savedHistory = localStorage.getItem("weathercast-history");

        return savedHistory ? JSON.parse(savedHistory) : [];
    });

    function addToHistory(city) {
        const updatedHistory = [
            city, ...history.filter(
                (item) => item.toLowerCase() !== city.toLowerCase()
            ),
        ].slice(0, 5);

        setHistory(updatedHistory);

        localStorage.setItem(
            "weathercast-history", JSON.stringify(updatedHistory)
        );
    }

    function clearHistory() {
        setHistory([]);
        localStorage.removeItem("weathercast-history");
    }

    return {
        history,
        addToHistory,
        clearHistory,
    };
}

export default useSearchHistory;
