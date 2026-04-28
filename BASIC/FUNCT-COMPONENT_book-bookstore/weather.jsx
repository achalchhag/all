import { useState } from "react";
import "./App.css"; 

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "a90c971d9901ccd581cc9e3c8a7f6934";

  const getWeather = async () => {
    if (!city) {
      alert("Please enter city name");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h2 className="title">Weather App</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="input"
      />

      <button onClick={getWeather} className="btn">
        Get Weather
      </button>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="result">
          <p><b>City:</b> {weather.name}</p>
          <p><b>Temperature:</b> {weather.main.temp} °C</p>
          <p><b>Weather:</b> {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
