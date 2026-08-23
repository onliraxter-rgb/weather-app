import { motion } from 'framer-motion';
import { formatTime } from '../utils/weatherUtils';

const SunriseSunset = ({ sunrise, sunset, dt, timezone }) => {
  if (!sunrise || !sunset) return null;

  const sunriseTime = formatTime(sunrise, timezone);
  const sunsetTime = formatTime(sunset, timezone);

  // Calculate sun position (0-1 arc)
  const currentDt = dt + timezone;
  const sunriseDt = sunrise + timezone;
  const sunsetDt = sunset + timezone;
  const progress = Math.max(0, Math.min(1, (currentDt - sunriseDt) / (sunsetDt - sunriseDt)));
  const isDay = currentDt >= sunriseDt && currentDt <= sunsetDt;

  // Arc path - semi-circle: from left (sunrise) to right (sunset)
  const W = 280, H = 130, pad = 20;
  const cx = W / 2, cy = H - 10, r = (W - 2 * pad) / 2;

  // Sun position along arc
  const angle = Math.PI - progress * Math.PI; // pi to 0 (left to right on upper semi-circle)
  const sunX = cx + r * Math.cos(angle);
  const sunY = cy - r * Math.sin(angle);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.5 }}
      className="glass rounded-3xl p-6 shadow-2xl shadow-black/20"
    >
      <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-5">
        🌅 Sunrise & Sunset
      </h3>

      <div className="flex flex-col items-center">
        {/* SVG Arc */}
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xs">
          {/* Background arc */}
          <path
            d={`M ${pad} ${cy} A ${r} ${r} 0 0 1 ${W - pad} ${cy}`}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Progress arc */}
          {isDay && (
            <motion.path
              d={`M ${pad} ${cy} A ${r} ${r} 0 0 1 ${W - pad} ${cy}`}
              fill="none"
              stroke="url(#sunGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${Math.PI * r}`}
              strokeDashoffset={`${Math.PI * r * (1 - progress)}`}
              initial={{ strokeDashoffset: Math.PI * r }}
              animate={{ strokeDashoffset: Math.PI * r * (1 - progress) }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            />
          )}
          <defs>
            <linearGradient id="sunGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>

          {/* Sun dot */}
          {isDay && (
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              {/* Glow */}
              <circle cx={sunX} cy={sunY} r="12" fill="rgba(251,191,36,0.2)" />
              <circle cx={sunX} cy={sunY} r="7" fill="#fbbf24" />
              <circle cx={sunX} cy={sunY} r="4" fill="#fef08a" />
            </motion.g>
          )}

          {/* Horizon line */}
          <line x1={pad} y1={cy} x2={W - pad} y2={cy} stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Sunrise dot */}
          <circle cx={pad} cy={cy} r="5" fill="#f97316" />
          {/* Sunset dot */}
          <circle cx={W - pad} cy={cy} r="5" fill="#818cf8" />
        </svg>

        {/* Times */}
        <div className="flex justify-between w-full mt-3 px-2">
          <div className="text-center">
            <div className="text-2xl mb-1">🌅</div>
            <div className="text-white font-bold text-sm">{sunriseTime}</div>
            <div className="text-white/40 text-xs">Sunrise</div>
          </div>
          <div className="text-center">
            {isDay ? (
              <>
                <div className="text-white/60 text-xs mb-1">Day Progress</div>
                <div className="text-white font-bold text-lg number-display">{Math.round(progress * 100)}%</div>
              </>
            ) : (
              <>
                <div className="text-white/60 text-xs mb-1">Current</div>
                <div className="text-white font-bold text-sm">🌙 Night</div>
              </>
            )}
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">🌇</div>
            <div className="text-white font-bold text-sm">{sunsetTime}</div>
            <div className="text-white/40 text-xs">Sunset</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SunriseSunset;
