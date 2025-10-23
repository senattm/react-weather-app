import { useEffect, useState } from "react";
import "../styles.css";

export default function Weather() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);

  async function fetchWeatherData(param) {
    setLoading(true);
    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=e34b4c51d8c2b7bf48d5217fe52ff79e&units=metric`
      );
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${param}&appid=e34b4c51d8c2b7bf48d5217fe52ff79e&units=metric`
      );

      const weather = await weatherRes.json();
      const forecastData = await forecastRes.json();

      setWeatherData(weather);
      setForecast(forecastData.list.slice(0, 8)); // 8 saatlik
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeatherData("İstanbul");
  }, []);

  function handleSearch() {
    fetchWeatherData(search);
  }

  function getCurrentDate() {
    return new Date().toLocaleDateString("en-us", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <div className="weather-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter City Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        weatherData && (
          <>
            <h2 className="city-name">
              {weatherData.name}, <span>{weatherData.sys?.country}</span>
            </h2>
            <div className="date">{getCurrentDate()}</div>

            <div className="main-temp">
              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt="icon"
              />
              <p className="temp">{Math.round(weatherData.main.temp)}°</p>
              <p className="description">{weatherData.weather[0].description}</p>
            </div>

            <div className="weather-info">
              <div className="column">
                <p className="wind">{weatherData.wind.speed} m/s</p>
                <p>Wind Speed</p>
              </div>
              <div className="column">
                <p className="humidity">{weatherData.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>

            {forecast && (
              <>
                <h3 className="forecast-title">Hourly Forecast</h3>
                <div className="hourly">
                  {forecast.map((item, index) => (
                    <div key={index} className="hour-card">
                      <p className="time">
                        {new Date(item.dt_txt).getHours()}:00
                      </p>
                      <img
                        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                        alt="icon"
                      />
                      <p className="hour-temp">
                        {Math.round(item.main.temp)}°
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )
      )}
    </div>
  );
}
