export const currentWeather = {
    city: "Nairobi",
    country: "Kenya",
    temperature: 24,
    feelslike: 26,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    visibility: 10,
    high: 27,
    low: 18,
    icon: "cloud-sun",
};

export const hourlyForecast = [
    { time: "Now", temperature: 24, icon: "sun" },
    { time: "12 PM", temperature: 26, icon: "cloud-sun" },
    { time: "1 PM", temperature: 25, icon: "cloud" },
    { time: "2 PM", temperature: 22, icon: "cloud-rain" },
    { time: "3 PM", temperature: 21, icon: "cloud-rain" },
    { time: "4 PM", temperature: 23, icon: "cloud-sun" },
];

export const weeklyForecast = [
    { day: "Monday", high:27, low: 18, icon: "sun"},
    { day: "Tuesday", high:25, low: 17, icon: "cloud-sun"},
    { day: "Wednesday", high:22, low: 16, icon: "cloud-rain"},
    { day: "Thursday", high:24, low: 17, icon: "cloud"},
    { day: "Friday", high:25, low: 18, icon: "sun"},
    { day: "Saturday", high:25, low: 17, icon: "cloud-sun"},
    { day: "Sunday", high:23, low: 16, icon: "cloud-rain"},
];
