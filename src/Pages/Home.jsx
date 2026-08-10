import "./Home.css";
import axios from "axios";
import { useEffect, useState } from "react";
const apiKey = "d72be82170a13f9d077d53d7b6e1b18f";

const cityQueries = {
  Kathmandu: "Kathmandu,NP",
  London: "London,GB",
  Paris: "Paris,FR",
  Pokhara: "Pokhara,NP",
  Sarlahi: "Sarlahi,NP",
  Canada: "Ottawa,CA",
};

function Home({ theme }) {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState(
    localStorage.getItem("unit") || "metric"
  );

  useEffect(() => {
    async function fetchWeather() {
      try {
        setError(null);

        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              q: cityQueries[city] || city,
              appid: apiKey,
              units: "metric",
            },
          }
        );

        setWeather(response.data);
      } catch (err) {
        console.error("Weather fetch error:", err);
        setWeather(null);
        setError("Unable to load weather data. Please try again.");
      }
    }

    fetchWeather();
  }, [city]);

  const handleUnitChange = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  };

  const formatTemp = (temp) => {
    if (temp === undefined || temp === null) return "--";
    return Math.round(unit === "metric" ? temp : temp * 1.8 + 32);
  };

  const formatWind = (speed) => {
    if (speed === undefined || speed === null) return "--";
    return unit === "metric"
      ? speed.toFixed(1)
      : (speed * 2.23694).toFixed(1);
  };

  const weatherId = weather?.weather?.[0]?.id || 800;
  const iconCode = weather?.weather?.[0]?.icon;
  const isNight = iconCode?.endsWith("n");

  let weatherType = "clear";

  if (weatherId >= 200 && weatherId < 300) weatherType = "thunderstorm";
  else if (weatherId >= 300 && weatherId < 400) weatherType = "drizzle";
  else if (weatherId >= 500 && weatherId < 600) weatherType = "rain";
  else if (weatherId >= 600 && weatherId < 700) weatherType = "snow";
  else if (weatherId >= 700 && weatherId < 800) weatherType = "mist";
  else if (weatherId > 800) weatherType = "clouds";

  const weatherClass = `${weatherType} ${isNight ? "night" : "day"}`;

  return (
    <section
      id="home"
      className={`container ${weatherClass} ${
        theme === "light" ? "light-mode" : ""
      }`}
    >
      <div className="weather-background" aria-hidden="true">
        <span className="sun-glow" />
        <span className="cloud cloud-one" />
        <span className="cloud cloud-two" />
        <span className="rain-layer" />
      </div>

      <div className="weather-panel">
        <div className="weather-controls">
          <div className="page-heading">
            <p>LIVE WEATHER</p>
            <h1>The Daily Sky</h1>
          </div>

          <div className="control-actions">
            <div className="city-select">
              <label htmlFor="city">Location</label>

              <select
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option>Kathmandu</option>
                <option>London</option>
                <option>Paris</option>
                <option>Pokhara</option>
                <option>Sarlahi</option>
                <option>Canada</option>
              </select>
            </div>

            <button
              className="unit-btn"
              onClick={handleUnitChange}
              type="button"
            >
              °{unit === "metric" ? "C" : "F"}
            </button>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        {weather ? (
          <div className="weather-card">
            <section className="weather-main">
              <h2>{weather.name}</h2>
              <p className="country">Country: {weather.sys?.country}</p>

              <img
                className="icon"
                src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@4x.png`}
                alt={weather.weather?.[0]?.description || "Weather icon"}
              />

              <p className="temp">{formatTemp(weather.main?.temp)}°</p>

              <p className="condition">
                {weather.weather?.[0]?.description}
              </p>

              <p className="feels-like">
                Feels like {formatTemp(weather.main?.feels_like)}°
              </p>
            </section>

            <section className="details">
              <div className="box">
                <span>Humidity</span>
                <strong>{weather.main?.humidity}%</strong>
              </div>

              <div className="box">
                <span>Wind speed</span>
                <strong>
                  {formatWind(weather.wind?.speed)}{" "}
                  {unit === "metric" ? "m/s" : "mph"}
                </strong>
              </div>

              <div className="box">
                <span>Minimum</span>
                <strong>{formatTemp(weather.main?.temp_min)}°</strong>
              </div>

              <div className="box">
                <span>Maximum</span>
                <strong>{formatTemp(weather.main?.temp_max)}°</strong>
              </div>

              <div className="box">
                <span>Pressure</span>
                <strong>{weather.main?.pressure} hPa</strong>
              </div>

              <div className="box">
                <span>Cloudiness</span>
                <strong>{weather.clouds?.all}%</strong>
              </div>

              <div className="box">
                <span>Visibility</span>
                <strong>
                  {weather.visibility
                    ? `${(weather.visibility / 1000).toFixed(1)} km`
                    : "--"}
                </strong>
              </div>

              <div className="box">
                <span>Condition</span>
                <strong>{weather.weather?.[0]?.main}</strong>
              </div>
            </section>
          </div>
        ) : (
          !error && <p className="loading">Loading weather data...</p>
        )}
      </div>
    </section>
  );
}

export default Home;