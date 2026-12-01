
import { useState, useEffect } from "react";

import type {
  LocationData,
  WeatherData,
  AirQualityData,
} from "../types/weather";

type WeatherCacheEntry = {
  weather: WeatherData;
  airQuality: AirQualityData | null;
};

const weatherCache = new Map<string, WeatherCacheEntry>();

export function useWeatherData(location: LocationData) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const cacheKey = `${location.latitude.toFixed(3)},${location.longitude.toFixed(3)}`;

    if (weatherCache.has(cacheKey)) {
      const cached = weatherCache.get(cacheKey);

      if (cached) {
        setWeather(cached.weather);
        setAirQuality(cached.airQuality);
        setLoading(false);
        setErrorMsg("");
      }

      return;
    }

    const controller = new AbortController();
    let isMounted = true;

    async function loadWeatherBundle() {
      setLoading(true);
      setErrorMsg("");

      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
        location.latitude
      )}&longitude=${encodeURIComponent(
        location.longitude
      )}&hourly=temperature_2m,relative_humidity_2m,precipitation,weather_code&current=temperature_2m,is_day,relative_humidity_2m,surface_pressure,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,sunrise,sunset,precipitation_sum&timezone=${encodeURIComponent(
        location.timezone || "auto"
      )}`;

      const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${encodeURIComponent(
        location.latitude
      )}&longitude=${encodeURIComponent(
        location.longitude
      )}&hourly=us_aqi,european_aqi&current=european_aqi&timezone=${encodeURIComponent(
        location.timezone || "auto"
      )}`;

      try {
        const [forecastRes, aqiRes] = await Promise.all([
          fetch(forecastUrl, { signal: controller.signal }),
          fetch(aqiUrl, { signal: controller.signal }).catch(() => null),
        ]);

        if (!forecastRes.ok) {
          throw new Error(`Weather API error (${forecastRes.status})`);
        }

        const forecastJson: WeatherData = await forecastRes.json();

        const aqiJson: AirQualityData | null =
          aqiRes && aqiRes.ok ? await aqiRes.json() : null;

        if (!isMounted) return;

        weatherCache.set(cacheKey, {
          weather: forecastJson,
          airQuality: aqiJson,
        });

        setWeather(forecastJson);
        setAirQuality(aqiJson);
      } catch (err: unknown) {
        if (
          (err instanceof Error && err.name === "AbortError") ||
          !isMounted
        ) {
          return;
        }

        setErrorMsg(
          "Could not refresh live weather. Displaying last known values."
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadWeatherBundle();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [location.latitude, location.longitude, location.timezone]);

  return {
    weather,
    airQuality,
    loading,
    errorMsg,
    setErrorMsg,
  };
}
