import { motion } from 'framer-motion';
import { getWeatherEmoji, formatTemp, formatDay } from '../utils/weatherUtils';

const ForecastCard = ({ forecast, unit, timezone }) => {
  if (!forecast || forecast.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="glass rounded-3xl p-6 shadow-2xl shadow-black/20"
    >
      <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-5">
        📅 7-Day Forecast
      </h3>

      <div className="space-y-2">
        {forecast.map((day, i) => {
          const emoji = getWeatherEmoji(day.weather[0].id);
          const high = formatTemp(day.main.temp_max, unit);
          const low = formatTemp(day.main.temp_min, unit);
          const dayName = i === 0 ? 'Today' : formatDay(day.dt, timezone);
          const pop = Math.round((day.pop || 0) * 100);

          // Temp bar relative width
          const allHighs = forecast.map(f => formatTemp(f.main.temp_max, unit));
          const allLows = forecast.map(f => formatTemp(f.main.temp_min, unit));
          const globalMax = Math.max(...allHighs);
          const globalMin = Math.min(...allLows);
          const range = globalMax - globalMin || 1;
          const barStart = ((low - globalMin) / range) * 100;
          const barWidth = ((high - low) / range) * 100;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="flex items-center gap-4 py-3 px-4 rounded-2xl hover:bg-white/5 transition-colors"
            >
              {/* Day */}
              <span className="text-white font-semibold w-14 flex-shrink-0 text-sm">{dayName}</span>

              {/* Icon */}
              <span className="text-2xl w-9 flex-shrink-0 text-center">{emoji}</span>

              {/* Description + Rain */}
              <div className="flex-1 min-w-0">
                <span className="text-white/50 text-xs capitalize truncate block">
                  {day.weather[0].description}
                  {pop > 0 && <span className="ml-1 text-blue-400">💧{pop}%</span>}
                </span>
                {/* Temperature Bar */}
                <div className="w-full bg-white/10 rounded-full h-1.5 mt-1.5 relative overflow-hidden">
                  <motion.div
                    className="absolute h-full rounded-full"
                    style={{
                      left: `${barStart}%`,
                      background: 'linear-gradient(90deg, #60a5fa, #fbbf24)',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${barWidth}%` }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Temps */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-white/40 text-sm number-display">{low}°</span>
                <span className="text-white font-bold text-sm number-display">{high}°</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ForecastCard;
