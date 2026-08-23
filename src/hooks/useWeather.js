import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const METEO = 'https://api.open-meteo.com/v1/forecast';
const AIR   = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const NOM   = 'https://nominatim.openstreetmap.org';

const CURRENT = [
  'temperature_2m','relative_humidity_2m','apparent_temperature',
  'is_day','precipitation','weather_code','cloud_cover',
  'wind_speed_10m','wind_direction_10m','wind_gusts_10m',
  'surface_pressure','visibility',
].join(',');

const HOURLY = [
  'temperature_2m','relative_humidity_2m','weather_code',
  'precipitation_probability','apparent_temperature',
].join(',');

const DAILY = [
  'weather_code','temperature_2m_max','temperature_2m_min',
  'sunrise','sunset','precipitation_sum',
  'precipitation_probability_max','wind_speed_10m_max','uv_index_max',
].join(',');

const useWeather = () => {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [city,    setCity]    = useState('');

  const fetchByCoords = useCallback(async (lat, lon, name = '') => {
    setLoading(true);
    setError(null);
    try {
      const [meteo, air] = await Promise.all([
        axios.get(METEO, {
          params: {
            latitude:        lat.toFixed(4),
            longitude:       lon.toFixed(4),
            current:         CURRENT,
            hourly:          HOURLY,
            daily:           DAILY,
            timezone:        'auto',
            forecast_days:   7,
            wind_speed_unit: 'kmh',
          },
        }),
        axios.get(AIR, {
          params: {
            latitude:  lat.toFixed(4),
            longitude: lon.toFixed(4),
            current:   'european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone',
          },
        }).catch(() => null),
      ]);

      // Reverse geocode if no name supplied
      let displayName = name;
      if (!displayName) {
        try {
          const rev = await axios.get(`${NOM}/reverse`, {
            params: { lat, lon, format: 'json' },
            headers: { 'Accept-Language': 'en-US,en' },
          });
          const a = rev.data.address || {};
          const place = a.city || a.town || a.village || a.county || a.state || 'Unknown';
          const cc    = a.country_code?.toUpperCase() || '';
          displayName = cc ? `${place}, ${cc}` : place;
        } catch {
          displayName = `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
        }
      }
      setCity(displayName);

      // Find current hour slice for hourly data
      const nowStr   = meteo.data.current.time;
      const times    = meteo.data.hourly.time;
      let   curIdx   = times.findIndex(t => t >= nowStr);
      if (curIdx < 0) curIdx = 0;
      const slice = (arr) => arr.slice(curIdx, curIdx + 25);

      setData({
        current: meteo.data.current,
        hourly: {
          time:                     slice(times),
          temperature_2m:           slice(meteo.data.hourly.temperature_2m),
          relative_humidity_2m:     slice(meteo.data.hourly.relative_humidity_2m),
          weather_code:             slice(meteo.data.hourly.weather_code),
          precipitation_probability:slice(meteo.data.hourly.precipitation_probability),
          apparent_temperature:     slice(meteo.data.hourly.apparent_temperature),
        },
        daily:   meteo.data.daily,
        aqi:     air?.data?.current ?? null,
        lat, lon,
      });
    } catch (err) {
      console.error(err);
      if (!navigator.onLine) {
        setError('No internet connection. Please check your network.');
      } else {
        setError('Could not load weather data. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const searchCity = useCallback(async (q) => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${NOM}/search`, {
        params: { q, format: 'json', limit: 1, addressdetails: 1 },
        headers: { 'Accept-Language': 'en-US,en' },
      });
      if (!res.data?.length) {
        setError(`"${q}" not found. Try a different city name.`);
        setLoading(false);
        return;
      }
      const p  = res.data[0];
      const a  = p.address || {};
      const cn = a.city || a.town || a.village || p.display_name.split(',')[0];
      const cc = a.country_code?.toUpperCase() || '';
      await fetchByCoords(parseFloat(p.lat), parseFloat(p.lon), cc ? `${cn}, ${cc}` : cn);
    } catch {
      setError('Search failed. Please try again.');
      setLoading(false);
    }
  }, [fetchByCoords]);

  const getSuggestions = useCallback(async (q) => {
    if (q.length < 2) return [];
    try {
      const res = await axios.get(`${NOM}/search`, {
        params: { q, format: 'json', limit: 7, addressdetails: 1 },
        headers: { 'Accept-Language': 'en-US,en' },
      });
      const seen = new Set();
      return res.data
        .filter(p => ['city','town','village','municipality','administrative'].includes(p.addresstype || p.type))
        .map(p => {
          const a     = p.address || {};
          const name  = a.city || a.town || a.village || p.display_name.split(',')[0];
          const state = a.state || '';
          const cc    = a.country_code?.toUpperCase() || '';
          const disp  = [name, state, cc].filter(Boolean).join(', ');
          if (seen.has(disp)) return null;
          seen.add(disp);
          return { display: disp, lat: parseFloat(p.lat), lon: parseFloat(p.lon) };
        })
        .filter(Boolean)
        .slice(0, 5);
    } catch {
      return [];
    }
  }, []);

  const detectLocation = useCallback(() => {
    const ipFallback = () =>
      axios.get('https://ipapi.co/json/')
        .then(r => fetchByCoords(r.data.latitude, r.data.longitude, `${r.data.city}, ${r.data.country_code}`))
        .catch(() => searchCity('Mumbai'));

    if (!navigator.geolocation) { ipFallback(); return; }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      pos => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
      ()  => ipFallback(),
      { timeout: 8000, enableHighAccuracy: false },
    );
  }, [fetchByCoords, searchCity]);

  useEffect(() => { detectLocation(); }, []);

  return { data, loading, error, city, searchCity, getSuggestions, detectLocation, fetchByCoords };
};

export default useWeather;
