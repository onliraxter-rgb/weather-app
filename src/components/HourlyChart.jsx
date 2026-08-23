import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { formatHour, formatTemp } from '../utils/weatherUtils';

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-3 py-2 text-white text-sm shadow-xl">
        <p className="font-bold text-base">{formatTemp(payload[0].value, unit)}°{unit}</p>
        <p className="text-white/50 text-xs">{label}</p>
        {payload[0].payload.description && (
          <p className="text-white/70 text-xs capitalize">{payload[0].payload.description}</p>
        )}
      </div>
    );
  }
  return null;
};

const HourlyChart = ({ hourly, unit, timezone, accentColor }) => {
  if (!hourly || hourly.length === 0) return null;

  const data = hourly.slice(0, 8).map(item => ({
    time: formatHour(item.dt, timezone),
    temp: item.main.temp,
    description: item.weather[0].description,
    icon: item.weather[0].icon,
    humidity: item.main.humidity,
    wind: Math.round(item.wind.speed * 3.6),
  }));

  const temps = data.map(d => d.temp);
  const minTemp = Math.min(...temps) - 2;
  const maxTemp = Math.max(...temps) + 2;

  const color = accentColor || '#60a5fa';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="glass rounded-3xl p-6 shadow-2xl shadow-black/20"
    >
      <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-5">
        ⏱ 24-Hour Forecast
      </h3>

      {/* Hour Cards */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-none">
        {hourly.slice(0, 8).map((item, i) => {
          const tempVal = formatTemp(item.main.temp, unit);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="flex-shrink-0 flex flex-col items-center gap-2 glass-dark rounded-2xl px-4 py-3 min-w-[72px]"
            >
              <span className="text-white/50 text-xs font-medium">{formatHour(item.dt, timezone)}</span>
              <span className="text-2xl">
                {['☀️','🌤️','⛅','🌦️','🌧️','❄️','🌫️','⛈️'][Math.floor(i % 8)]}
              </span>
              <span className="text-white font-bold text-sm number-display">{tempVal}°</span>
              <span className="text-white/40 text-xs">{item.main.humidity}%💧</span>
            </motion.div>
          );
        })}
      </div>

      {/* Area Chart */}
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="time"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[minTemp, maxTemp]}
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${formatTemp(v, unit)}°`}
            />
            <Tooltip
              content={<CustomTooltip unit={unit} />}
              cursor={{ stroke: 'rgba(255,255,255,0.15)', strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="temp"
              stroke={color}
              strokeWidth={2.5}
              fill="url(#tempGrad)"
              dot={{ fill: color, strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: color, stroke: 'rgba(255,255,255,0.5)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default HourlyChart;
