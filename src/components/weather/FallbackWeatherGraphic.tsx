
import { memo } from "react";

type WeatherGraphicVariant =
  | "sun"
  | "sunnyWind"
  | "clouds"
  | "rain"
  | "sunrise"
  | "sunset"
  | "rainy";

type FallbackWeatherGraphicProps = {
  variant?: WeatherGraphicVariant;
  className?: string;
};

export const FallbackWeatherGraphic = memo(
  function FallbackWeatherGraphic({
    variant = "rainy",
    className = "w-16 h-16",
  }: FallbackWeatherGraphicProps) {
    switch (variant) {
      case "sun":
        return (
          <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="14" fill="#FBBF24" />
            <g stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round">
              <line x1="32" y1="5" x2="32" y2="12" />
              <line x1="32" y1="52" x2="32" y2="59" />
              <line x1="5" y1="32" x2="12" y2="32" />
              <line x1="52" y1="32" x2="59" y2="32" />
              <line x1="12.9" y1="12.9" x2="17.8" y2="17.8" />
              <line x1="46.2" y1="46.2" x2="51.1" y2="51.1" />
              <line x1="51.1" y1="12.9" x2="46.2" y2="17.8" />
              <line x1="17.8" y1="46.2" x2="12.9" y2="51.1" />
            </g>
          </svg>
        );

      case "sunnyWind":
        return (
          <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="10" fill="#FBBF24" />
            <path
              d="M22 42h24a8 8 0 0 0 1.4-15.9A12 12 0 0 0 24.4 22 9 9 0 0 0 22 42Z"
              fill="#E2E8F0"
            />
            <path
              d="M12 49h26a4 4 0 1 0-4-4"
              stroke="#94A3B8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        );

      case "clouds":
        return (
          <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
            <path
              d="M18 46h30a9 9 0 0 0 1.5-17.9A14 14 0 0 0 22.2 24 10.5 10.5 0 0 0 18 46Z"
              fill="#CBD5E1"
            />
          </svg>
        );

      case "rain":
        return (
          <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
            <path
              d="M17 38h30a8.5 8.5 0 0 0 1.4-16.9A13.5 13.5 0 0 0 22.5 17 10 10 0 0 0 17 38Z"
              fill="#94A3B8"
            />
            <g stroke="#38BDF8" strokeWidth="3" strokeLinecap="round">
              <line x1="23" y1="44" x2="20" y2="53" />
              <line x1="33" y1="44" x2="30" y2="53" />
              <line x1="43" y1="44" x2="40" y2="53" />
            </g>
          </svg>
        );

      case "sunrise":
        return (
          <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
            <path
              d="M14 30a10 10 0 0 1 20 0"
              stroke="#FBBF24"
              strokeWidth="3"
              fill="#FBBF24"
              fillOpacity="0.25"
            />
            <path d="M8 34h32" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M24 10v6m0-6-4 4m4-4 4 4"
              stroke="#FBBF24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case "sunset":
        return (
          <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
            <path
              d="M14 30a10 10 0 0 1 20 0"
              stroke="#FB923C"
              strokeWidth="3"
              fill="#FB923C"
              fillOpacity="0.25"
            />
            <path d="M8 34h32" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M24 10v7m0 0-4-4m4 4 4-4"
              stroke="#FB923C"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case "rainy":
      default:
        return (
          <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
            <circle cx="40" cy="20" r="9" fill="#FBBF24" />
            <path
              d="M16 40h29a8 8 0 0 0 1.2-15.9A13 13 0 0 0 21.5 20 9.5 9.5 0 0 0 16 40Z"
              fill="#CBD5E1"
            />
            <g stroke="#60A5FA" strokeWidth="3" strokeLinecap="round">
              <line x1="22" y1="46" x2="19" y2="55" />
              <line x1="32" y1="46" x2="29" y2="55" />
              <line x1="42" y1="46" x2="39" y2="55" />
            </g>
          </svg>
        );
    }
  }
);
