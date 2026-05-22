import { useState } from "react";
import "./App.css";

const API_KEY = process.env.REACT_APP_API_KEY;

export default function App() {
  const [city, setCity]       = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found.");
        }
        throw new Error("Something went wrong. Please try again.");
      }

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="container">
        <h1 className="title">Weather App</h1>
        <p className="subtitle">Search the current weather of any city</p>

        <div className="search-bar">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name (e.g. Manila)"
            className="input"
          />
          <button onClick={handleSearch} className="button">
            Search
          </button>
        </div>

        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2 className="weather-city">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="weather-temp">{Math.round(weather.main.temp)}°C</p>
            <p className="weather-condition">{weather.weather[0].main}</p>
          </div>
        )}
      </div>
    </div>
  );
}