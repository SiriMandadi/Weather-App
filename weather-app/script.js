const apiKey = "374a62f8df6886691e8ea3e3810725ce"; // replace with your OpenWeatherMap API key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResult.innerHTML = "<p>Please enter a city name</p>";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log("Data:", data);

    const condition = data.weather[0].main;

    weatherResult.innerHTML = `
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
           alt="weather icon"
           class="weather-icon">
      <p>🌡 Temperature: ${data.main.temp} °C</p>
      <p>🌤 Weather: ${condition}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
    `;

    changeBackground(condition);

  } catch (error) {
    weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

function changeBackground(condition) {
  condition = condition.toLowerCase();

  if (condition.includes("clear")) {
    document.body.style.background =
      "linear-gradient(to right, #fceabb, #f8b500)";
  } 
  else if (condition.includes("cloud")) {
    document.body.style.background =
      "linear-gradient(to right, #d7d2cc, #304352)";
  } 
  else if (condition.includes("rain") || condition.includes("drizzle")) {
    document.body.style.background =
      "linear-gradient(to right, #4b79a1, #283e51)";
  } 
  else if (condition.includes("snow")) {
    document.body.style.background =
      "linear-gradient(to right, #e6dada, #274046)";
  } 
  else {
    document.body.style.background = "#e3f2fd";
  }
}
