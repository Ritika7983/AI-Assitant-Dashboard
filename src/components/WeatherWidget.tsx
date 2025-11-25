import React, { useState, useEffect } from 'react';
import { Cloud, Droplets, Wind, MapPin, RefreshCw } from 'lucide-react';
import { getWeather } from '../services/api';

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<any>(null);
  const [city, setCity] = useState('London');
  const [inputCity, setInputCity] = useState('London');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, [city]);

  const handleCityChange = (e: React.FormEvent) => {
    e.preventDefault();
    setCity(inputCity);
  };

  const getWeatherIcon = (icon: string) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  return (
    <div className="widget">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Cloud className="w-5 h-5 text-primary-600" />
          Weather
        </h2>
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <form onSubmit={handleCityChange} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            className="input flex-1 text-sm"
            placeholder="Enter city name"
          />
          <button type="submit" className="btn-primary text-sm">
            Search
          </button>
        </div>
      </form>

      {weather && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{weather.name}</span>
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                {Math.round(weather.main.temp)}°C
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {weather.weather[0].description}
              </div>
            </div>
            {weather.weather[0].icon && (
              <img
                src={getWeatherIcon(weather.weather[0].icon)}
                alt={weather.weather[0].main}
                className="w-20 h-20"
              />
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-primary-600" />
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Humidity</div>
                <div className="font-semibold">{weather.main.humidity}%</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-5 h-5 text-primary-600" />
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Wind</div>
                <div className="font-semibold">{weather.wind.speed} m/s</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;

