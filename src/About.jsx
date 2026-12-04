
function About() {
  return (
    <main className="about-page">
      <h1>About Our Weather App</h1>

      <p>
        This Weather Application provides real-time weather
        information for different cities around the world.
        Users can check temperature, humidity, weather
        conditions, wind speed, and atmospheric pressure.
      </p>
      <h2>Technologies Used</h2>
      <ul>
        <li><strong>React:</strong> Used to build the user interface.</li>
        <li><strong>Vite:</strong> Used as the development and build tool.</li>
        <li><strong>React Router:</strong> Used for multi-page navigation.</li>
        <li><strong>Axios:</strong> Used to fetch weather information.</li>
        <li><strong>OpenWeatherMap API:</strong> Provides live weather data.</li>
        <li><strong>Local Storage:</strong> Saves user preferences.</li>
        <li><strong>CSS:</strong> Used for styling and responsive design.</li>
      </ul>

      <h2>Application Features</h2>
      <ul>
        <li>Live weather information for multiple cities.</li>
        <li>Celsius and Fahrenheit temperature options.</li>
        <li>Dark and light theme preferences.</li>
        <li>Responsive user interface.</li>
      </ul>
    </main>
  );
}

export default About;

