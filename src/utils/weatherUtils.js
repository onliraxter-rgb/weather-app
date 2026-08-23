// WMO Weather Interpretation Codes (Open-Meteo)
const WMO_MAP = {
  0:  { label: 'Clear Sky',        emoji: { day: '☀️',  night: '🌙' } },
  1:  { label: 'Mainly Clear',     emoji: { day: '🌤️', night: '🌤️' } },
  2:  { label: 'Partly Cloudy',    emoji: { day: '⛅',  night: '⛅' } },
  3:  { label: 'Overcast',         emoji: { day: '☁️',  night: '☁️' } },
  45: { label: 'Foggy',            emoji: { day: '🌫️', night: '🌫️' } },
  48: { label: 'Icy Fog',          emoji: { day: '🌫️', night: '🌫️' } },
  51: { label: 'Light Drizzle',    emoji: { day: '🌦️', night: '🌦️' } },
  53: { label: 'Drizzle',          emoji: { day: '🌦️', night: '🌦️' } },
  55: { label: 'Heavy Drizzle',    emoji: { day: '🌧️', night: '🌧️' } },
  61: { label: 'Light Rain',       emoji: { day: '🌧️', night: '🌧️' } },
  63: { label: 'Rain',             emoji: { day: '🌧️', night: '🌧️' } },
  65: { label: 'Heavy Rain',       emoji: { day: '🌧️', night: '🌧️' } },
  71: { label: 'Light Snow',       emoji: { day: '❄️',  night: '❄️' } },
  73: { label: 'Snow',             emoji: { day: '❄️',  night: '❄️' } },
  75: { label: 'Heavy Snow',       emoji: { day: '❄️',  night: '❄️' } },
  77: { label: 'Snow Grains',      emoji: { day: '🌨️', night: '🌨️' } },
  80: { label: 'Rain Showers',     emoji: { day: '🌦️', night: '🌧️' } },
  81: { label: 'Rain Showers',     emoji: { day: '🌧️', night: '🌧️' } },
  82: { label: 'Heavy Showers',    emoji: { day: '🌧️', night: '🌧️' } },
  85: { label: 'Snow Showers',     emoji: { day: '🌨️', night: '🌨️' } },
  86: { label: 'Heavy Snow',       emoji: { day: '🌨️', night: '🌨️' } },
  95: { label: 'Thunderstorm',     emoji: { day: '⛈️', night: '⛈️' } },
  96: { label: 'Thunderstorm',     emoji: { day: '⛈️', night: '⛈️' } },
  99: { label: 'Thunderstorm',     emoji: { day: '⛈️', night: '⛈️' } },
};

export const getWMO = (code, isDay = true) => {
  const w = WMO_MAP[code] || WMO_MAP[0];
  return { label: w.label, emoji: isDay ? w.emoji.day : w.emoji.night };
};

// Accent color theme — used only for highlights on light bg
export const getTheme = (code, isDay = true) => {
  if (!isDay) return { accent: '#5b5ea6', soft: '#eef0fb', text: '#4345a0' };
  if (code === 0)   return { accent: '#d97706', soft: '#fefbf0', text: '#b45309' };
  if (code <= 3)    return { accent: '#0284c7', soft: '#f0f8ff', text: '#0369a1' };
  if (code <= 48)   return { accent: '#64748b', soft: '#f8fafc', text: '#475569' };
  if (code <= 67)   return { accent: '#2563eb', soft: '#eff6ff', text: '#1d4ed8' };
  if (code <= 77)   return { accent: '#0891b2', soft: '#ecfeff', text: '#0e7490' };
  if (code <= 82)   return { accent: '#2563eb', soft: '#eff6ff', text: '#1d4ed8' };
  if (code <= 86)   return { accent: '#0891b2', soft: '#ecfeff', text: '#0e7490' };
  return                   { accent: '#7c3aed', soft: '#faf5ff', text: '#6d28d9' };
};

export const formatTemp = (temp, unit) =>
  unit === 'F' ? Math.round((temp * 9 / 5) + 32) : Math.round(temp);

export const formatTime = (isoStr) => {
  const d = new Date(isoStr);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
};

export const formatHour = (isoStr) => {
  const d = new Date(isoStr);
  const h = d.getHours();
  return `${h % 12 || 12}${h >= 12 ? 'PM' : 'AM'}`;
};

export const formatDay = (isoStr) => {
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  return days[new Date(isoStr).getDay()];
};

export const getWindDir = (deg) => {
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const getUV = (uv) => {
  if (uv <= 2)  return { label: 'Low',       color: '#22c55e' };
  if (uv <= 5)  return { label: 'Moderate',  color: '#f59e0b' };
  if (uv <= 7)  return { label: 'High',      color: '#f97316' };
  if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
  return              { label: 'Extreme',   color: '#9333ea' };
};

// European AQI: 0-20 Good · 20-40 Fair · 40-60 Moderate · 60-80 Poor · 80+ Very Poor
export const getAQI = (val) => {
  const pct = Math.min(100, (val / 100) * 100);
  if (val <= 20) return { label: 'Good',      color: '#22c55e', pct };
  if (val <= 40) return { label: 'Fair',      color: '#84cc16', pct };
  if (val <= 60) return { label: 'Moderate',  color: '#f59e0b', pct };
  if (val <= 80) return { label: 'Poor',      color: '#f97316', pct };
  return               { label: 'Very Poor', color: '#ef4444', pct };
};

export const getVisLabel = (m) => {
  const km = m / 1000;
  if (km >= 10) return 'Excellent';
  if (km >= 5)  return 'Good';
  if (km >= 2)  return 'Moderate';
  return              'Poor';
};
