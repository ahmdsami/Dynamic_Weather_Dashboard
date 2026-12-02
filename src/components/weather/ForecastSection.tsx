
import { memo, useMemo } from "react";

import {
  interpretWeatherCode,
  getWeekdayShort,
  formatTemp,
} from "../../utils/weatherUtils";

import { AssetWeatherIcon } from "./AssetWeatherIcon";
import type { WeatherData } from "../../types/weather";

type ForecastSectionProps = {
  weather: WeatherData | null;
  unit: "C" | "F";
  activeTab: "today" | "week";
  onChangeTab: (tab: "today" | "week") => void;
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
  loading: boolean;
};

export const ForecastSection = memo(function ForecastSection({
  weather,
  unit,
  activeTab,
  onChangeTab,
  selectedDayIndex,
  onSelectDay,
  loading,
}: ForecastSectionProps) {
  const weeklyCards = useMemo(() => {
    const daily = weather?.daily;
    if (!daily?.time?.length) return [];

    return daily.time.slice(0, 7).map((dateStr, idx) => {
      const code = daily.weather_code?.[idx] ?? 0;
      const meta = interpretWeatherCode(code);

      return {
        index: idx,
        label: getWeekdayShort(dateStr, weather?.timezone),
        temp: daily.temperature_2m_max?.[idx] ?? 30,
        assetKey: meta.assetKey,
        condition: meta.label,
      };
    });
  }, [weather?.daily, weather?.timezone]);

  const hourlyCards = useMemo(() => {
    const hourly = weather?.hourly;
    if (!hourly?.time?.length) return [];

    const currentTime = weather?.current?.time || hourly.time[0];

    const startIndex = Math.max(
      0,
      hourly.time.findIndex((t) => t >= currentTime)
    );

    return hourly.time.slice(startIndex, startIndex + 7).map((isoTime, idx) => {
      const realIdx = startIndex + idx;

      const code =
        hourly.weather_code?.[realIdx] ??
        weather?.current?.weather_code ??
        0;

      const meta = interpretWeatherCode(code);
      const hourPart = isoTime.split("T")[1]?.slice(0, 5) || "12:00";

      return {
        index: idx,
        label: idx === 0 ? "Now" : hourPart,
        temp: hourly.temperature_2m?.[realIdx] ?? 30,
        assetKey: meta.assetKey,
        condition: meta.label,
      };
    });
  }, [weather?.hourly, weather?.current?.time, weather?.current?.weather_code]);

  const activeItems = activeTab === "week" ? weeklyCards : hourlyCards;

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-6 text-base font-medium sm:text-lg"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "today"}
            onClick={() => onChangeTab("today")}
            className={`cursor-pointer pb-1 transition ${
              activeTab === "today"
                ? "border-b-2 border-white font-semibold text-white"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            Today
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "week"}
            onClick={() => onChangeTab("week")}
            className={`cursor-pointer pb-1 transition ${
              activeTab === "week"
                ? "border-b-2 border-white font-semibold text-white"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            Week
          </button>
        </div>

        <span className="hidden text-xs text-neutral-400 sm:inline">
          {activeTab === "week"
            ? "Click a day to inspect its peak UV & max temp"
            : "Next 7 hours local forecast"}
        </span>
      </div>

      {loading && !weather ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-7">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl bg-[#252222]"
            />
          ))}
        </div>
      ) : (
        <div className="flex w-full gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-7 sm:gap-3.5 sm:overflow-visible sm:pb-0">
          {activeItems.map((item) => {
            const isSelected =
              activeTab === "week" && selectedDayIndex === item.index;

            return (
              <button
                key={`${activeTab}-${item.label}-${item.index}`}
                type="button"
                onClick={() =>
                  activeTab === "week" && onSelectDay(item.index)
                }
                className={`flex min-w-[82px] shrink-0 flex-col items-center justify-between gap-2 rounded-xl px-2.5 py-3 text-center shadow-[2px_2px_6px_#222] transition sm:min-w-0 ${
                  isSelected
                    ? "border border-[#C2D4D3]/60 bg-[#322E2E] ring-1 ring-[#C2D4D3]/30"
                    : "border border-transparent bg-[#252222]/80 hover:bg-[#2C2828]"
                }`}
              >
                <span className="text-sm font-normal text-neutral-200 sm:text-base">
                  {item.label}
                </span>

                <AssetWeatherIcon
                  assetKey={item.assetKey}
                  alt={`${item.label} ${item.condition}`}
                  className="h-12 w-12 sm:h-14 sm:w-14"
                />

                <span className="text-lg font-medium text-white sm:text-xl">
                  {formatTemp(item.temp, unit)}°
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});
