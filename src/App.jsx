import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thermometer, RefreshCw, AlertCircle, Github } from 'lucide-react';

import useWeather from './hooks/useWeather';
import { getTheme } from './utils/weatherUtils';

import SearchBar     from './components/SearchBar';
import WeatherCard   from './components/WeatherCard';
import HourlyChart   from './components/HourlyChart';
import ForecastCard  from './components/ForecastCard';
import AirQuality    from './components/AirQuality';
import SunriseSunset from './components/SunriseSunset';
import WindCompass   from './components/WindCompass';
import SkeletonLoader from './components/SkeletonLoader';

const App = () => {
  const [unit, setUnit] = useState('C');
  const [time, setTime] = useState(new Date());

  const { data, loading, error, city, searchCity, getSuggestions, detectLocation } = useWeather();

  // Live clock (local)
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const theme  = data
    ? getTheme(data.current.weather_code, data.current.is_day === 1)
    : { accent: '#d97706', soft: '#fef9ee', text: '#b45309' };

  const dateStr = time.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });
  const timeStr = time.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* ── Sticky Header ── */}
      <header
        className="sticky top-0 z-50 transition-colors duration-700"
        style={{
          background: 'rgba(250,247,242,.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-soft)',
          boxShadow: '0 1px 0 var(--border-soft)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          {/* Logo */}
          <div className="flex-shrink-0 flex flex-col leading-none hidden sm:flex">
            <span className="serif font-bold text-xl tracking-tight" style={{ color: 'var(--text)' }}>Zenit</span>
            <span className="text-[9px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>
              the highest point in the sky
            </span>
          </div>
          <span className="serif text-xl font-bold sm:hidden" style={{ color: 'var(--text)' }}>Z</span>

          {/* Separator */}
          <div className="hidden sm:block w-px h-7 mx-1" style={{ background: 'var(--border)' }} />

          {/* Search */}
          <div className="flex-1">
            <SearchBar
              onSearch={searchCity}
              onDetectLocation={detectLocation}
              getSuggestions={getSuggestions}
              loading={loading}
            />
          </div>

          {/* Unit toggle */}
          <motion.button
            onClick={() => setUnit(u => u === 'C' ? 'F' : 'C')}
            whileTap={{ scale: .93 }}
            className="flex-shrink-0 h-10 px-3 rounded-xl text-sm font-bold transition-colors"
            style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text)', boxShadow: 'var(--shadow-sm)' }}
          >
            °{unit}
          </motion.button>

          {/* Refresh */}
          <motion.button
            onClick={detectLocation}
            whileTap={{ scale: .93, rotate: 180 }}
            className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl transition-colors"
            style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text2)', boxShadow: 'var(--shadow-sm)' }}
          >
            <RefreshCw size={14} />
          </motion.button>
        </div>
      </header>

      {/* ── Hero Banner ── subtle weather tint */}
      <div
        className="transition-all duration-1000"
        style={{ background: `linear-gradient(180deg, ${theme.soft} 0%, var(--bg) 100%)` }}
      >
        <div className="max-w-5xl mx-auto px-4 pt-8 pb-4">
          <AnimatePresence mode="wait">
            {city && (
              <motion.div
                key={city}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3"
              >
                <div>
                  <h1 className="font-black text-2xl md:text-3xl tracking-tight" style={{ color: 'var(--text)' }}>
                    📍 {city}
                  </h1>
                  <p className="text-sm mt-1" style={{ color: 'var(--text2)' }}>{dateStr}</p>
                </div>
                <div
                  className="inline-flex flex-col items-center px-5 py-2.5 rounded-2xl"
                  style={{ background: 'var(--card)', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)' }}
                >
                  <span className="serif num font-bold text-xl tracking-tight" style={{ color: 'var(--text)' }}>{timeStr}</span>
                  <span className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text3)' }}>Local Time</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Main Content ── */}
      <main className="max-w-5xl mx-auto px-4 pb-16 space-y-4">

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-2xl px-5 py-4 flex items-center gap-3"
              style={{ background: '#fff5f5', border: '1px solid #fecaca' }}
            >
              <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
              <p className="text-sm" style={{ color: '#b91c1c' }}>{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading */}
        {loading && <SkeletonLoader />}

        {/* Content */}
        <AnimatePresence mode="wait">
          {!loading && data && (
            <motion.div
              key={city}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: .35 }}
              className="space-y-4"
            >
              <WeatherCard data={data} unit={unit} />
              <HourlyChart  data={data} unit={unit} theme={theme} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SunriseSunset data={data} />
                <WindCompass   data={data} theme={theme} />
              </div>

              {data.aqi && <AirQuality data={data} />}
              <ForecastCard data={data} unit={unit} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!loading && !data && !error && (
          <motion.div
            initial={{ opacity: 0, scale: .95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center py-24"
          >
            <div className="text-8xl mb-8 float select-none">🌤️</div>

            {/* Dictionary card */}
            <div className="card px-8 py-6 max-w-sm w-full text-left mb-8">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="serif font-bold text-3xl" style={{ color: 'var(--text)' }}>Zenit</span>
                <span className="text-sm italic" style={{ color: 'var(--text3)' }}>/ˈzɛnɪt/</span>
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text3)' }}>
                noun · astronomy
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
                The point in the sky directly above an observer.{' '}
                <span style={{ color: 'var(--text3)' }}>The highest point reached by a celestial body.</span>
              </p>
              <div className="mt-4 pt-4 text-sm italic" style={{ borderTop: '1px solid var(--border-soft)', color: 'var(--text3)' }}>
                "The sun reached its <em style={{ color: 'var(--text2)', fontStyle: 'normal', fontWeight: 600 }}>zenit</em>, blazing overhead."
              </div>
            </div>

            <p className="text-sm" style={{ color: 'var(--text2)' }}>
              Allow location access or search for a city above.
            </p>
          </motion.div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="text-center py-8 px-4" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="flex items-center justify-center gap-4 text-xs flex-wrap" style={{ color: 'var(--text3)' }}>
          <span className="serif">🌤️ Zenit — Weather at its peak</span>
          <span>·</span>
          <span>Powered by Open-Meteo</span>
          <span>·</span>
          <a
            href="https://github.com/onliraxter-rgb/weather-app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors hover:text-[var(--text2)]"
          >
            <Github size={11} /> GitHub
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
