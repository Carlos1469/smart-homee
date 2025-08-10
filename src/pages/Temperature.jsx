import React, { useState } from "react";
import "./Temperature.css";

function Temperature() {
  const [temperature, setTemperature] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTemperature = async () => {
    setLoading(true);
    setError(null);
    setTemperature(null);

    try {
      const url = "https://carlosssssss.pythonanywhere.com/temperature";
      console.log("Fetching from:", url);

      const response = await fetch(url);

      console.log("HTTP status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const textData = await response.text(); // ambil raw text dulu
      console.log("Raw response:", textData);

      let data;
      try {
        data = JSON.parse(textData);
      } catch (jsonErr) {
        throw new Error("Invalid JSON format");
      }

      if (data && typeof data.temperature !== "undefined") {
        setTemperature(data.temperature);
      } else {
        throw new Error("Data tidak memiliki field 'temperature'");
      }
    } catch (err) {
      console.error("Error fetching temperature:", err);
      setError(`Gagal mengambil suhu: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="temperature-container">
      <div className="temperature-card">
        <h2>Current Room Temperature</h2>
        <button onClick={fetchTemperature} className="fetch-btn" disabled={loading}>
          {loading ? "Loading..." : "Fetch Temperature"}
        </button>

        {error && <p className="error-message">{error}</p>}
        {temperature !== null && !error && (
          <p className="temperature-value">{temperature}°C</p>
        )}
      </div>
    </div>
  );
}

export default Temperature;
