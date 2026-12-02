
import { memo, useMemo } from "react";

import {
  getAqiCategory,
  getUvCategory,
  getPressureStatus,
} from "../../utils/weatherUtils";

import type {
  WeatherData,
  AirQualityData,
} from "../../types/weather";

type OverviewSectionProps = {
  weather: WeatherData | null;
  airQuality: AirQualityData | null;
  selectedDayIndex: number;
  loading: boolean;
};

export const OverviewSection = memo(function OverviewSection({
  weather,
  airQuality,
  selectedDayIndex,
  loading,
}: OverviewSectionProps) {
  const aqiValue = useMemo(() => {
    const hourlyAqi = airQuality?.hourly?.us_aqi;

    if (!Array.isArray(hourlyAqi) || hourlyAqi.length === 0) return 53;

    const currentHour = airQuality?.current?.time;

    const matchIdx = currentHour
      ? airQuality?.hourly?.time?.findIndex((t) => t === currentHour) ?? -1
      : -1;

    const picked =
      matchIdx >= 0 && hourlyAqi[matchIdx] !== null
        ? hourlyAqi[matchIdx]
        : hourlyAqi.find((v) => v !== null);

    return picked !== undefined && picked !== null
      ? Math.round(picked)
      : 53;
  }, [airQuality]);

  const aqiMeta = useMemo(() => getAqiCategory(aqiValue), [aqiValue]);

  const uvValue = useMemo(() => {
    const dailyUv = weather?.daily?.uv_index_max;

    if (!Array.isArray(dailyUv) || dailyUv.length === 0) return 3;

    const val = dailyUv[selectedDayIndex] ?? dailyUv[0] ?? 3;

    return Math.round(Number(val));
  }, [weather?.daily?.uv_index_max, selectedDayIndex]);

  const pressureValue = useMemo(() => {
    const p = weather?.current?.surface_pressure;

    return p ? Math.round(Number(p)) : 1006;
  }, [weather?.current?.surface_pressure]);

  if (loading && !weather) {
    return (
      <div className="mt-8 space-y-6">
        <div className="h-7 w-44 animate-pulse rounded bg-white/10" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="h-44 animate-pulse rounded-[20px] bg-[#252222]" />
          <div className="h-44 animate-pulse rounded-[20px] bg-[#252222]" />
          <div className="h-44 animate-pulse rounded-[20px] bg-[#252222]" />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col">
      <h2 className="text-xl font-medium text-white sm:text-2xl">
        {selectedDayIndex === 0
          ? "Today's Overview"
          : "Selected Day Overview"}
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {/* Air Quality Index Card */}
        <div className="relative flex min-h-[172px] flex-col justify-between rounded-[20px] bg-[#252222] p-5 shadow-[2px_4px_5px_#252222]">
          <p className="text-[17px] font-medium text-white">
            Air Quality Index
          </p>

          <h3 className="text-4xl font-semibold text-white sm:text-5xl">
            {aqiValue}
          </h3>

          <p className={`text-[17px] font-medium ${aqiMeta.colorClass}`}>
            {aqiMeta.text}
          </p>

          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            className="pointer-events-none absolute bottom-3 right-3 opacity-85"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="22"
              stroke="#3A3535"
              strokeWidth="6"
              strokeDasharray="105 140"
              strokeLinecap="round"
            />

            <circle
              cx="32"
              cy="32"
              r="22"
              stroke="#009966"
              strokeWidth="6"
              strokeDasharray={`${Math.min(
                105,
                Math.max(18, (aqiValue / 150) * 105)
              )} 140`}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* UV Index Card */}
        <div className="relative flex min-h-[172px] flex-col justify-between rounded-[20px] bg-[#252222] p-5 shadow-[2px_4px_5px_#252222]">
          <p className="text-[17px] font-medium text-white">UV Index</p>

          <h3 className="text-4xl font-semibold text-white sm:text-5xl">
            {uvValue}
          </h3>

          <p className="text-[17px] font-medium text-[#F5CD2F]">
            {getUvCategory(uvValue)}
          </p>

          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            className="pointer-events-none absolute bottom-3 right-3"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="13"
              fill="#F5CD2F"
              fillOpacity="0.9"
            />

            <g stroke="#F5CD2F" strokeWidth="3" strokeLinecap="round">
              <line x1="32" y1="8" x2="32" y2="14" />
              <line x1="32" y1="50" x2="32" y2="56" />
              <line x1="8" y1="32" x2="14" y2="32" />
              <line x1="50" y1="32" x2="56" y2="32" />
              <line x1="15" y1="15" x2="19.5" y2="19.5" />
              <line x1="44.5" y1="44.5" x2="49" y2="49" />
              <line x1="49" y1="15" x2="44.5" y2="19.5" />
              <line x1="19.5" y1="44.5" x2="15" y2="49" />
            </g>
          </svg>
        </div>

        {/* Pressure Card */}
        <div className="relative flex min-h-[172px] flex-col justify-between rounded-[20px] bg-[#252222] p-5 shadow-[2px_4px_5px_#252222]">
          <p className="text-[17px] font-medium text-white">
            Pressure (hpa)
          </p>

          <h3 className="text-4xl font-semibold text-white sm:text-5xl">
            {pressureValue}
          </h3>

          <p className="text-[17px] font-medium text-white">
            {getPressureStatus(pressureValue)}
          </p>

          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            className="pointer-events-none absolute bottom-3 right-3"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="21"
              stroke="#52525B"
              strokeWidth="4"
            />

            <path
              d="M32 32L44 21"
              stroke="#60A5FA"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            <circle cx="32" cy="32" r="4" fill="#E4E4E7" />
          </svg>
        </div>
      </div>
    </div>
  );
});
