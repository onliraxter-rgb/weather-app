# Zenit - Weather App

A weather web app I built for my college project. It shows real-time weather, a 7-day forecast, hourly chart, air quality index, wind compass, and sunrise/sunset times for any city in the world.

Live: https://onliraxter-rgb.github.io/weather-app

---

## What it does

- Search any city or auto-detect your location
- Current temperature, humidity, wind speed, UV index, visibility
- 24-hour temperature chart
- 7-day forecast with daily highs and lows
- Air Quality Index with pollutant breakdown
- Sunrise and sunset with a live arc showing day progress
- Wind direction compass with Beaufort scale
- Switches between Celsius and Fahrenheit
- Works on mobile too

## Built with

- React + Vite
- Tailwind CSS
- Framer Motion (animations)
- Recharts (temperature chart)
- Open-Meteo API (weather data, completely free)
- OpenStreetMap Nominatim (city search)
- Deployed on GitHub Pages

## Running locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`

## Deploying

```bash
npm run deploy
```

This builds and pushes to the `gh-pages` branch automatically.

## API

Uses [Open-Meteo](https://open-meteo.com/) — no API key required. City search uses [Nominatim](https://nominatim.openstreetmap.org/).

## Project structure

```
src/
  components/
    WeatherCard.jsx      # main weather display
    HourlyChart.jsx      # 24h temperature chart
    ForecastCard.jsx     # 7-day forecast
    AirQuality.jsx       # AQI panel
    SunriseSunset.jsx    # sunrise/sunset arc
    WindCompass.jsx      # wind direction compass
    SearchBar.jsx        # city search
    SkeletonLoader.jsx   # loading state
  hooks/
    useWeather.js        # all API logic in one hook
  utils/
    weatherUtils.js      # helper functions
  App.jsx
  main.jsx
  index.css
```

---

Made by Harsh for a college web development project.
