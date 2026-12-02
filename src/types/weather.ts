
export type LocationData = {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone?: string;
};

export type WeatherCurrent = {
  time?: string;
  temperature_2m?: number;
  is_day?: number;
  relative_humidity_2m?: number;
  surface_pressure?: number;
  precipitation?: number;
  weather_code?: number;
  wind_speed_10m?: number;
};

export type WeatherHourly = {
  time?: string[];
  temperature_2m?: number[];
  relative_humidity_2m?: number[];
  precipitation?: number[];
  weather_code?: number[];
};

export type WeatherDaily = {
  time?: string[];
  weather_code?: number[];
  temperature_2m_max?: number[];
  temperature_2m_min?: number[];
  uv_index_max?: number[];
  sunrise?: string[];
  sunset?: string[];
  precipitation_sum?: number[];
};

export type WeatherData = {
  latitude?: number;
  longitude?: number;
  timezone?: string;
  current?: WeatherCurrent;
  hourly?: WeatherHourly;
  daily?: WeatherDaily;
};

export type AirQualityCurrent = {
  time?: string;
  european_aqi?: number;
};

export type AirQualityHourly = {
  time?: string[];
  us_aqi?: number[];
  european_aqi?: number[];
};

export type AirQualityData = {
  latitude?: number;
  longitude?: number;
  timezone?: string;
  current?: AirQualityCurrent;
  hourly?: AirQualityHourly;
};
