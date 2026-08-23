import { motion } from 'framer-motion';
import { getAQI } from '../utils/weatherUtils';

const POLLUTANTS = [
  { key: 'pm2_5',          label: 'PM2.5',  desc: 'Fine Particles',       unit: 'μg/m³' },
  { key: 'pm10',           label: 'PM10',   desc: 'Coarse Particles',     unit: 'μg/m³' },
  { key: 'ozone',          label: 'O₃',     desc: 'Ozone',               unit: 'μg/m³' },
  { key: 'nitrogen_dioxide',label: 'NO₂',   desc: 'Nitrogen Dioxide',    unit: 'μg/m³' },
  { key: 'sulphur_dioxide', label: 'SO₂',   desc: 'Sulphur Dioxide',     unit: 'μg/m³' },
  { key: 'carbon_monoxide', label: 'CO',    desc: 'Carbon Monoxide',     unit: 'μg/m³' },
];

const MESSAGES = [
  'Great air — perfect for a walk outside.',
  'Acceptable air for most people.',
  'Sensitive groups may experience discomfort.',
  'Health effects for everyone — limit exposure.',
  'Avoid outdoor activities — stay inside.',
];

const AirQuality = ({ data }) => {
  const aqi = data?.aqi;
  if (!aqi) return null;

  const val    = aqi.european_aqi || 0;
  const info   = getAQI(val);
  const msgIdx = val <= 20 ? 0 : val <= 40 ? 1 : val <= 60 ? 2 : val <= 80 ? 3 : 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .4, duration: .45 }}
      className="card p-6"
    >
      <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'var(--text3)' }}>
        Air Quality
      </h3>

      <div className="flex items-center gap-5 mb-6">
        {/* Score bubble */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: .5, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
          style={{ background: `${info.color}15`, border: `2px solid ${info.color}30` }}
        >
          <span className="serif num font-bold text-3xl" style={{ color: info.color }}>{val}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: info.color }}>AQI</span>
        </motion.div>

        <div>
          <p className="text-xl font-bold mb-1" style={{ color: info.color }}>{info.label}</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>{MESSAGES[msgIdx]}</p>
        </div>
      </div>

      {/* Gradient bar */}
      <div className="mb-1.5">
        <div className="h-2.5 rounded-full overflow-hidden relative mb-2"
          style={{ background: 'linear-gradient(90deg,#22c55e,#84cc16,#f59e0b,#f97316,#ef4444)' }}>
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-md ring-2"
            style={{ ringColor: info.color }}
            initial={{ left: '0%' }}
            animate={{ left: `calc(${Math.min(info.pct, 96)}% - 8px)` }}
            transition={{ delay: .6, duration: 1, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-medium uppercase tracking-wide" style={{ color: 'var(--text3)' }}>
          <span>Good</span><span>Fair</span><span>Moderate</span><span>Poor</span><span>Very Poor</span>
        </div>
      </div>

      {/* Pollutants */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-5">
        {POLLUTANTS.map(p => {
          const v = aqi[p.key];
          if (v === undefined || v === null) return null;
          return (
            <div key={p.key} className="stat-box p-3">
              <div className="text-[10px] mb-1" style={{ color: 'var(--text3)' }}>{p.desc}</div>
              <div className="font-bold text-sm num" style={{ color: 'var(--text)' }}>{v.toFixed(1)}</div>
              <div className="text-[10px]" style={{ color: 'var(--text3)' }}>{p.unit}</div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AirQuality;
