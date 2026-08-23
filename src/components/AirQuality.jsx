import { motion } from 'framer-motion';
import { getAQIInfo } from '../utils/weatherUtils';

const pollutantInfo = {
  co: { label: 'CO', unit: 'μg/m³', desc: 'Carbon Monoxide' },
  no2: { label: 'NO₂', unit: 'μg/m³', desc: 'Nitrogen Dioxide' },
  o3: { label: 'O₃', unit: 'μg/m³', desc: 'Ozone' },
  pm2_5: { label: 'PM2.5', unit: 'μg/m³', desc: 'Fine Particles' },
  pm10: { label: 'PM10', unit: 'μg/m³', desc: 'Coarse Particles' },
  so2: { label: 'SO₂', unit: 'μg/m³', desc: 'Sulphur Dioxide' },
};

const AirQuality = ({ airQuality }) => {
  if (!airQuality) return null;

  const aqiVal = airQuality.main.aqi;
  const aqiInfo = getAQIInfo(aqiVal);
  const components = airQuality.components;

  const aqiPercent = ((aqiVal - 1) / 4) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="glass rounded-3xl p-6 shadow-2xl shadow-black/20"
    >
      <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-5">
        🌬️ Air Quality Index
      </h3>

      {/* AQI Score */}
      <div className="flex items-center gap-4 mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
          style={{ background: aqiInfo.bg, border: `2px solid ${aqiInfo.color}30` }}
        >
          <span className="font-black text-3xl number-display" style={{ color: aqiInfo.color }}>{aqiVal}</span>
          <span className="text-xs font-bold" style={{ color: aqiInfo.color }}>AQI</span>
        </motion.div>
        <div>
          <p className="font-bold text-xl" style={{ color: aqiInfo.color }}>{aqiInfo.label}</p>
          <p className="text-white/50 text-sm mt-1">
            {aqiVal === 1 && 'Air quality is excellent. Perfect for outdoor activities!'}
            {aqiVal === 2 && 'Air quality is acceptable for most people.'}
            {aqiVal === 3 && 'Sensitive groups may experience discomfort.'}
            {aqiVal === 4 && 'Everyone may experience health effects.'}
            {aqiVal === 5 && 'Health warnings — avoid outdoor activities.'}
          </p>
        </div>
      </div>

      {/* AQI Bar */}
      <div className="mb-6">
        <div className="h-3 rounded-full overflow-hidden mb-2"
          style={{ background: 'linear-gradient(90deg, #22c55e, #84cc16, #f59e0b, #f97316, #ef4444)' }}>
          <div className="relative h-full">
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"
              style={{ boxShadow: `0 0 8px ${aqiInfo.color}` }}
              initial={{ left: '0%' }}
              animate={{ left: `calc(${aqiPercent}% - 8px)` }}
              transition={{ delay: 0.7, duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
        <div className="flex justify-between text-white/30 text-xs">
          <span>Good</span><span>Fair</span><span>Moderate</span><span>Poor</span><span>Very Poor</span>
        </div>
      </div>

      {/* Pollutants */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {Object.entries(pollutantInfo).map(([key, info]) => {
          const val = components[key];
          if (val === undefined) return null;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="glass-dark rounded-2xl p-3"
            >
              <div className="text-white/50 text-xs mb-1">{info.desc}</div>
              <div className="text-white font-bold text-sm number-display">{val.toFixed(1)}</div>
              <div className="text-white/30 text-xs">{info.unit}</div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AirQuality;
