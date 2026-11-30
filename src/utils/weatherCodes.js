const weatherConditions = {
    0: { description:"Clear Sky", icon: "sun" },
    1: { description:"Mainly Clear", icon: "sun" },
    2: { description:"Partly Cloudy", icon: "cloud-sun" },
    3: { description:"Overcast", icon: "cloud" },

    45: { description:"Fog", icon: "fog" },    
    48: { description:"Depositing Rime Fog", icon: "fog" },

    51: { description:"Light Drizzle", icon: "cloud-drizzle" },    
    53: { description:"Moderate Drizzle", icon: "cloud-drizzle" },    
    55: { description:"Dense Drizzle", icon: "cloud-drizzle" },

    56: { description:"Freezing Drizzle", icon: "cloud-drizzle" },    
    57: { description:"Heavy Freezing Drizzle", icon: "cloud-drizzle" },

    61: { description:"Slight Rain", icon: "cloud-rain" },    
    63: { description:"Moderate Rain", icon: "cloud-rain" },    
    65: { description:"Heavy Rain", icon: "cloud-rain" },

    66: { description:"Freezing Rain", icon: "cloud-rain" },    
    67: { description:"Heavy Freezing Rain", icon: "cloud-rain" },

    71: { description:"Slight snow", icon: "snow" },    
    73: { description:"Moderate Snow", icon: "snow" },    
    75: { description:"Heavy Snow", icon: "snow" },    
    77: { description:"Snow Grains", icon: "snow" },

    80: { description:"Slight Rain Showers", icon: "cloud-rain" },    
    81: { description:"Moderate Rain Showers", icon: "cloud-rain" },    
    82: { description:"Violent Rain Showers", icon: "cloud-rain" },

    85: { description:"Slight Snow Showers", icon: "snow" },    
    86: { description:"Heavy Snow Showers", icon: "snow" },

    95: { description:"Thunderstorm", icon: "storm" },    
    96: { description:"Thunderstorm with Hail", icon: "storm" },    
    99: { description:"Thunderstorm with Heavy Hail", icon: "storm" },    
};

export function getWeatherInfo(code, isDay = 1) {
    const condition = weatherConditions[code] || {
        description: "Unknown Conditions",
        icon: "cloud",
    };

    let icon = condition.icon;

    if (isDay === 0) {
        if (code === 0 || code === 1) {
            icon = "moon";
        } else if (code === 2) {
            icon = "cloud-moon";
        }
    }

    return {
        ...condition,
        icon,
    };
}
