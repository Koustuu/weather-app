document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    document.getElementById("weatherInfo").innerText = "Please enter a city!";
    return;
  }

  const apiKey = "75863f3fd74fec04e2a6173e2d4a17f2"; // replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    document.getElementById("weatherInfo").innerHTML = `
      <p><strong>${data.name}</strong>, ${data.sys.country}</p>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
    `;
  } catch (error) {
    document.getElementById("weatherInfo").innerText = "City not found!";
  }
}
