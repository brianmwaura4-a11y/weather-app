import {
    Sun,
    Moon,
    Cloud,
    CloudSun,
    CloudMoon,
    CloudRain,
    CloudDrizzle,
    CloudFog,
    Snowflake,
    CloudLightning,
} from "lucide-react";

const weatherIcons = {
    sun: Sun,
    moon: Moon,
    cloud: Cloud,
    "cloud-sun": CloudSun,
    "cloud-moon": CloudMoon,
    "cloud-rain": CloudRain,
    "cloud-drizzle": CloudDrizzle,
    fog: CloudFog,
    snow: Snowflake,
    storm: CloudLightning,
};

function WeatherIcon({ condition, size = 32, className = "" }) {
    const Icon = weatherIcons[condition] || Cloud;

    return (
        <Icon
            size={size}
            className={className}
            strokeWidth={1.7}
        />
    );
}

export default WeatherIcon;