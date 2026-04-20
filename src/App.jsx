import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState("");

  const API_KEY = "ccf1c31bd0f0ae9773c543c2c9dda26e";

  const getWeather = async () => {
    if (!city) {
      alert("Enter city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();

      if (data.cod === 200) {
        setTemp(data.main.temp);
      } else {
        alert("City not found");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <br /><br />

      <button onClick={getWeather}>Check</button>

      <h3>
        {temp !== ""
          ? `Temperature: ${temp} °C`
          : "Enter city to check weather"}
      </h3>
    </div>
  );
}

export default App;