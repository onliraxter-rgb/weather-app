import { motion } from 'framer-motion';
import { getWindDir } from '../utils/weatherUtils';

const BEAUFORT = ['Calm','Light Air','Light Breeze','Gentle Breeze','Moderate','Fresh Breeze',
  'Strong Breeze','Near Gale','Gale','Severe Gale','Storm','Violent Storm','Hurricane'];

const WindCompass = ({ data, theme }) => {
  if (!data?.current) return null;
  const { wind_speed_10m, wind_direction_10m, wind_gusts_10m } = data.current;
  const kmh    = Math.round(wind_speed_10m);
  const dir    = getWindDir(wind_direction_10m);
  const bft    = Math.min(12, Math.round(Math.pow(wind_speed_10m / 3.6 / 0.836, 2/3)));
  const accent = theme?.accent || '#d97706';

  const CARDS = ['N','NE','E','SE','S','SW','W','NW'];
  const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .3, duration: .45 }}
      className="card p-6"
    >
      <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'var(--text3)' }}>
        Wind Compass
      </h3>

      <div className="flex items-center gap-5">
        {/* Compass SVG */}
        <div className="flex-shrink-0">
          <svg width={140} height={140} viewBox="0 0 140 140">
            {/* Outer ring */}
            <circle cx={70} cy={70} r={65} fill="var(--bg)" stroke="var(--border)" strokeWidth={1.5} />
            <circle cx={70} cy={70} r={50} fill="none"       stroke="var(--border-soft)" strokeWidth={1} />

            {/* Cardinal ticks */}
            {Array.from({length:36}).map((_,i) => {
              const a = (i*10 - 90) * (Math.PI/180);
              const inner = i%9===0 ? 58 : i%3===0 ? 60 : 62;
              return (
                <line key={i}
                  x1={70+inner*Math.cos(a)} y1={70+inner*Math.sin(a)}
                  x2={70+64  *Math.cos(a)} y2={70+64  *Math.sin(a)}
                  stroke="var(--border)" strokeWidth={i%9===0 ? 2 : 1} />
              );
            })}

            {/* Cardinal labels */}
            {CARDS.map((c, i) => {
              const a  = (ANGLES[i] - 90) * (Math.PI/180);
              const lr = 52;
              const isMain = i % 2 === 0;
              return (
                <text key={c}
                  x={70 + lr*Math.cos(a)} y={70 + lr*Math.sin(a)}
                  textAnchor="middle" dominantBaseline="middle"
                  fill={isMain ? 'var(--text2)' : 'var(--text3)'}
                  fontSize={isMain ? 11 : 8} fontWeight={isMain ? 700 : 400}
                  fontFamily="Inter,sans-serif"
                >{c}</text>
              );
            })}

            {/* Center glow */}
            <circle cx={70} cy={70} r={18} fill={`${accent}12`} />
            <circle cx={70} cy={70} r={4.5} fill={accent} />

            {/* Animated needle */}
            <motion.g
              animate={{ rotate: wind_direction_10m }}
              style={{ transformOrigin: '70px 70px' }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: .4 }}
            >
              <polygon points="70,28 66,70 70,64 74,70" fill={accent} opacity={.9} />
              <polygon points="70,112 66,70 70,76 74,70" fill="var(--border)" opacity={.6} />
            </motion.g>
          </svg>
        </div>

        {/* Info */}
        <div className="flex-1 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text3)' }}>Speed</div>
            <div className="flex items-end gap-1.5">
              <span className="serif num font-bold" style={{ fontSize: '2.8rem', color: 'var(--text)', lineHeight: 1 }}>{kmh}</span>
              <span className="text-sm mb-1" style={{ color: 'var(--text2)' }}>km/h</span>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text3)' }}>Direction</div>
            <div className="font-bold" style={{ color: 'var(--text)' }}>{dir} ({wind_direction_10m}°)</div>
          </div>
          <div className="stat-box px-3 py-2.5">
            <div className="text-xs mb-0.5" style={{ color: 'var(--text3)' }}>Gusts · Beaufort {bft}</div>
            <div className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
              {Math.round(wind_gusts_10m)} km/h · {BEAUFORT[bft]}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WindCompass;
