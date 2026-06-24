function About() {
    return (
        <div className="about-page">

            <h1>Weather AI Dashboard</h1>

            <div className="dashboard-grid">

                <div className="dashboard-card">
                    <h2>🌡 Temperature</h2>
                    <p>Real-time weather updates.</p>
                </div>

                <div className="dashboard-card">
                    <h2>💧 Humidity</h2>
                    <p>Humidity information.</p>
                </div>

                <div className="dashboard-card">
                    <h2>💨 Wind Speed</h2>
                    <p>Live wind monitoring.</p>
                </div>

                <div className="dashboard-card">
                    <h2>🤖 AI Suggestion</h2>
                    <p>Weather-based recommendations.</p>
                </div>

            </div>

            <div className="future-card">
                <h2>Future Enhancements</h2>

                <p>
                    GPS weather detection, 7-day forecast and AI chatbot.
                </p>
            </div>

        </div>
    );
}

export default About;