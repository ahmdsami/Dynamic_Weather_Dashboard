import { memo, useState, useEffect, useCallback } from "react";
import { geocodeCache } from "../../utils/geocodeCache";

type GeocodingResult = {
  id?: number;
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
};

type WeatherSearchBarProps = {
  currentCity: string;
  onSelectLocation: (location: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
    timezone: string;
  }) => void;
  onUseMyLocation: () => void;
  isLocating: boolean;
};

export const WeatherSearchBar = memo(function WeatherSearchBar({
  currentCity,
  onSelectLocation,
  onUseMyLocation,
  isLocating,
}: WeatherSearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();

    if (trimmed.length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const cacheKey = trimmed.toLowerCase();

    if (geocodeCache.has(cacheKey)) {
      setResults(geocodeCache.get(cacheKey));
      setDropdownOpen(true);
      return;
    }

    const controller = new AbortController();

    const timerId = window.setTimeout(async () => {
      setIsSearching(true);

      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          trimmed
        )}&count=5&language=en&format=json`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Geocoding failed (${response.status})`);
        }

        const data = await response.json();
        const items: GeocodingResult[] = Array.isArray(data.results)
          ? data.results
          : [];

        geocodeCache.set(cacheKey, items);
        setResults(items);
        setDropdownOpen(true);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setResults([]);
        }
      } finally {
        setIsSearching(false);
      }
    }, 320);

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [query]);

  const handleChoose = useCallback(
    (item: GeocodingResult) => {
      onSelectLocation({
        name: item.name,
        country: item.country || item.admin1 || "",
        latitude: item.latitude,
        longitude: item.longitude,
        timezone: item.timezone || "auto",
      });

      setQuery("");
      setResults([]);
      setDropdownOpen(false);
    },
    [onSelectLocation]
  );

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-[25px] bg-[#C2D4D3] px-4 py-2 text-black shadow-inner">
        <svg
          className="h-4 w-4 shrink-0 text-[#2E3837]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setDropdownOpen(true)}
          placeholder={`Search city (${currentCity})...`}
          aria-label="Search city for weather"
          className="w-full min-w-0 bg-transparent text-sm font-semibold text-black placeholder-[#5E6A69] focus:outline-none sm:text-base"
        />

        {isSearching && (
          <span className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-[#191B1F] border-t-transparent" />
        )}

        <button
          type="button"
          onClick={onUseMyLocation}
          disabled={isLocating}
          title="Use current GPS location"
          aria-label="Use current GPS location"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#191B1F]/10 text-[#191B1F] transition hover:bg-[#191B1F]/20 disabled:opacity-50"
        >
          {isLocating ? (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#191B1F] border-t-transparent" />
          ) : (
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M12 2v3m0 14v3M2 12h3m14 0h3"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {dropdownOpen && results.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 z-30 mt-2 max-h-56 overflow-y-auto rounded-2xl border border-white/10 bg-[#23262B] p-1.5 text-white shadow-2xl"
        >
          {results.map((item) => (
            <li key={`${item.id}-${item.latitude}-${item.longitude}`}>
              <button
                type="button"
                onClick={() => handleChoose(item)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-white/10"
              >
                <span className="truncate font-medium text-white">
                  {item.name}
                </span>

                <span className="ml-2 shrink-0 text-xs text-neutral-400">
                  {[item.admin1, item.country].filter(Boolean).join(", ")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
