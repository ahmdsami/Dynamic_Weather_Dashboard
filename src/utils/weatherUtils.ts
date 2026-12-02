
type WeatherAssetKey =
  | "sun"
  | "sunnyWind"
  | "clouds"
  | "rain"
  | "sunrise"
  | "sunset"
  | "lineChart";

type WeatherGraphicVariant =
  | "sun"
  | "sunnyWind"
  | "clouds"
  | "rain"
  | "sunrise"
  | "sunset"
  | "rainy";

type WeatherCondition = {
  label: string;
  assetKey: WeatherAssetKey;
  variant: WeatherGraphicVariant;
};

export function interpretWeatherCode(code: number = 0): WeatherCondition {
  if (code === 0) {
    return { label: "Clear Sky", assetKey: "sun", variant: "sun" };
  }

  if (code === 1 || code === 2) {
    return {
      label: "Partly Cloudy",
      assetKey: "sunnyWind",
      variant: "sunnyWind",
    };
  }

  if (code === 3 || code === 45 || code === 48) {
    return {
      label: "Cloudy & Mist",
      assetKey: "clouds",
      variant: "clouds",
    };
  }

  if (code >= 51 && code <= 57) {
    return { label: "Light Drizzle", assetKey: "rain", variant: "rainy" };
  }

  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: "Rain Showers", assetKey: "rain", variant: "rain" };
  }

  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return {
      label: "Snow & Flurries",
      assetKey: "clouds",
      variant: "clouds",
    };
  }

  if (code >= 95) {
    return { label: "Thunderstorm", assetKey: "rain", variant: "rainy" };
  }

  return {
    label: "Moderate Breeze",
    assetKey: "sunnyWind",
    variant: "sunnyWind",
  };
}

export function formatTemp(
  celsius: number | null | undefined,
  unit: "C" | "F"
): string {
  if (celsius === null || celsius === undefined || Number.isNaN(Number(celsius))) {
    return "--";
  }

  const value = unit === "F" ? (Number(celsius) * 9) / 5 + 32 : Number(celsius);
  return `${Math.round(value)}`;
}

export function formatWind(
  kmh: number | null | undefined,
  unit: "C" | "F"
): string {
  if (kmh === null || kmh === undefined || Number.isNaN(Number(kmh))) {
    return "--";
  }

  if (unit === "F") {
    const mph = (Number(kmh) * 0.621371).toFixed(1);
    return `${mph}mph`;
  }

  return `${Math.round(Number(kmh))}Km/h`;
}

export function formatIsoClock(
  isoString: string | undefined,
  fallback: string
): string {
  if (!isoString || !isoString.includes("T")) return fallback;

  const rawTime = isoString.split("T")[1].slice(0, 5);
  const [hourStr, minuteStr] = rawTime.split(":");
  const hour24 = parseInt(hourStr, 10);

  if (Number.isNaN(hour24)) return fallback;

  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  return `${hour12}:${minuteStr}${period}`;
}

export function getWeekdayShort(
  dateStr: string,
  timeZone = "UTC"
): string {
  try {
    return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString("en-US", {
      weekday: "short",
      timeZone,
    });
  } catch {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short",
    });
  }
}

export function getWeekdayLong(
  isoStr: string | undefined,
  timeZone = "UTC"
): string {
  try {
    const datePart = isoStr
      ? isoStr.slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    return new Date(`${datePart}T12:00:00Z`).toLocaleDateString("en-US", {
      weekday: "long",
      timeZone,
    });
  } catch {
    return "Monday";
  }
}

export function getAqiCategory(
  aqi: number | null | undefined
) {
  if (aqi === null || aqi === undefined || Number.isNaN(Number(aqi))) {
    return { text: "Fair", colorClass: "text-[#009966]" };
  }

  const val = Number(aqi);

  if (val <= 50) return { text: "Good", colorClass: "text-[#009966]" };
  if (val <= 100) return { text: "Moderate", colorClass: "text-[#F5CD2F]" };
  if (val <= 150) return { text: "Sensitive", colorClass: "text-orange-400" };

  return { text: "Unhealthy", colorClass: "text-rose-400" };
}

export function getUvCategory(uv: number | null | undefined): string {
  if (uv === null || uv === undefined || Number.isNaN(Number(uv))) {
    return "Moderate";
  }

  const val = Number(uv);

  if (val < 3) return "Low";
  if (val < 6) return "Moderate";
  if (val < 8) return "High";
  if (val < 11) return "Very High";

  return "Extreme";
}

export function getPressureStatus(hpa: number | null | undefined): string {
  if (!hpa) return "Normal";

  const val = Number(hpa);

  if (val < 1005) return "Low";
  if (val > 1022) return "High";

  return "Normal";
}
