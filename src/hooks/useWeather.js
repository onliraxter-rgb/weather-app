import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API_KEY, BASE_URL, GEO_URL } from '../utils/weatherUtils';

const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationName, setLocationName] = useState('');

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [currentRes, forecastRes, airRes] = await Promise.all([
        axios.get(`${BASE_URL}/weather`, {
          params: { lat, lon, appid: API_KEY, units: 'metric' }
        }),
        axios.get(`${BASE_URL}/forecast`, {
          params: { lat, lon, appid: API_KEY, units: 'metric', cnt: 40 }
        }),
        axios.get(`${BASE_URL}/air_pollution`, {
          params: { lat, lon, appid: API_KEY }
        })
      ]);

      setWeather(currentRes.data);
      setLocationName(`${currentRes.data.name}, ${currentRes.data.sys.country}`);

      // Process 5-day forecast — pick one entry per day (noon or closest)
      const list = forecastRes.data.list;
      const dailyMap = {};
      list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toDateString();
        if (!dailyMap[day]) {
          dailyMap[day] = { items: [] };
        }
        dailyMap[day].items.push(item);
      });

      const dailyForecasts = Object.values(dailyMap).slice(0, 7).map(dayData => {
        const items = dayData.items;
        const maxTemp = Math.max(...items.map(i => i.main.temp_max));
        const minTemp = Math.min(...items.map(i => i.main.temp_min));
        const noon = items.find(i => new Date(i.dt * 1000).getUTCHours() >= 11) || items[0];
        return {
          ...noon,
          main: { ...noon.main, temp_max: maxTemp, temp_min: minTemp }
        };
      });

      setForecast(dailyForecasts);
      setHourly(list.slice(0, 24)); // next 8 entries (24h)
      setAirQuality(airRes.data.list[0]);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        setError('Invalid API key. Please check your configuration.');
      } else if (err.response?.status === 404) {
        setError('Location not found. Try a different city name.');
      } else if (!navigator.onLine) {
        setError('No internet connection. Please check your network.');
      } else {
        setError('Failed to fetch weather data. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const searchCity = useCallback(async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const geoRes = await axios.get(`${GEO_URL}/direct`, {
        params: { q: cityName, limit: 1, appid: API_KEY }
      });
      if (!geoRes.data || geoRes.data.length === 0) {
        setError(`City "${cityName}" not found. Try a different name.`);
        setLoading(false);
        return;
      }
      const { lat, lon } = geoRes.data[0];
      await fetchWeatherByCoords(lat, lon);
    } catch (err) {
      console.error(err);
      setError('Could not find that city. Please try again.');
      setLoading(false);
    }
  }, [fetchWeatherByCoords]);

  const getSuggestions = useCallback(async (query) => {
    if (query.length < 2) return [];
    try {
      const res = await axios.get(`${GEO_URL}/direct`, {
        params: { q: query, limit: 5, appid: API_KEY }
      });
      return res.data.map(c => ({
        name: c.name,
        country: c.country,
        state: c.state,
        lat: c.lat,
        lon: c.lon,
        display: c.state ? `${c.name}, ${c.state}, ${c.country}` : `${c.name}, ${c.country}`
      }));
    } catch {
      return [];
    }
  }, []);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
      (err) => {
        setLoading(false);
        if (err.code === 1) {
          setError('Location access denied. Please search for a city manually.');
        } else {
          setError('Could not detect your location. Please search manually.');
        }
      },
      { timeout: 10000 }
    );
  }, [fetchWeatherByCoords]);

  // Load default city on mount
  useEffect(() => {
    detectLocation();
  }, []);

  return {
    weather,
    forecast,
    hourly,
    airQuality,
    loading,
    error,
    locationName,
    searchCity,
    getSuggestions,
    detectLocation,
    fetchWeatherByCoords,
  };
};

export default useWeather;
