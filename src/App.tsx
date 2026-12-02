import { Sidebar } from "./components/Layout/Sidebar";
import { ForecastSection } from "./components/weather/ForecastSection";
import { OverviewSection } from "./components/weather/OverviewSection";
import { BottomSection } from "./components/weather/BottomSection";
import { useWeatherData } from "./hooks/useWeatherData";
import { useState, useCallback } from "react";
import type { LocationData } from "./types/weather";

const DEFAULT_LOCATION:LocationData = {
  name: "Cairo",
  country: "Egypt",
  latitude: 30.0444,
  longitude: 31.2357,
  timezone: "Africa/Cairo",
};

export default function App() {
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [location, setLocation] = useState<LocationData>(DEFAULT_LOCATION);
  const [activeTab, setActiveTab] = useState<"week" | "today">("week");
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [isLocating, setIsLocating] = useState(false);
  const {
    weather,
    airQuality,
    loading,
    errorMsg,
    setErrorMsg,
  } = useWeatherData(location);
  
  const handleToggleUnit = useCallback(() => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  }, []);

  const handleSelectLocation = useCallback((nextLoc: LocationData) => {
    setLocation(nextLoc);
    setSelectedDayIndex(0);
    setErrorMsg("");
  }, []);

  const handleUseMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }
    setIsLocating(true);
    setErrorMsg("");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        setLocation({
          name: "Current Location",
          country: "",
          latitude: Number(pos.coords.latitude.toFixed(4)),
          longitude: Number(pos.coords.longitude.toFixed(4)),
          timezone: "auto",
        });
        setSelectedDayIndex(0);
      },
      () => {
        setIsLocating(false);
        setErrorMsg("Unable to retrieve your location. Showing default city.");
      },
      { timeout: 8000 }
    );
  }, []);


  return (
    <div
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      className="min-h-dvh w-full overflow-x-hidden bg-[#191B1F] p-2.5 text-white sm:p-4"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-5">
        <Sidebar
          location={location}
          weather={weather}
          unit={unit}
          onToggleUnit={handleToggleUnit}
          onSelectLocation={handleSelectLocation}
          onUseMyLocation={handleUseMyLocation}
          isLocating={isLocating}
          loading={loading}
        />

        <main className="flex min-w-0 flex-1 flex-col justify-between rounded-[28px] bg-[#999999]/15 p-5 sm:p-8 lg:p-10">
          {errorMsg && (
            <div
              role="status"
              className="mb-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 sm:text-sm"
            >
              {errorMsg}
            </div>
          )}

          <ForecastSection
            weather={weather}
            unit={unit}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            selectedDayIndex={selectedDayIndex}
            onSelectDay={setSelectedDayIndex}
            loading={loading}
          />

          <OverviewSection
            weather={weather}
            airQuality={airQuality}
            selectedDayIndex={selectedDayIndex}
            loading={loading}
          />

          <BottomSection
            weather={weather}
            selectedDayIndex={selectedDayIndex}
            loading={loading}
          />
        </main>
      </div>
    </div>
  );
}
