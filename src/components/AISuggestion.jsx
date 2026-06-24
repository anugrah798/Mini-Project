function AISuggestion({ weather }) {
    let suggestion = "";
    let emoji = "";

    if (weather === "Clear") {
        emoji = "☀️";
        suggestion =
            "Wear light cotton clothes and sunglasses. Stay hydrated.";
    }
    else if (weather === "Clouds") {
        emoji = "☁️";
        suggestion =
            "Carry a light jacket. The weather is pleasant.";
    }
    else if (weather === "Rain") {
        emoji = "🌧️";
        suggestion =
            "Carry an umbrella and wear waterproof footwear.";
    }
    else if (weather === "Thunderstorm") {
        emoji = "⛈️";
        suggestion =
            "Stay indoors and avoid outdoor activities.";
    }
    else if (weather === "Snow") {
        emoji = "❄️";
        suggestion =
            "Wear warm clothes, gloves and a jacket.";
    }
    else if (weather === "Mist") {
        emoji = "🌫️";
        suggestion =
            "Drive carefully because visibility may be low.";
    }
    else if (weather === "Haze") {
        emoji = "😷";
        suggestion =
            "Consider wearing a mask if air quality is poor.";
    }
    else {
        emoji = "😊";
        suggestion =
            "Have a great day and enjoy the weather.";
    }

    return (
        <div className="ai-box">
            <h2>
                🤖 AI Suggestion
            </h2>

            <h1>{emoji}</h1>

            <p>{suggestion}</p>
        </div>
    );
}

export default AISuggestion;