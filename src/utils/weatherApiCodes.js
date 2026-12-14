const weatherApiConditions = {
    1000: { description: "Clear Sky", dayIcon: "sun", nightIcon: "moon" },
    1003: { description: "Partly Cloudy", dayIcon: "cloud-sun", nightIcon: "cloud-moon" },
    1006: { description: "Cloudy", dayIcon: "cloud" },
    1009: { description: "Overcast", dayIcon: "cloud" },
    1030: { description: "Mist", dayIcon: "fog", nightIcon: "fog" },
    1063: { description: "Patchy Rain", dayIcon: "cloud-rain" },
    1066: { description: "Patchy Snow", dayIcon: "snow" },
    1069: { description: "Patchy Sleet", dayIcon: "snow" },
    1072: { description: "Freezing Drizzle", dayIcon: "cloud-drizzle" },
    1087: { description: "Thunderstorm", dayIcon: "storm" },
    1114: { description: "Blowing Snow", dayIcon: "snow" },
    1117: { description: "Blizzard", dayIcon: "snow" },
    1135: { description: "Fog", dayIcon: "fog" },
    1147: { description: "Freezing Fog", dayIcon: "fog" },
    1150: { description: "Light Drizzle", dayIcon: "cloud-drizzle" },
    1153: { description: "Light Drizzle", dayIcon: "cloud-drizzle" },
    1168: { description: "Freezing Drizzle", dayIcon: "cloud-drizzle" },
    1171: { description: "Heavy Freezing Drizzle", dayIcon: "cloud-drizzle" },
    1180: { description: "Patchy Light Rain", dayIcon: "cloud-rain" },
    1183: { description: "Light Rain", dayIcon: "cloud-rain" },
    1186: { description: "Moderate Rain", dayIcon: "cloud-rain" },
    1189: { description: "Moderate Rain", dayIcon: "cloud-rain" },
    1192: { description: "Heavy Rain", dayIcon: "cloud-rain" },
    1195: { description: "Heavy Rain", dayIcon: "cloud-rain" },
    1198: { description: "Freezing Rain", dayIcon: "cloud-rain" },
    1201: { description: "Heavy Freezing Rain", dayIcon: "cloud-rain" },
    1204: { description: "Light Sleet", dayIcon: "snow" },
    1207: { description: "Heavy Sleet", dayIcon: "snow" },
    1210: { description: "Light Snow", dayIcon: "snow" },
    1213: { description: "Light Snow", dayIcon: "snow" },
    1216: { description: "Moderate Snow", dayIcon: "snow" }, 
    1219: { description: "Moderate Snow", dayIcon: "snow" },
    1222: { description: "Heavy Snow", dayIcon: "snow" },
    1225: { description: "Heavy Snow", dayIcon: "snow" },
    1237: { description: "Ice Pellets", dayIcon: "snow" },
    1240: { description: "Light Rain Shower", dayIcon: "cloud-rain" },
    1243: { description: "Moderate Rain Shower", dayIcon: "cloud-rain" },
    1246: { description: "Heavy Rain Shower", dayIcon: "cloud-rain" },
    1249: { description: "Light Sleet Shower", dayIcon: "snow" },
    1252: { description: "Heavy Sleet Shower", dayIcon: "snow" },
    1255: { description: "Light Snow Shower", dayIcon: "snow" },
    1258: { description: "Heavy Snow Shower", dayIcon: "snow" },
    1261: { description: "Light Ice Pellets", dayIcon: "snow" },
    1264: { description: "Heavy Ice Pellets", dayIcon: "snow" },
    1273: { description: "Patchy Light Rain with Thunder", dayIcon: "storm" },
    1276: { description: "Heavy Rain with Thunder", dayIcon: "storm" },
    1279: { description: "Patchy Snow with Thunder", dayIcon: "storm" },
    1282: { description: "Heavy Snow with Thunder", dayIcon: "storm" },
};

export function getWeatherApiInfo(code, isDay = 1) {
    const condition = weatherApiConditions[code];

    if (!condition) {
        return {
            description: "Unknown Conditions",
            icon: "cloud",
        };
    }

    return {
        description: condition.description,
        icon: isDay === 0
            ? condition.nightIcon || condition.dayIcon
            : condition.dayIcon,
    };
}
