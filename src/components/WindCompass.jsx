import { motion } from 'framer-motion';
import { getWindDirection } from '../utils/weatherUtils';

const WindCompass = ({ windSpeed, windDeg, accentColor }) => {
  if (windSpeed === undefined || windDeg === undefined) return null;

  const windDir = getWindDirection(windDeg);
  const beaufort = Math.min(12, Math.round(Math.pow(windSpeed / 0.836, 2/3)));
  const kmh = Math.round(windSpeed * 3.6);

  const beaufortDesc = [
    'Calm', 'Light Air', 'Light Breeze', 'Gentle Breeze',
    'Moderate Breeze', 'Fresh Breeze', 'Strong Breeze', 'Near Gale',
    'Gale', 'Severe Gale', 'Storm', 'Violent Storm', 'Hurricane'
  ][beaufort];

  const color = accentColor || '#60a5fa';

  // Cardinal directions
  const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const cardinalAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="glass rounded-3xl p-6 shadow-2xl shadow-black/20"
    >
      <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-5">
        🧭 Wind Compass
      </h3>

      <div className="flex items-center gap-6">
        {/* Compass SVG */}
        <div className="flex-shrink-0">
          <svg width="140" height="140" viewBox="0 0 140 140">
            {/* Outer ring */}
            <circle cx="70" cy="70" r="65" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
            <circle cx="70" cy="70" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

            {/* Cardinal labels */}
            {cardinals.map((dir, i) => {
              const angle = (cardinalAngles[i] - 90) * (Math.PI / 180);
              const labelR = 56;
              const x = 70 + labelR * Math.cos(angle);
              const y = 70 + labelR * Math.sin(angle);
              const isMain = i % 2 === 0;
              return (
                <text
                  key={dir}
                  x={x} y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isMain ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.35)'}
                  fontSize={isMain ? 11 : 8}
                  fontWeight={isMain ? 700 : 400}
                >
                  {dir}
                </text>
              );
            })}

            {/* Tick marks */}
            {Array.from({ length: 36 }).map((_, i) => {
              const angle = (i * 10 - 90) * (Math.PI / 180);
              const inner = i % 9 === 0 ? 60 : i % 3 === 0 ? 62 : 63.5;
              const outer = 66;
              return (
                <line
                  key={i}
                  x1={70 + inner * Math.cos(angle)} y1={70 + inner * Math.sin(angle)}
                  x2={70 + outer * Math.cos(angle)} y2={70 + outer * Math.sin(angle)}
                  stroke="rgba(255,255,255,0.2)" strokeWidth={i % 9 === 0 ? 2 : 1}
                />
              );
            })}

            {/* Center glow */}
            <circle cx="70" cy="70" r="20" fill={`${color}15`} />
            <circle cx="70" cy="70" r="4" fill={color} />

            {/* Animated compass needle (arrow) */}
            <motion.g
              animate={{ rotate: windDeg }}
              style={{ transformOrigin: '70px 70px' }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            >
              {/* North arrow (red tip) */}
              <polygon
                points="70,28 65,70 70,65 75,70"
                fill={color}
                opacity="0.9"
              />
              {/* South arrow */}
              <polygon
                points="70,112 65,70 70,75 75,70"
                fill="rgba(255,255,255,0.3)"
                opacity="0.7"
              />
            </motion.g>
          </svg>
        </div>

        {/* Wind Info */}
        <div className="flex-1">
          <div className="mb-4">
            <div className="text-white/50 text-xs mb-1">Speed</div>
            <div className="text-white font-black text-4xl number-display">{kmh}</div>
            <div className="text-white/50 text-sm">km/h</div>
          </div>
          <div className="mb-3">
            <div className="text-white/50 text-xs mb-1">Direction</div>
            <div className="text-white font-bold text-lg">{windDir} ({windDeg}°)</div>
          </div>
          <div className="glass-dark rounded-xl px-3 py-2">
            <div className="text-white/50 text-xs">Beaufort Scale</div>
            <div className="text-white font-bold text-sm">{beaufort} — {beaufortDesc}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WindCompass;
