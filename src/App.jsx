import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Thermometer, AlertCircle, Github, RefreshCw } from 'lucide-react';

import useWeather from './hooks/useWeather';
import {
  getWeatherTheme,
  isNightTime,
  formatTime,
} from './utils/weatherUtils';

import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import HourlyChart from './components/HourlyChart';
import ForecastCard from './components/ForecastCard';
import AirQuality from './components/AirQuality';
import SunriseSunset from './components/SunriseSunset';
import WindCompass from './components/WindCompass';
import SkeletonLoader from './components/SkeletonLoader';

const App = () => {
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  const [time, setTime] = useState(new Date());

  const {
    weather, forecast, hourly, airQuality,
    loading, error, locationName,
    searchCity, getSuggestions, detectLocation,
  } = useWeather();

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Determine theme
  const weatherId = weather?.weather?.[0]?.id ?? 800;
  const night = weather
    ? isNightTime(weather.dt, weather.sys.sunrise, weather.sys.sunset, weather.timezone)
    : false;
  const theme = getWeatherTheme(weatherId, night);

  // Local time at searched location
  const locationTime = weather
    ? new Date((Math.floor(Date.now() / 1000) + weather.timezone + new Date().getTimezoneOffset() * 60) * 1000)
    : null;

  const locationTimeStr = locationTime
    ? locationTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'UTC',
      })
    : null;

  const locationDateStr = locationTime
    ? locationTime.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })
    : null;

  return (
    <div className={`min-h-screen transition-all duration-1000 ${theme.bg}`}>
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: `${150 + i * 80}px`,
              height: `${150 + i * 80}px`,
              background: `radial-gradient(circle, ${theme.glow || 'rgba(255,255,255,0.3)'}, transparent)`,
              left: `${[10, 70, 20, 80, 40, 60][i]}%`,
              top: `${[20, 60, 80, 10, 50, 30][i]}%`,
            }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -20, 30, 0],
              scale: [1, 1.15, 0.9, 1],
            }}
            transition={{
              duration: 12 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 1.5,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-50 glass-dark border-b border-white/5 shadow-lg shadow-black/20">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-2xl">🌤️</span>
              <div className="hidden sm:flex flex-col leading-none gap-0.5">
                <span className="text-white font-black text-lg tracking-tight">Zenit</span>
                <span className="text-white/35 text-[10px] font-medium tracking-widest uppercase">the highest point in the sky</span>
              </div>
            </div>

            {/* Search */}
            <div className="flex-1">
              <SearchBar
                onSearch={searchCity}
                onDetectLocation={detectLocation}
                getSuggestions={getSuggestions}
                loading={loading}
              />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Unit Toggle */}
              <motion.button
                onClick={() => setUnit(u => u === 'C' ? 'F' : 'C')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass h-10 px-3 rounded-xl text-white font-bold text-sm flex items-center gap-1.5 hover:bg-white/15 transition-colors"
                title="Toggle temperature unit"
              >
                <Thermometer size={15} />
                °{unit}
              </motion.button>

              {/* Refresh */}
              <motion.button
                onClick={detectLocation}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95, rotate: 180 }}
                className="glass h-10 w-10 rounded-xl text-white/70 hover:text-white flex items-center justify-center hover:bg-white/15 transition-colors"
                title="Refresh"
              >
                <RefreshCw size={15} />
              </motion.button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-6xl mx-auto px-4 py-6 space-y-4">
          {/* Location + Time Banner */}
          <AnimatePresence mode="wait">
            {weather && (
              <motion.div
                key={locationName}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <h1 className="text-white font-black text-2xl md:text-3xl gradient-text">
                    📍 {locationName}
                  </h1>
                  {locationDateStr && (
                    <p className="text-white/50 text-sm mt-0.5">{locationDateStr}</p>
                  )}
                </div>
                {locationTimeStr && (
                  <div className="glass rounded-2xl px-5 py-2.5 text-center">
                    <div className="text-white font-black text-xl number-display tracking-tight">{locationTimeStr}</div>
                    <div className="text-white/40 text-xs">Local Time</div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Banner */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="glass rounded-2xl px-5 py-4 border border-red-500/30 flex items-center gap-3"
              >
                <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
                <p className="text-white/90 text-sm">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading Skeleton */}
          {loading && <SkeletonLoader />}

          {/* Main Weather Content */}
          <AnimatePresence mode="wait">
            {!loading && weather && (
              <motion.div
                key={locationName}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                {/* Main Weather Card */}
                <WeatherCard weather={weather} unit={unit} theme={theme} />

                {/* Hourly Chart */}
                <HourlyChart
                  hourly={hourly}
                  unit={unit}
                  timezone={weather.timezone}
                  accentColor={theme.accent}
                />

                {/* Two-column grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <SunriseSunset
                    sunrise={weather.sys.sunrise}
                    sunset={weather.sys.sunset}
                    dt={weather.dt}
                    timezone={weather.timezone}
                  />
                  <WindCompass
                    windSpeed={weather.wind.speed}
                    windDeg={weather.wind.deg}
                    accentColor={theme.accent}
                  />
                </div>

                {/* Air Quality */}
                {airQuality && <AirQuality airQuality={airQuality} />}

                {/* 7-Day Forecast */}
                <ForecastCard
                  forecast={forecast}
                  unit={unit}
                  timezone={weather.timezone}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!loading && !weather && !error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24"
            >
              {/* Word mark */}
              <div className="text-8xl mb-8 weather-icon-float select-none">🌤️</div>

              {/* Dictionary-style definition */}
              <div className="glass rounded-3xl px-8 py-6 max-w-sm mx-auto text-left mb-8">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-white font-black text-3xl tracking-tight">Zenit</span>
                  <span className="text-white/30 text-sm italic font-light">/ˈzɛnɪt/</span>
                </div>
                <div className="text-white/30 text-xs uppercase tracking-widest mb-3 font-medium">noun · astronomy</div>
                <p className="text-white/70 text-sm leading-relaxed">
                  The point in the sky directly above an observer. <span className="text-white/40">The highest point reached by a celestial body.</span>
                </p>
                <div className="mt-4 pt-4 border-t border-white/10 text-white/30 text-xs italic">
                  "The sun was at its <span className="text-white/50 not-italic font-semibold">zenit</span>, blazing overhead."
                </div>
              </div>

              <h2 className="text-white/80 font-semibold text-lg mb-2">Welcome to Zenit</h2>
              <p className="text-white/40 text-sm max-w-xs mx-auto">
                Allow location access or search for any city to see real-time weather data.
              </p>
            </motion.div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center py-8 px-4">
          <div className="flex items-center justify-center gap-6 text-white/25 text-xs">
            <span>🌤️ Zenit — Weather at its peak</span>
            <span>•</span>
            <span>Powered by OpenWeatherMap</span>
            <span>•</span>
            <a
              href="https://github.com/onliraxter-rgb/weather-app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-white/60 transition-colors"
            >
              <Github size={12} /> GitHub
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
