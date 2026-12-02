
import { memo, useState, useEffect, useCallback } from "react";

import { interpretWeatherCode } from "../../utils/weatherUtils";
import { FallbackWeatherGraphic } from "./FallbackWeatherGraphic";
import { ASSET_PATHS } from "../../constants/assets";

type AssetWeatherIconProps = {
  assetKey: keyof typeof ASSET_PATHS;
  alt: string;
  className?: string;
  imgClassName?: string;
};

export const AssetWeatherIcon = memo(function AssetWeatherIcon({
  assetKey,
  alt,
  className = "w-16 h-16",
  imgClassName = "",
}: AssetWeatherIconProps) {
  const [useFallback, setUseFallback] = useState(false);

  const info = interpretWeatherCode(
    assetKey === "sun"
      ? 0
      : assetKey === "sunnyWind"
      ? 1
      : assetKey === "clouds"
      ? 3
      : assetKey === "rain"
      ? 61
      : 51
  );

  // Reset fallback attempt if assetKey changes
  useEffect(() => {
    setUseFallback(false);
  }, [assetKey]);

  const handleImgError = useCallback(() => {
    setUseFallback(true);
  }, []);

  if (useFallback || !ASSET_PATHS[assetKey]) {
    return (
      <FallbackWeatherGraphic
        variant={info.variant}
        className={className}
      />
    );
  }

  return (
    <img
      src={ASSET_PATHS[assetKey]}
      alt={alt}
      onError={handleImgError}
      loading="lazy"
      decoding="async"
      className={`aspect-square object-contain select-none ${className} ${imgClassName}`}
    />
  );
});
