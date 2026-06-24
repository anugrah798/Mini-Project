import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import WeatherCard from "../components/WeatherCard";
import AISuggestion from "../components/AISuggestion";

function Home() {
    const [city, setCity] = useState("New York");
    const [searchCity, setSearchCity] = useState("New York");
    const [weatherType, setWeatherType] = useState("");

    const handleSearch = () => {
        if (city.trim() === "") {
            alert("Please enter a city name.");
            return;
        }

        setSearchCity(city);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className="home">

            <h1 className="main-title">
                🌤 Weather AI Dashboard
            </h1>

            <p className="subtitle">
                Live Weather Forecast & AI Suggestions
            </p>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Enter City Name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={handleKeyPress}
                />

                <button onClick={handleSearch}>
                    <FaSearch />
                </button>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <h2>🌡</h2>
                    <p>Temperature</p>
                </div>

                <div className="stat-card">
                    <h2>💧</h2>
                    <p>Humidity</p>
                </div>

                <div className="stat-card">
                    <h2>💨</h2>
                    <p>Wind Speed</p>
                </div>
            </div>

            <WeatherCard
                city={searchCity}
                setWeatherType={setWeatherType}
            />

            <AISuggestion weather={weatherType} />

            <footer className="footer">
                <h3>🌤 Weather AI Dashboard</h3>

                <p>Live Weather Forecast & AI Suggestions</p>

                <div className="footer-links">
                    <span>📍 GPS Weather Detection</span>
                    <span>📅 7-Day Forecast</span>
                    <span>🤖 AI Chatbot</span>
                </div>

                <p className="copyright">
                    © 2026 Weather AI | Mini Project
                </p>
            </footer>

        </div>
    );
}

export default Home;