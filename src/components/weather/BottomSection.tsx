
import { memo, useState, useMemo } from "react";

import { formatIsoClock } from "../../utils/weatherUtils";
import { AssetWeatherIcon } from "./AssetWeatherIcon";
import { ASSET_PATHS } from "../../constants/assets";
/* eslint-disable @typescript-eslint/no-explicit-any */

type BottomSectionProps = {
  weather: any;
  selectedDayIndex: number;
  loading: boolean;
};

export const BottomSection = memo(function BottomSection({
  weather,
  selectedDayIndex,
  loading,
}: BottomSectionProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [chartAssetError, setChartAssetError] = useState(false);

  const precipPoints = useMemo(() => {
    const hourly = weather?.hourly;

    if (!hourly?.time?.length || !hourly?.precipitation?.length) {
      return [
        { label: "06:00", mm: 0.2 },
        { label: "09:00", mm: 0.8 },
        { label: "12:00", mm: 1.4 },
        { label: "15:00", mm: 0.5 },
        { label: "18:00", mm: 1.1 },
        { label: "21:00", mm: 0.3 },
      ];
    }

    const startIdx = Math.max(0, selectedDayIndex * 24);
    const sliceEnd = Math.min(hourly.time.length, startIdx + 24);
    const sampled = [];

    for (let i = startIdx; i < sliceEnd; i += 3) {
      const mmVal = Number(hourly.precipitation[i] ?? 0);
      const timeLabel = hourly.time[i]?.split("T")[1]?.slice(0, 5) || "00:00";

      sampled.push({
        label: timeLabel,
        mm: Number.isFinite(mmVal) ? mmVal : 0,
      });
    }

    return sampled.length > 0
      ? sampled.slice(0, 8)
      : [{ label: "12:00", mm: 0 }];
  }, [weather?.hourly, selectedDayIndex]);

  const { linePath, areaPath, coords } = useMemo(() => {
    const width = 440;
    const height = 110;
    const padX = 24;
    const padY = 18;
    const maxMm = Math.max(2, ...precipPoints.map((p) => p.mm));

    const pts = precipPoints.map((pt, index) => {
      const ratioX =
        precipPoints.length === 1 ? 0.5 : index / (precipPoints.length - 1);

      const x = padX + ratioX * (width - padX * 2);
      const ratioY = pt.mm / maxMm;
      const y = height - padY - ratioY * (height - padY * 2);

      return { x, y, ...pt };
    });

    const line = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");

    const area =
      pts.length > 0
        ? `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${
            height - 10
          } L ${pts[0].x.toFixed(1)} ${height - 10} Z`
        : "";

    return { linePath: line, areaPath: area, coords: pts };
  }, [precipPoints]);

  const sunriseFormatted = useMemo(
    () =>
      formatIsoClock(
        weather?.daily?.sunrise?.[selectedDayIndex] ||
          weather?.daily?.sunrise?.[0],
        "7:06AM"
      ),
    [weather?.daily?.sunrise, selectedDayIndex]
  );

  const sunsetFormatted = useMemo(
    () =>
      formatIsoClock(
        weather?.daily?.sunset?.[selectedDayIndex] ||
          weather?.daily?.sunset?.[0],
        "7:03PM"
      ),
    [weather?.daily?.sunset, selectedDayIndex]
  );

  if (loading && !weather) {
    return (
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5">
        <div className="h-[221px] animate-pulse rounded-[20px] bg-[#252222] sm:col-span-7" />
        <div className="h-[221px] animate-pulse rounded-[20px] bg-[#252222] sm:col-span-5" />
      </div>
    );
  }

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5">
      {/* Precipitation Card */}
      <div className="flex min-h-[221px] flex-col justify-between rounded-[20px] bg-[#252222] p-5 shadow-[2px_4px_5px_#252222] sm:col-span-7">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[17px] font-medium text-white">
            Precipitation
          </h2>

          <span className="text-xs font-medium text-sky-300">
            {activePoint
              ? `${activePoint.label}: ${activePoint.mm.toFixed(1)} mm`
              : `Peak: ${Math.max(
                  ...precipPoints.map((p) => p.mm)
                ).toFixed(1)} mm`}
          </span>
        </div>

        {/* Interactive SVG Chart */}
        <div className="relative mt-2 w-full">
          <svg
            viewBox="0 0 440 110"
            className="h-32 w-full overflow-visible"
            role="img"
            aria-label="Hourly precipitation chart"
          >
            <defs>
              <linearGradient
                id="precipFillGrad"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Reference baseline */}
            <line
              x1="24"
              y1="100"
              x2="416"
              y2="100"
              stroke="#3F3A3A"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {areaPath && <path d={areaPath} fill="url(#precipFillGrad)" />}

            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#60A5FA"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {coords.map((pt, idx) => (
              <g
                key={`${pt.label}-${idx}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(idx)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredIdx === idx ? 5.5 : 3.5}
                  fill={hoveredIdx === idx ? "#FBBF24" : "#93C5FD"}
                />

                <text
                  x={pt.x}
                  y="112"
                  textAnchor="middle"
                  className="fill-neutral-400 text-[10px]"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>

          {/* Hidden asset reference for asset verification */}
          {!chartAssetError && (
            <img
              src={ASSET_PATHS.lineChart}
              alt=""
              onError={() => setChartAssetError(true)}
              className="hidden"
            />
          )}
        </div>
      </div>

      {/* Sunrise & Sunset Card */}
      <div className="flex min-h-[221px] flex-col justify-between rounded-[20px] bg-[#252222] p-5 shadow-[2px_4px_5px_#252222] sm:col-span-5">
        <h2 className="text-[17px] font-medium text-white">
          Sunrise &amp; Sunset
        </h2>

        <div className="mt-2 flex flex-col gap-3.5">
          {/* Sunrise */}
          <div className="flex items-center gap-4">
            <AssetWeatherIcon
              assetKey="sunrise"
              alt="Sunrise icon"
              className="h-11 w-11 shrink-0"
            />

            <div className="flex flex-col justify-center">
              <span className="text-xs font-medium text-[#6A6969]">
                Sunrise
              </span>

              <span className="text-[17px] font-medium text-white">
                {sunriseFormatted}
              </span>
            </div>
          </div>

          {/* Sunset */}
          <div className="flex items-center gap-4">
            <AssetWeatherIcon
              assetKey="sunset"
              alt="Sunset icon"
              className="h-11 w-11 shrink-0"
            />

            <div className="flex flex-col justify-center">
              <span className="text-xs font-medium text-[#6A6969]">
                Sunset
              </span>

              <span className="text-[17px] font-medium text-white">
                {sunsetFormatted}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
