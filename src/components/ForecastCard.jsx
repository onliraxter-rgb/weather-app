import { motion } from 'framer-motion';
import { getWMO, formatTemp, formatDay } from '../utils/weatherUtils';

const ForecastCard = ({ data, unit }) => {
  if (!data?.daily) return null;
  const { time, weather_code, temperature_2m_max, temperature_2m_min, precipitation_probability_max } = data.daily;

  const allHighs = temperature_2m_max.map(t => formatTemp(t, unit));
  const allLows  = temperature_2m_min.map(t => formatTemp(t, unit));
  const gMax = Math.max(...allHighs);
  const gMin = Math.min(...allLows);
  const range = gMax - gMin || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .35, duration: .45 }}
      className="card p-6"
    >
      <h3 className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--text3)' }}>
        7-Day Forecast
      </h3>

      <div>
        {time.slice(0, 7).map((t, i) => {
          const { emoji, label } = getWMO(weather_code[i], true);
          const hi  = formatTemp(temperature_2m_max[i], unit);
          const lo  = formatTemp(temperature_2m_min[i], unit);
          const pop = precipitation_probability_max[i] || 0;
          const barStart = ((lo - gMin) / range) * 100;
          const barWidth = ((hi - lo)   / range) * 100;
          const dayName = i === 0 ? 'Today' : formatDay(t);

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: .05 + i * .05 }}
              className="flex items-center gap-3 py-3 rounded-xl px-2 transition-colors hover:bg-[var(--bg)]"
              style={{ borderBottom: i < 6 ? '1px solid var(--border-soft)' : 'none' }}
            >
              {/* Day */}
              <span className="w-12 text-sm font-semibold flex-shrink-0" style={{ color: 'var(--text)' }}>
                {dayName}
              </span>

              {/* Emoji */}
              <span className="text-2xl flex-shrink-0 w-8 text-center">{emoji}</span>

              {/* Condition + rain */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs truncate" style={{ color: 'var(--text3)' }}>{label}</span>
                  {pop > 0 && (
                    <span className="text-xs font-medium" style={{ color: '#3b82f6' }}>{pop}%💧</span>
                  )}
                </div>
                {/* Temp bar */}
                <div className="relative w-full h-1.5 rounded-full" style={{ background: 'var(--bg2)' }}>
                  <motion.div
                    className="absolute h-full rounded-full"
                    style={{ left: `${barStart}%`, background: `linear-gradient(90deg, #60a5fa, #d97706)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(barWidth, 4)}%` }}
                    transition={{ delay: .3 + i * .05, duration: .7, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Temps */}
              <div className="flex items-center gap-2 flex-shrink-0 num">
                <span className="text-sm" style={{ color: 'var(--text3)' }}>{lo}°</span>
                <span className="text-sm font-bold" style={{ color: 'var(--text)' }}>{hi}°</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ForecastCard;
