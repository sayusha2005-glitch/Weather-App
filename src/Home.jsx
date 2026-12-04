
import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  const [unit, setUnit] = useState(
    () => localStorage.getItem("unit") || "metric"
  );

  // Save theme preference
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Save temperature preference
  useEffect(() => {
    localStorage.setItem("unit", unit);
  }, [unit]);

  // Fetch weather whenever city or unit changes
  useEffect(() => {
    let cancelled = false;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              q: city,
              appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
              units: unit,
            },
          }
        );

        if (!cancelled) {
          setWeather(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            "Unable to fetch weather information."
          );
          setWeather(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      cancelled = true;
    };
  }, [city, unit]);

  const handleUnitChange = () => {
    setUnit(unit === "metric" ? "imperial" : "metric");
  };

  return (
    <main className="weather-app">

      <header className="app-header">
        <h1>Weather Application</h1>

        <button
          className="theme-toggle"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </header>

      <section className="controls">
        <label htmlFor="city">Select City</label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="Kathmandu">Kathmandu</option>
          <option value="London">London</option>
          <option value="New York">New York</option>
          <option value="Tokyo">Tokyo</option>
          <option value="Sydney">Sydney</option>
        </select>

        <button
          className="unit-toggle"
          onClick={handleUnitChange}
        >
          {unit === "metric" ? "Switch to °F" : "Switch to °C"}
        </button>
      </section>

      {loading && (
        <p className="loading">Loading weather information...</p>
      )}

      {error && (
        <p className="error" role="alert">{error}</p>
      )}

      {weather && !loading && (
        <section className="weather-content">

          <div className="temperature-card">
            <h2>{weather.name}</h2>

            <p className="temperature">
              {weather.main.temp.toFixed(1)}
              {unit === "metric" ? " °C" : " °F"}
            </p>

            <p>{weather.weather[0].description}</p>
          </div>

          <div className="weather-details">
            <h2>Weather Information</h2>

            <p>
              <span>Humidity</span>
              {weather.main.humidity}%
            </p>

            <p>
              <span>Feels Like</span>
              {weather.main.feels_like.toFixed(1)}
              {unit === "metric" ? " °C" : " °F"}
            </p>

            <p>
              <span>Pressure</span>
              {weather.main.pressure} hPa
            </p>

            <p>
              <span>Wind Speed</span>
              {weather.wind.speed}
              {unit === "metric" ? " m/s" : " mph"}
            </p>

            <p>
              <span>Visibility</span>
              {weather.visibility / 1000} km
            </p>
          </div>

        </section>
      )}

    </main>
  );
}

export default Home;
