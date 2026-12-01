import { memo, useMemo } from "react";
import {
  interpretWeatherCode,
  getWeekdayLong,
  formatTemp,
  formatWind,
} from "../../utils/weatherUtils";

import { WeatherSearchBar } from "./WeatherSearchBar";
import { AssetWeatherIcon } from "../weather/AssetWeatherIcon";
import type { LocationData, WeatherData } from "../../types/weather";

type SidebarProps = {
  location: LocationData;
  weather: WeatherData | null;
  unit: "C" | "F";
  onToggleUnit: () => void;
  onSelectLocation: (location: LocationData) => void;
  onUseMyLocation: () => void;
  isLocating: boolean;
  loading: boolean;
};

export const Sidebar = memo(function Sidebar({
  location,
  weather,
  unit,
  onToggleUnit,
  onSelectLocation,
  onUseMyLocation,
  isLocating,
  loading,
}: SidebarProps) {
  const currentTemp = weather?.current?.temperature_2m ?? 30;
  const maxTempToday = weather?.daily?.temperature_2m_max?.[0] ?? 31;
  const minTempToday = weather?.daily?.temperature_2m_min?.[0] ?? 24;
  const humidity = weather?.current?.relative_humidity_2m ?? 83;
  const windSpeed = weather?.current?.wind_speed_10m ?? 6;
  const weatherCode = weather?.current?.weather_code ?? 51;

  const conditionMeta = useMemo(
    () => interpretWeatherCode(weatherCode),
    [weatherCode]
  );

  const dayLabel = useMemo(
    () =>
      getWeekdayLong(
        weather?.current?.time,
        weather?.timezone || location.timezone
      ),
    [weather?.current?.time, weather?.timezone, location.timezone]
  );

  if (loading && !weather) {
    return (
      <aside className="flex w-full shrink-0 flex-col gap-7 rounded-[28px] border border-[#252222] bg-[#999999]/15 p-6 sm:p-8 lg:w-[360px] xl:w-[430px]">
        <div className="h-12 w-full animate-pulse rounded-[25px] bg-white/15" />

        <div className="flex flex-col items-center gap-6 py-4">
          <div className="h-44 w-44 animate-pulse rounded-full bg-white/10" />
          <div className="h-20 w-40 animate-pulse rounded-2xl bg-white/10" />
          <div className="h-8 w-full animate-pulse rounded-lg bg-white/10" />
        </div>

        <div className="space-y-3">
          <div className="h-5 w-36 animate-pulse rounded bg-white/10" />
          <div className="h-5 w-44 animate-pulse rounded bg-white/10" />
          <div className="h-5 w-40 animate-pulse rounded bg-white/10" />
        </div>

        <div className="h-20 w-full animate-pulse rounded-xl bg-[#191B1F]" />
      </aside>
    );
  }

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between gap-7 rounded-[28px] border border-[#252222] bg-[#999999]/15 p-6 text-white sm:p-8 lg:w-[370px] xl:w-[440px]">
      {/* Header Title & Unit Switcher */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 rounded-[25px] bg-[#C2D4D3] px-4 py-2.5 text-black shadow-sm">
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
            Dynamic Weather Dashboard
          </span>

          <button
            type="button"
            onClick={onToggleUnit}
            aria-label="Toggle temperature unit between Celsius and Fahrenheit"
            className="shrink-0 rounded-full bg-[#191B1F] px-3 py-1 text-xs font-bold text-white transition hover:bg-[#2E3238]"
          >
            °{unit}
          </button>
        </div>

        <WeatherSearchBar
          currentCity={location.name}
          onSelectLocation={onSelectLocation}
          onUseMyLocation={onUseMyLocation}
          isLocating={isLocating}
        />
      </div>

      {/* Hero Weather Graphic, Degree & City/Day Row */}
      <div className="flex flex-col items-center gap-6 sm:gap-8">
        <AssetWeatherIcon
          assetKey={conditionMeta.assetKey}
          alt={`${conditionMeta.label} weather icon`}
          className="h-40 w-40 sm:h-52 sm:w-52"
        />

        <div className="relative flex items-start justify-center leading-none">
          <span className="text-7xl font-bold tracking-tight text-white sm:text-8xl xl:text-[96px]">
            {formatTemp(currentTemp, unit)}
          </span>

          <span className="ml-1 mt-1 text-3xl font-semibold text-white sm:text-4xl xl:text-[45px]">
            °{unit}
          </span>
        </div>

        <div className="flex w-full items-center justify-between border-b border-[#C2D4D3] pb-3 text-base text-white sm:text-lg">
          <p id="city" className="truncate font-medium">
            {location.name}
          </p>

          <p id="day" className="shrink-0 text-neutral-300">
            {dayLabel}
          </p>
        </div>
      </div>

      {/* Current Condition & Min/Max Temperature Details */}
      <div className="space-y-2.5 text-sm text-white">
        <div className="flex items-center gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="shrink-0 text-sky-300"
            aria-hidden="true"
          >
            <path d="M4.158 12.025a.5.5 0 0 1 .316.633l-.5 1.5a.5.5 0 0 1-.948-.316l.5-1.5a.5.5 0 0 1 .632-.317m3 0a.5.5 0 0 1 .316.633l-1 3a.5.5 0 0 1-.948-.316l1-3a.5.5 0 0 1 .632-.317m3 0a.5.5 0 0 1 .316.633l-.5 1.5a.5.5 0 0 1-.948-.316l.5-1.5a.5.5 0 0 1 .632-.317m3 0a.5.5 0 0 1 .316.633l-1 3a.5.5 0 1 1-.948-.316l1-3a.5.5 0 0 1 .632-.317m.247-6.998a5.001 5.001 0 0 0-9.499-1.004A3.5 3.5 0 1 0 3.5 11H13a3 3 0 0 0 .405-5.973M8.5 2a4 4 0 0 1 3.976 3.555.5.5 0 0 0 .5.445H13a2 2 0 0 1 0 4H3.5a2.5 2.5 0 1 1 .605-4.926.5.5 0 0 0 .596-.329A4 4 0 0 1 8.5 2" />
          </svg>

          <p>{conditionMeta.label}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="shrink-0 text-amber-300"
            aria-hidden="true"
          >
            <path d="M5 12.5a1.5 1.5 0 1 1-2-1.415V2.5a.5.5 0 0 1 1 0v8.585A1.5 1.5 0 0 1 5 12.5" />
            <path d="M1 2.5a2.5 2.5 0 0 1 5 0v7.55a3.5 3.5 0 1 1-5 0zM3.5 1A1.5 1.5 0 0 0 2 2.5v7.987l-.167.15a2.5 2.5 0 1 0 3.333 0L5 10.486V2.5A1.5 1.5 0 0 0 3.5 1m5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5m4.243 1.757a.5.5 0 0 1 0 .707l-.707.708a.5.5 0 1 1-.708-.708l.708-.707a.5.5 0 0 1 .707 0M8 5.5a.5.5 0 0 1 .5-.5 3 3 0 1 1 0 6 .5.5 0 0 1 0-1 2 2 0 0 0 0-4 .5.5 0 0 1-.5-.5M12.5 8a.5.5 0 0 1 .5-.5h1a.5.5 0 1 1 0 1h-1a.5.5 0 0 1-.5-.5m-1.172 2.828a.5.5 0 0 1 .708 0l.707.708a.5.5 0 0 1-.707.707l-.708-.707a.5.5 0 0 1 0-.708M8.5 12a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5" />
          </svg>

          <p>
            Min Temperature - {formatTemp(minTempToday, unit)}
            <span>°{unit}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="shrink-0 text-orange-400"
            aria-hidden="true"
          >
            <path d="M5 12.5a1.5 1.5 0 1 1-2-1.415V2.5a.5.5 0 0 1 1 0v8.585A1.5 1.5 0 0 1 5 12.5" />
            <path d="M1 2.5a2.5 2.5 0 0 1 5 0v7.55a3.5 3.5 0 1 1-5 0zM3.5 1A1.5 1.5 0 0 0 2 2.5v7.987l-.167.15a2.5 2.5 0 1 0 3.333 0L5 10.486V2.5A1.5 1.5 0 0 0 3.5 1m5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5m4.243 1.757a.5.5 0 0 1 0 .707l-.707.708a.5.5 0 1 1-.708-.708l.708-.707a.5.5 0 0 1 .707 0M8 5.5a.5.5 0 0 1 .5-.5 3 3 0 1 1 0 6 .5.5 0 0 1 0-1 2 2 0 0 0 0-4 .5.5 0 0 1-.5-.5M12.5 8a.5.5 0 0 1 .5-.5h1a.5.5 0 1 1 0 1h-1a.5.5 0 0 1-.5-.5m-1.172 2.828a.5.5 0 0 1 .708 0l.707.708a.5.5 0 0 1-.707.707l-.708-.707a.5.5 0 0 1 0-.708M8.5 12a.5.5 0 0 0 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5" />
          </svg>

          <p>
            Max Temperature - {formatTemp(maxTempToday, unit)}
            <span>°{unit}</span>
          </p>
        </div>
      </div>

      {/* Humidity & Wind Speed Pill Card */}
      <div className="flex min-h-[78px] w-full items-center justify-between gap-3 rounded-xl bg-[#191B1F] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="h-9 w-9 shrink-0 text-sky-400 sm:h-11 sm:w-11"
            aria-hidden="true"
          >
            <path d="M.036 3.314a.5.5 0 0 1 .65-.278l1.757.703a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.757-.703a.5.5 0 1 1 .372.928l-1.758.703a2.5 2.5 0 0 1-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0L.314 3.964a.5.5 0 0 1-.278-.65m0 3a.5.5 0 0 1 .65-.278l1.757.703a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.757-.703a.5.5 0 1 1 .372.928l-1.758.703a2.5 2.5 0 0 1-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0L.314 6.964a.5.5 0 0 1-.278-.65m0 3a.5.5 0 0 1 .65-.278l1.757.703a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.757-.703a.5.5 0 1 1 .372.928l-1.758.703a2.5 2.5 0 0 1-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0L.314 9.964a.5.5 0 0 1-.278-.65m0 3a.5.5 0 0 1 .65-.278l1.757.703a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.014-.406a2.5 2.5 0 0 1 1.857 0l1.015.406a1.5 1.5 0 0 0 1.114 0l1.757-.703a.5.5 0 1 1 .372.928l-1.758.703a2.5 2.5 0 0 0-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 0-1.857 0l-1.014-.406a1.5 1.5 0 0 0-1.114 0l-1.015.406a2.5 2.5 0 0 1-1.857 0L.314 12.964a.5.5 0 0 1-.278-.65" />
          </svg>

          <div>
            <h2 className="text-lg font-bold leading-tight sm:text-xl">
              {humidity}%
            </h2>
            <p className="text-xs text-neutral-400">Humidity</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="h-9 w-9 shrink-0 text-teal-300 sm:h-11 sm:w-11"
            aria-hidden="true"
          >
            <path d="M12.5 2A2.5 2.5 0 0 0 10 4.5a.5.5 0 0 1-1 0A3.5 3.5 0 1 1 12.5 8H.5a.5.5 0 0 1 0-1h12a2.5 2.5 0 0 0 0-5m-7 1a1 1 0 0 0-1 1 .5.5 0 0 1-1 0 2 2 0 1 1 2 2h-5a.5.5 0 0 1 0-1h5a1 1 0 0 0 0-2M0 9.5A.5.5 0 0 1 .5 9h10.042a3 3 0 1 1-3 3 .5.5 0 0 1 1 0 2 2 0 1 0 2-2H.5a.5.5 0 0 1-.5-.5" />
          </svg>

          <div>
            <h2 className="text-lg font-bold leading-tight sm:text-xl">
              {formatWind(windSpeed, unit)}
            </h2>
            <p className="text-xs text-neutral-400">Wind Speed</p>
          </div>
        </div>
      </div>
    </aside>
  );
});
