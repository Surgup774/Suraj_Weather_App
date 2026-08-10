import "./About.css";

function About({ theme }) {
  const weatherFeatures = [
    {
      icon: "🌡️",
      title: "Temperature",
      text: "Check the current temperature, feels-like temperature, minimum and maximum values.",
    },
    {
      icon: "💧",
      title: "Humidity",
      text: "See the current humidity level and understand how moist the atmosphere is.",
    },
    {
      icon: "💨",
      title: "Wind",
      text: "View wind speed and understand the current outdoor conditions.",
    },
    {
      icon: "☁️",
      title: "Cloudiness",
      text: "Check how much of the sky is covered by clouds in your selected location.",
    },
    {
      icon: "🌧️",
      title: "Weather Condition",
      text: "Get clear information about rain, clouds, snow, mist, storms and clear skies.",
    },
    {
      icon: "🌍",
      title: "Multiple Locations",
      text: "Select different cities and quickly compare their current weather conditions.",
    },
  ];

  return (
    <main className={`about-page ${theme === "light" ? "light-mode" : ""}`}>
      {/* Hero */}
      <section className="about-hero">
        <div className="hero-content">
          <span className="about-badge">🌤 THE DAILY SKY</span>

          <h1>
            Weather information,
            <span> made simple.</span>
          </h1>

          <p>
            The Daily Sky is a modern weather dashboard designed to give you
            the important weather information you need at a glance.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>🌍</strong>
              <span>Multiple Cities</span>
            </div>

            <div className="hero-stat">
              <strong>🌡️</strong>
              <span>Live Weather</span>
            </div>

            <div className="hero-stat">
              <strong>☀️</strong>
              <span>Day & Night</span>
            </div>
          </div>
        </div>

        <div className="weather-visual">
          <div className="sun"></div>

          <div className="cloud cloud-one"></div>
          <div className="cloud cloud-two"></div>

          <div className="weather-circle">
            <span>☀️</span>
            <strong>24°</strong>
            <small>Clear Sky</small>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-intro">
        <div>
          <span className="section-label">ABOUT THE PROJECT</span>

          <h2>
            Everything you need to understand
            <span> today's weather.</span>
          </h2>
        </div>

        <p>
          The Daily Sky connects to real-time weather data and presents it in
          a clean and easy-to-understand dashboard. Select a city, view its
          current conditions, switch between Celsius and Fahrenheit, and
          explore detailed atmospheric information.
        </p>
      </section>

      {/* Features */}
      <section className="weather-features">
        <div className="section-heading">
          <span className="section-label">WEATHER INFORMATION</span>

          <h2>What can you check?</h2>

          <p>
            The dashboard provides several important weather measurements in
            one place.
          </p>
        </div>

        <div className="feature-grid">
          {weatherFeatures.map((feature) => (
            <article className="weather-feature" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>

              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dashboard information */}
      <section className="about-dashboard">
        <div className="dashboard-content">
          <span className="section-label">YOUR WEATHER DASHBOARD</span>

          <h2>
            One screen.
            <span> All the important details.</span>
          </h2>

          <p>
            From temperature and humidity to pressure, visibility and
            cloudiness, The Daily Sky keeps your weather information organized
            and easy to read.
          </p>

          <div className="dashboard-points">
            <div>
              <span>✓</span>
              <p>Current temperature and feels-like temperature</p>
            </div>

            <div>
              <span>✓</span>
              <p>Minimum and maximum temperature</p>
            </div>

            <div>
              <span>✓</span>
              <p>Wind speed, humidity and atmospheric pressure</p>
            </div>

            <div>
              <span>✓</span>
              <p>Visibility and cloudiness information</p>
            </div>
          </div>
        </div>

        <div className="mini-weather-card">
          <div className="mini-top">
            <span>Kathmandu</span>
            <span>🌤️</span>
          </div>

          <p className="mini-temp">24°</p>
          <p className="mini-condition">Partly Cloudy</p>

          <div className="mini-details">
            <div>
              <span>Humidity</span>
              <strong>68%</strong>
            </div>

            <div>
              <span>Wind</span>
              <strong>3.2 m/s</strong>
            </div>

            <div>
              <span>Pressure</span>
              <strong>1012 hPa</strong>
            </div>

            <div>
              <span>Visibility</span>
              <strong>10 km</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;