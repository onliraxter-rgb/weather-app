import { motion } from 'framer-motion';
import { Wind, Droplets, Eye, Gauge, Thermometer, Navigation } from 'lucide-react';
import {
  getWeatherEmoji,
  formatTemp,
  formatTime,
  isNightTime,
  getWindDirection,
  getUVLabel,
  getVisibilityLabel
} from '../utils/weatherUtils';

const WeatherCard = ({ weather, unit, theme }) => {
  if (!weather) return null;

  const { main, wind, weather: conditions, sys, visibility, timezone, dt } = weather;
  const condition = conditions[0];
  const night = isNightTime(dt, sys.sunrise, sys.sunset, timezone);
  const emoji = getWeatherEmoji(condition.id, night);
  const uvInfo = getUVLabel(weather.uvi || 0);
  const windDir = getWindDirection(wind.deg);
  const visLabel = getVisibilityLabel(visibility);

  const stats = [
    { icon: <Droplets size={16} />, label: 'Humidity', value: `${main.humidity}%`, color: '#60a5fa' },
    { icon: <Wind size={16} />, label: 'Wind', value: `${Math.round(wind.speed * 3.6)} km/h ${windDir}`, color: '#34d399' },
    { icon: <Eye size={16} />, label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km`, sub: visLabel, color: '#a78bfa' },
    { icon: <Gauge size={16} />, label: 'Pressure', value: `${main.pressure} hPa`, color: '#fb923c' },
    { icon: <Thermometer size={16} />, label: 'Feels Like', value: `${formatTemp(main.feels_like, unit)}°${unit}`, color: '#f472b6' },
    { icon: <Navigation size={16} />, label: 'UV Index', value: weather.uvi !== undefined ? `${weather.uvi}` : 'N/A', sub: weather.uvi !== undefined ? uvInfo.label : '', color: uvInfo.color },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/30"
    >
      {/* Main Weather Display */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
        {/* Left: Temp + Condition */}
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-sm font-medium uppercase tracking-widest mb-1"
          >
            {night ? '🌙 Night' : '☀️ Day'} • {condition.description.charAt(0).toUpperCase() + condition.description.slice(1)}
          </motion.p>

          <motion.div
            key={`${formatTemp(main.temp, unit)}-${unit}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-start gap-2"
          >
            <span className="number-display font-black text-white leading-none"
              style={{ fontSize: 'clamp(5rem, 15vw, 9rem)' }}>
              {formatTemp(main.temp, unit)}
            </span>
            <span className="text-white/70 font-bold mt-4" style={{ fontSize: '2.5rem' }}>°{unit}</span>
          </motion.div>

          <div className="flex items-center gap-4 mt-2 flex-wrap">
            <span className="text-white/70 text-sm font-medium">
              H: {formatTemp(main.temp_max, unit)}° &nbsp;L: {formatTemp(main.temp_min, unit)}°
            </span>
            <span className="w-1 h-1 bg-white/30 rounded-full" />
            <span className="text-white/70 text-sm font-medium">
              🌅 {formatTime(sys.sunrise, timezone)} &nbsp; 🌇 {formatTime(sys.sunset, timezone)}
            </span>
          </div>
        </div>

        {/* Right: Emoji Icon */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-center"
          >
            <div style={{ fontSize: 'clamp(4rem, 12vw, 7rem)', lineHeight: 1, filter: `drop-shadow(0 0 30px ${theme?.glow || 'rgba(255,255,255,0.3)'})` }}>
              {emoji}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
            className="glass-dark rounded-2xl p-4 card-hover cursor-default"
          >
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: stat.color }}>{stat.icon}</span>
              <span className="text-white/50 text-xs font-medium uppercase tracking-wide">{stat.label}</span>
            </div>
            <div className="text-white font-bold text-lg number-display">{stat.value}</div>
            {stat.sub && <div className="text-white/40 text-xs mt-0.5">{stat.sub}</div>}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WeatherCard;
