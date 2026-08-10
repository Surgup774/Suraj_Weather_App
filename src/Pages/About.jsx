import "./About.css";

function About({ theme }) {
  const technologies = [
    ["⚛️", "React", "Builds the interface with reusable components and state."],
    ["🟨", "JavaScript", "Handles user interactions, data formatting, and application logic."],
    ["🎨", "CSS3", "Creates responsive layouts, themes, cards, and weather animations."],
    ["🌐", "OpenWeatherMap API", "Supplies live current-weather information."],
    ["📦", "Axios", "Sends asynchronous requests to the weather API."],
    ["⚡", "Vite", "Provides a fast development server and production build."],
    ["🧭", "React Router", "Connects the Home, About, and Contact pages."],
    ["💾", "Local Storage", "Remembers temperature-unit and theme preferences."],
  ];

  const concepts = [
    ["useState()", "Stores the selected city, weather data, unit, errors, and theme state."],
    ["useEffect()", "Fetches current weather automatically when the selected city changes."],
    ["Components", "Separates the Navbar, Home, About, and Contact views into reusable files."],
    ["Conditional rendering", "Shows weather data, loading feedback, and error messages when needed."],
  ];

  const steps = [
    ["1", "Choose a city", "The user selects a location from the dropdown."],
    ["2", "Request data", "Axios sends a request to OpenWeatherMap."],
    ["3", "Receive results", "The API returns live weather information."],
    ["4", "Update state", "React stores the result and refreshes the interface."],
    ["5", "Show conditions", "The dashboard displays data and a matching weather design."],
  ];

  return (
    <main className={`about-page ${theme === "light" ? "light-mode" : ""}`}>
      <section className="about-hero">
        <p className="about-kicker">ABOUT THE PROJECT</p>
        <h1>
          A clearer view of
          <span> today’s weather.</span>
        </h1>
        <p>
          The Daily Sky is a responsive React weather application that makes
          live weather information simple to understand and pleasant to use.
        </p>
      </section>

      <section className="about-section about-overview">
        <div>
          <p className="section-label">PROJECT OVERVIEW</p>
          <h2>Designed for quick, useful weather updates.</h2>
        </div>
        <p>
          Users can select a city and view current temperature, feels-like
          temperature, humidity, wind speed, pressure, cloudiness, visibility,
          and weather conditions. The page also adapts its colors and subtle
          animation to match the condition returned by the API.
        </p>
      </section>

      <section className="about-section">
        <p className="section-label">BUILD STACK</p>
        <h2>Technologies used</h2>

        <div className="technology-grid">
          {technologies.map(([icon, title, text]) => (
            <article className="technology-card" key={title}>
              <span>{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <p className="section-label">REACT FUNDAMENTALS</p>
        <h2>How React is used</h2>

        <div className="concept-grid">
          {concepts.map(([title, text]) => (
            <article className="concept-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <p className="section-label">APPLICATION FLOW</p>
        <h2>From a city choice to live weather</h2>

        <div className="steps">
          {steps.map(([number, title, text]) => (
            <article className="step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <p className="section-label">KEY FEATURES</p>
        <h2>What The Daily Sky provides</h2>

        <div className="feature-grid">
          <span>Live temperature</span>
          <span>Humidity and wind</span>
          <span>Pressure and visibility</span>
          <span>Multiple cities</span>
          <span>Weather-specific design</span>
          <span>Dark and light themes</span>
          <span>Celsius and Fahrenheit</span>
          <span>Local Storage preferences</span>
          <span>Responsive layout</span>
        </div>
      </section>

      <section className="about-final">
        <p className="section-label">THE DAILY SKY</p>
        <h2>Built with React, APIs, and thoughtful design.</h2>
        <p>
          This project demonstrates client-side routing, asynchronous REST API
          requests, state management, persistent browser settings, responsive
          CSS, and reusable React components in one complete application.
        </p>
      </section>
    </main>
  );
}

export default About;