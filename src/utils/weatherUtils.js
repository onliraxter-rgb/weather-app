// OpenWeatherMap API configuration
// Free tier: 1,000,000 calls/month
export const API_KEY = 'bd5e378503939ddaee76f12ad7a97608';
export const BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// Get weather condition theme
export const getWeatherTheme = (weatherId, isNight = false) => {
  if (isNight) {
    if (weatherId >= 200 && weatherId < 300) return { bg: 'bg-stormy', accent: '#f59e0b', glow: 'rgba(245,158,11,0.3)' };
    if (weatherId >= 300 && weatherId < 600) return { bg: 'bg-clear-night', accent: '#60a5fa', glow: 'rgba(96,165,250,0.3)' };
    if (weatherId >= 600 && weatherId < 700) return { bg: 'bg-snowy', accent: '#bfdbfe', glow: 'rgba(191,219,254,0.3)' };
    return { bg: 'bg-night', accent: '#818cf8', glow: 'rgba(129,140,248,0.3)' };
  }

  if (weatherId >= 200 && weatherId < 300) return { bg: 'bg-stormy', accent: '#f59e0b', glow: 'rgba(245,158,11,0.3)' };
  if (weatherId >= 300 && weatherId < 400) return { bg: 'bg-rainy', accent: '#93c5fd', glow: 'rgba(147,197,253,0.3)' };
  if (weatherId >= 500 && weatherId < 600) return { bg: 'bg-rainy', accent: '#60a5fa', glow: 'rgba(96,165,250,0.3)' };
  if (weatherId >= 600 && weatherId < 700) return { bg: 'bg-snowy', accent: '#bfdbfe', glow: 'rgba(191,219,254,0.4)' };
  if (weatherId >= 700 && weatherId < 800) return { bg: 'bg-foggy', accent: '#d1d5db', glow: 'rgba(209,213,219,0.3)' };
  if (weatherId === 800) return { bg: 'bg-sunny', accent: '#fbbf24', glow: 'rgba(251,191,36,0.4)' };
  if (weatherId > 800) return { bg: 'bg-cloudy', accent: '#93c5fd', glow: 'rgba(147,197,253,0.3)' };
  return { bg: 'bg-cloudy', accent: '#93c5fd', glow: 'rgba(147,197,253,0.3)' };
};

// Get weather emoji icon
export const getWeatherEmoji = (weatherId, isNight = false) => {
  if (weatherId >= 200 && weatherId < 300) return '⛈️';
  if (weatherId >= 300 && weatherId < 400) return '🌦️';
  if (weatherId >= 500 && weatherId < 600) {
    if (weatherId === 511) return '🌨️';
    return weatherId >= 502 ? '🌧️' : '🌦️';
  }
  if (weatherId >= 600 && weatherId < 700) return '❄️';
  if (weatherId >= 700 && weatherId < 800) {
    if (weatherId === 781) return '🌪️';
    return '🌫️';
  }
  if (weatherId === 800) return isNight ? '🌙' : '☀️';
  if (weatherId === 801) return isNight ? '🌤️' : '🌤️';
  if (weatherId === 802) return '⛅';
  if (weatherId > 802) return '☁️';
  return '🌡️';
};

// Format temperature
export const formatTemp = (temp, unit) => {
  if (unit === 'F') return Math.round((temp * 9/5) + 32);
  return Math.round(temp);
};

// Format time from unix timestamp
export const formatTime = (unix, timezone = 0) => {
  const date = new Date((unix + timezone) * 1000);
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h}:${minutes} ${ampm}`;
};

// Format hour for hourly chart
export const formatHour = (unix, timezone = 0) => {
  const date = new Date((unix + timezone) * 1000);
  const hours = date.getUTCHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h}${ampm}`;
};

// Format day name
export const formatDay = (unix, timezone = 0) => {
  const date = new Date((unix + timezone) * 1000);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getUTCDay()];
};

// Get AQI label and color
export const getAQIInfo = (aqi) => {
  const levels = [
    { label: 'Good', color: '#22c55e', bg: 'rgba(34,197,94,0.2)', width: '10%' },
    { label: 'Fair', color: '#84cc16', bg: 'rgba(132,204,22,0.2)', width: '30%' },
    { label: 'Moderate', color: '#f59e0b', bg: 'rgba(245,158,11,0.2)', width: '55%' },
    { label: 'Poor', color: '#f97316', bg: 'rgba(249,115,22,0.2)', width: '80%' },
    { label: 'Very Poor', color: '#ef4444', bg: 'rgba(239,68,68,0.2)', width: '100%' },
  ];
  return levels[Math.min(aqi - 1, 4)] || levels[0];
};

// Get wind direction arrow
export const getWindDirection = (degrees) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(degrees / 45) % 8];
};

// Get UV index label
export const getUVLabel = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#22c55e' };
  if (uv <= 5) return { label: 'Moderate', color: '#f59e0b' };
  if (uv <= 7) return { label: 'High', color: '#f97316' };
  if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#9333ea' };
};

// Check if it's night time at location
export const isNightTime = (dt, sunrise, sunset, timezone) => {
  const localDt = dt + timezone;
  const localSunrise = sunrise + timezone;
  const localSunset = sunset + timezone;
  return localDt < localSunrise || localDt > localSunset;
};

// Get visibility label
export const getVisibilityLabel = (meters) => {
  const km = meters / 1000;
  if (km >= 10) return 'Excellent';
  if (km >= 5) return 'Good';
  if (km >= 2) return 'Moderate';
  if (km >= 1) return 'Poor';
  return 'Very Poor';
};
