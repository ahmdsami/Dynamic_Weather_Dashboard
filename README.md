
# 🌦️ Weather Dashboard

<p align="center">
  <strong>A modern, responsive weather dashboard designed to turn real-time weather data into a clean, intuitive, and visually immersive experience.</strong>
</p>

<p align="center">
  Built with React, TypeScript, Tailwind CSS, and the Open-Meteo API.
</p>

---

## ✨ Overview

Weather Dashboard is a modern weather application that provides real-time weather conditions, forecasts, air quality information, and detailed atmospheric insights.

Designed with a clean dark interface, responsive layouts, and reusable components, the application combines functionality, performance, and a visually engaging experience.

---
## 📸 Preview

<p align="center">
  <img src="./img/mycurrentlocation.png" alt="Weather Dashboard Preview" width="25%" />
  <img src="./img/paris1.png" alt="Weather Dashboard Preview" width="25%" />
  <img src="./img/paris2.png" alt="Weather Dashboard Preview" width="25%" />
  <img src="./img/lonfi.png" alt="Weather Dashboard Preview" width="25%" />
</p>
## 🚀 Features

### 🌤️ Real-Time Weather
- Current temperature and weather conditions.
- Real-time humidity, wind speed, atmospheric pressure, and precipitation.
- Day and night weather indicators.

### 📍 Location Search
- Search for cities and locations around the world.
- Geocoding-based location search.
- Use your current location through browser geolocation.
- Display location information dynamically.

### 📅 Weather Forecast
- Multi-day weather forecast.
- Daily maximum and minimum temperatures.
- Weather conditions and icons for each forecast day.
- UV index information.
- Sunrise and sunset times.
- Daily precipitation forecast.

### 🌫️ Air Quality Monitoring
- Air quality information using the European AQI.
- Hourly US AQI data.
- Air quality information integrated into the weather dashboard.

### 📊 Weather Insights
- Humidity information.
- Wind speed.
- Atmospheric pressure.
- Precipitation.
- UV index insights.

### 🌡️ Temperature Units
- Switch between Celsius (°C) and Fahrenheit (°F).

### 🎨 Modern UI/UX
- Responsive design for desktop and mobile devices.
- Modern dark-themed interface.
- Weather illustrations and visual assets.
- Smooth and organized dashboard layout.
- Interactive forecast sections.

### ⚡ Performance & Architecture
- Reusable React components.
- Custom React hooks.
- Centralized weather utilities.
- Shared TypeScript interfaces.
- Weather data caching.
- Geocoding cache.
- Separation of UI components, logic, utilities, and types.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ React | Component-based UI development |
| 🟦 TypeScript | Type safety and maintainable code |
| ⚡ Vite | Development server and build tooling |
| 🎨 Tailwind CSS v4 | Utility-first styling |
| 🌍 Open-Meteo API | Weather forecast data |
| 🌫️ Open-Meteo Air Quality API | Air quality data |
| 📍 Geocoding | Location search and coordinates |
| 🧭 Browser Geolocation API | Detect current location |
| 🧩 React Hooks | State management and reusable logic |

---

## 🏗️ Project Architecture

The application is organized into reusable and maintainable modules:

```text
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── WeatherSearchBar.tsx
│   │
│   └── weather/
│       ├── AssetWeatherIcon.tsx
│       ├── FallbackWeatherGraphic.tsx
│       ├── ForecastSection.tsx
│       ├── OverviewSection.tsx
│       └── BottomSection.tsx
│
├── constants/
│   └── assets.ts
│
├── hooks/
│   └── useWeatherData.ts
│
├── types/
│   └── weather.ts
│
└── utils/
    ├── weatherUtils.ts
    └── geocodeCache.ts
```

---

## 🌐 APIs

This project uses the following services:

- **Open-Meteo Weather API** — Current weather conditions, hourly data, and daily forecasts.
- **Open-Meteo Air Quality API** — Air quality information and AQI data.
- **Geocoding** — Convert location names into geographical coordinates.
- **Browser Geolocation API** — Retrieve the user's geographical location with permission.

---

## 💻 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/weather-dashboard.git
```

### 2. Navigate to the project directory

```bash
cd weather-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL provided by Vite in your browser.

---

## 📦 Production Build

To build the application for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 📚 What I Learned

Throughout the development and refactoring of this project, I worked on:

- Building reusable React components.
- Structuring a React application for maintainability.
- Working with TypeScript types and interfaces.
- Fetching and managing asynchronous API data.
- Using custom hooks to separate data logic from UI.
- Managing application state with React hooks.
- Working with geolocation and geocoding.
- Implementing data caching.
- Building responsive interfaces using Tailwind CSS.
- Refactoring a monolithic component into a modular architecture.

---

## 🔮 Future Improvements

- Weather maps and radar visualization.
- Historical weather data.
- Weather alerts and notifications.
- More detailed hourly forecast charts.
- Favorite locations.
- Improved animations and transitions.

---

## 🤝 Contributing

Suggestions, ideas, and contributions are welcome!

If you'd like to contribute, feel free to fork the repository and submit a pull request.

---

## 📄 License

This project is available for personal and educational use. Add a license file if you wish to formally define reuse and distribution permissions.

---

<p align="center">
  <strong>Built with ☕, code, and a passion for weather.</strong>
</p>
