import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getWMO, formatTemp, formatHour } from '../utils/weatherUtils';

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-3 py-2 text-sm shadow-xl">
      <p className="font-bold serif" style={{ color: 'var(--text)', fontSize: '1.1rem' }}>
        {formatTemp(payload[0].value, unit)}°{unit}
      </p>
      <p className="text-xs mt-0.5" style={{ color: 'var(--text3)' }}>{label}</p>
    </div>
  );
};

const HourlyChart = ({ data, unit, theme }) => {
  if (!data?.hourly) return null;
  const { time, temperature_2m, weather_code, relative_humidity_2m, precipitation_probability } = data.hourly;

  const chartData = time.slice(0, 8).map((t, i) => ({
    time: formatHour(t),
    temp: temperature_2m[i],
    code: weather_code[i],
    hum: relative_humidity_2m[i],
    pop: precipitation_probability[i],
  }));

  const temps = chartData.map(d => d.temp);
  const minT  = Math.min(...temps) - 2;
  const maxT  = Math.max(...temps) + 2;
  const accent = theme?.accent || '#d97706';

  const isDay = data.current.is_day === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .2, duration: .45 }}
      className="card p-6"
    >
      <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'var(--text3)' }}>
        24-Hour Forecast
      </h3>

      {/* Scrollable hour cards */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar">
        {time.slice(0, 12).map((t, i) => {
          const { emoji } = getWMO(weather_code[i], isDay);
          const temp = formatTemp(temperature_2m[i], unit);
          const isFirst = i === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .05 * i }}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 min-w-[68px] transition-colors"
              style={{
                background: isFirst ? 'var(--text)' : 'var(--bg)',
                border: `1px solid ${isFirst ? 'transparent' : 'var(--border-soft)'}`,
              }}
            >
              <span className="text-xs font-medium num" style={{ color: isFirst ? 'rgba(255,255,255,.6)' : 'var(--text3)' }}>
                {i === 0 ? 'Now' : formatHour(t)}
              </span>
              <span style={{ fontSize: '1.5rem' }}>{emoji}</span>
              <span className="text-sm font-bold num" style={{ color: isFirst ? '#fff' : 'var(--text)' }}>
                {temp}°
              </span>
              {precipitation_probability[i] > 0 && (
                <span className="text-[10px]" style={{ color: isFirst ? 'rgba(255,255,255,.5)' : '#3b82f6' }}>
                  {precipitation_probability[i]}%💧
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Area chart */}
      <div className="h-36">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={accent} stopOpacity={0.2} />
                <stop offset="95%" stopColor={accent} stopOpacity={0}   />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-soft)" />
            <XAxis dataKey="time" tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[minT, maxT]} tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false}
              tickFormatter={v => `${formatTemp(v, unit)}°`} />
            <Tooltip content={<CustomTooltip unit={unit} />} cursor={{ stroke: 'var(--border)', strokeWidth: 1 }} />
            <Area type="monotone" dataKey="temp" stroke={accent} strokeWidth={2.5} fill="url(#aGrad)"
              dot={{ fill: accent, r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: accent, stroke: 'var(--card)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default HourlyChart;
