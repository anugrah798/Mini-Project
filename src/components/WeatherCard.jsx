import { useEffect, useState } from "react";
import { FaWind, FaTint } from "react-icons/fa";

function WeatherCard({ city, setWeatherType }) {
    const [weather, setWeather] = useState(null);

    const API_KEY = "be949fa1fc77daf641608e508cc6989f";

    useEffect(() => {
        if (city) {
            getWeather();
        }
    }, [city]);

    const getWeather = async () => {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found.");
            return;
        }

        setWeather(data);

        if (setWeatherType) {
            setWeatherType(data.weather[0].main);
        }
    };

    if (!weather) return null;

    let bgImage = "";

    if (weather.weather[0].main === "Clear") {
        bgImage =
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb";
    } else if (weather.weather[0].main === "Clouds") {
        bgImage =
            "https://images.unsplash.com/photo-1534088568595-a066f410bcda";
    } else if (weather.weather[0].main === "Rain") {
        bgImage =
            "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0";
    } else if (weather.weather[0].main === "Thunderstorm") {
        bgImage =
            "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28";
    } else {
        bgImage =
            "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b";
    }

    return (
        <div
            className="weather-card"
            style={{
                backgroundImage: `linear-gradient(
          rgba(0,0,0,0.35),
          rgba(0,0,0,0.45)
        ), url(${bgImage})`,
            }}
        >
            <h2>{weather.name}</h2>

            <h1>{Math.round(weather.main.temp)}°C</h1>

            <h3>{weather.weather[0].main}</h3>

            <p>
                <FaTint /> Humidity: {weather.main.humidity}%
            </p>

            <p>
                <FaWind /> Wind: {weather.wind.speed} km/h
            </p>
        </div>
    );
}

export default WeatherCard;