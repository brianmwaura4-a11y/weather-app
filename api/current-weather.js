export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({
            error: "Method not allowed.",
        });
    }

    const { q } = req.query;

    if (
        typeof q !== "string" ||
        !q.trim() ||
        q.length > 120
    ) {
        return res.status(400).json({
            error: "A valid location is required.",
        });
    }

    const apiKey = process.env.WEATHERAPI_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "Weather service is not configured.",
        });
    }

    try {
        const url = new URL(
            "https://api.weatherapi.com/v1/current.json"
        );

        url.searchParams.set("key", apiKey);
        url.searchParams.set("q", q.trim());

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            return res.status(502).json({
                error:
                    data.error?.message ||
                    "Unable to retrieve current weather.",
            });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error("WeatherAPI request failed:", error);
        
        return res.status(502).json({
            error: "Weather service is temporarily unavailable.",
        });
    }
}
