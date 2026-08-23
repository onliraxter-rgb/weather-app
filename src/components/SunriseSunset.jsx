import { motion } from 'framer-motion';
import { formatTime } from '../utils/weatherUtils';

const SunriseSunset = ({ data }) => {
  if (!data?.daily) return null;
  const { sunrise, sunset } = data.daily;
  if (!sunrise?.[0] || !sunset?.[0]) return null;

  const riseStr   = sunrise[0];
  const setStr    = sunset[0];
  const nowStr    = data.current.time;
  const riseTime  = new Date(riseStr);
  const setTime   = new Date(setStr);
  const nowTime   = new Date(nowStr);
  const isDay     = data.current.is_day === 1;
  const progress  = Math.max(0, Math.min(1, (nowTime - riseTime) / (setTime - riseTime)));

  // SVG arc geometry
  const W = 260, H = 120, pad = 24;
  const cx = W / 2, cy = H, r = (W - pad * 2) / 2;

  // Sun position on upper semicircle (left = sunrise, right = sunset)
  const angle = Math.PI - progress * Math.PI;
  const sunX  = cx + r * Math.cos(angle);
  const sunY  = cy - r * Math.sin(angle);

  const dayLength = Math.round((setTime - riseTime) / 60000);
  const dayH = Math.floor(dayLength / 60);
  const dayM = dayLength % 60;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .3, duration: .45 }}
      className="card p-6"
    >
      <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'var(--text3)' }}>
        Sunrise & Sunset
      </h3>

      <div className="flex flex-col items-center">
        <svg width={W} height={H + 10} viewBox={`0 0 ${W} ${H + 10}`} className="w-full max-w-[260px]">
          {/* Background arc */}
          <path
            d={`M ${pad} ${cy} A ${r} ${r} 0 0 1 ${W - pad} ${cy}`}
            fill="none" stroke="var(--border)" strokeWidth="2.5" strokeLinecap="round"
          />

          {/* Progress arc */}
          {isDay && (
            <motion.path
              d={`M ${pad} ${cy} A ${r} ${r} 0 0 1 ${W - pad} ${cy}`}
              fill="none"
              stroke="url(#sGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={`${Math.PI * r}`}
              initial={{ strokeDashoffset: Math.PI * r }}
              animate={{ strokeDashoffset: Math.PI * r * (1 - progress) }}
              transition={{ delay: .5, duration: 1.2, ease: 'easeOut' }}
            />
          )}
          <defs>
            <linearGradient id="sGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#f97316" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          {/* Sun */}
          {isDay && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>
              <circle cx={sunX} cy={sunY} r={13} fill="#fef9c3" />
              <circle cx={sunX} cy={sunY} r={7}  fill="#fbbf24" />
              <circle cx={sunX} cy={sunY} r={4}  fill="#fef08a" />
            </motion.g>
          )}

          {/* Horizon line */}
          <line x1={pad - 6} y1={cy} x2={W - pad + 6} y2={cy}
            stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Endpoint dots */}
          <circle cx={pad}      cy={cy} r="4" fill="#f97316" />
          <circle cx={W - pad}  cy={cy} r="4" fill="#818cf8" />
        </svg>

        {/* Times row */}
        <div className="w-full flex justify-between items-end mt-4 px-1">
          <div>
            <div className="text-2xl mb-0.5">🌅</div>
            <div className="font-bold text-sm num" style={{ color: 'var(--text)' }}>{formatTime(riseStr)}</div>
            <div className="text-xs" style={{ color: 'var(--text3)' }}>Sunrise</div>
          </div>

          <div className="text-center">
            <div className="text-xs mb-1" style={{ color: 'var(--text3)' }}>{isDay ? 'Daylight' : 'Night'}</div>
            {isDay
              ? <div className="font-bold num" style={{ color: 'var(--text)' }}>{dayH}h {dayM}m</div>
              : <div className="text-xl">🌙</div>
            }
            {isDay && (
              <div className="text-xs mt-0.5" style={{ color: 'var(--text3)' }}>{Math.round(progress * 100)}% done</div>
            )}
          </div>

          <div className="text-right">
            <div className="text-2xl mb-0.5">🌇</div>
            <div className="font-bold text-sm num" style={{ color: 'var(--text)' }}>{formatTime(setStr)}</div>
            <div className="text-xs" style={{ color: 'var(--text3)' }}>Sunset</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SunriseSunset;
