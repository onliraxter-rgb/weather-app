import { motion } from 'framer-motion';
import { Wind, Droplets, Eye, Gauge, Thermometer, Zap } from 'lucide-react';
import { getWMO, getTheme, formatTemp, getWindDir, getUV, getVisLabel } from '../utils/weatherUtils';

const WeatherCard = ({ data, unit }) => {
  if (!data) return null;
  const { current, daily } = data;
  const isDay  = current.is_day === 1;
  const { label, emoji } = getWMO(current.weather_code, isDay);
  const theme  = getTheme(current.weather_code, isDay);
  const uv     = getUV(daily.uv_index_max?.[0] ?? 0);
  const windDir = getWindDir(current.wind_direction_10m);
  const visLabel = getVisLabel(current.visibility ?? 10000);

  const stats = [
    { icon: <Droplets size={14}/>, label: 'Humidity',   value: `${current.relative_humidity_2m}%`,                color: '#3b82f6' },
    { icon: <Wind     size={14}/>, label: 'Wind',       value: `${Math.round(current.wind_speed_10m)} km/h`,      sub: windDir,   color: '#10b981' },
    { icon: <Eye      size={14}/>, label: 'Visibility', value: `${((current.visibility??10000)/1000).toFixed(0)} km`, sub: visLabel, color: '#8b5cf6' },
    { icon: <Gauge    size={14}/>, label: 'Pressure',   value: `${Math.round(current.surface_pressure)} hPa`,    color: '#f59e0b' },
    { icon: <Thermometer size={14}/>, label: 'Feels Like', value: `${formatTemp(current.apparent_temperature, unit)}°`, color: '#ef4444' },
    { icon: <Zap      size={14}/>, label: 'UV Index',   value: daily.uv_index_max?.[0]?.toFixed(0) ?? 'N/A',    sub: uv.label, color: uv.color },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .5, ease: 'easeOut' }}
      className="card p-6 md:p-8"
    >
      {/* Hero row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">

        {/* Left */}
        <div className="flex-1">
          {/* Condition badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ background: theme.soft, color: theme.text }}>
            {isDay ? '○ Day' : '● Night'} · {label}
          </div>

          {/* Big temp */}
          <div className="flex items-start leading-none mb-4">
            <span
              className="serif num"
              style={{ fontSize: 'clamp(5.5rem, 13vw, 8.5rem)', color: 'var(--text)', lineHeight: .85 }}
            >
              {formatTemp(current.temperature_2m, unit)}
            </span>
            <span className="serif mt-3 text-4xl" style={{ color: 'var(--text2)' }}>°{unit}</span>
          </div>

          {/* H / L + gusts */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-medium num" style={{ color: 'var(--text2)' }}>
              H {formatTemp(daily.temperature_2m_max[0], unit)}° &nbsp;·&nbsp; L {formatTemp(daily.temperature_2m_min[0], unit)}°
            </span>
            <span className="w-1 h-1 rounded-full" style={{ background: 'var(--border)' }} />
            <span className="text-sm" style={{ color: 'var(--text3)' }}>
              Gusts {Math.round(current.wind_gusts_10m)} km/h
            </span>
          </div>
        </div>

        {/* Right: floating emoji */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex-shrink-0 self-center sm:self-start"
          style={{
            fontSize: 'clamp(4.5rem, 11vw, 7rem)',
            lineHeight: 1,
            filter: `drop-shadow(0 6px 20px ${theme.accent}50)`,
          }}
        >
          {emoji}
        </motion.div>
      </div>

      {/* Divider */}
      <div className="h-px my-6" style={{ background: 'var(--border-soft)' }} />

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .08 + i * .06 }}
            className="stat-box p-4"
          >
            <div className="flex items-center gap-1.5 mb-2">
              <span style={{ color: s.color }}>{s.icon}</span>
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>
                {s.label}
              </span>
            </div>
            <div className="text-base font-bold num" style={{ color: 'var(--text)' }}>{s.value}</div>
            {s.sub && <div className="text-xs mt-0.5" style={{ color: 'var(--text3)' }}>{s.sub}</div>}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WeatherCard;
