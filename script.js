const apiKey = "77b50b52294f96f920cf9fc5d6d77df4";
// Load history from localStorage
function loadHistory() {
  const history = JSON.parse(localStorage.getItem("cities")) || [];
  const list = document.getElementById("history-list");
  list.innerHTML = "";

  history.forEach(city => {
    const li = document.createElement("li");
    li.innerText = city;
    li.onclick = () => getWeatherFromHistory(city);
    list.appendChild(li);
  });
}

// Save city
function saveCity(city) {
  let history = JSON.parse(localStorage.getItem("cities")) || [];

  if (!history.includes(city)) {
    history.push(city);
    localStorage.setItem("cities", JSON.stringify(history));
  }

  loadHistory();
}

// Click from history
function getWeatherFromHistory(city) {
  document.getElementById("city").value = city;
  getWeather();
}

async function getWeather() {
  
  const city = document.getElementById("city").value;
  const weatherBox = document.getElementById("weather-info");
  const forecastBox = document.getElementById("forecast");

  if (city === "") {
    weatherBox.innerHTML = "<p>Please enter a city</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    saveCity(city);
    const weatherCondition = data.weather[0].main;

if (weatherCondition === "Rain") {
  document.body.style.background = "linear-gradient(135deg, #5f9ea0, #2f4f4f)";
} 
else if (weatherCondition === "Clear") {
  document.body.style.background = "linear-gradient(135deg, #fceabb, #f8b500)";
} 
else if (weatherCondition === "Clouds") {
  document.body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
}

    weatherBox.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡 ${data.main.temp}°C</p>
      <p>☁ ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
      
      
    `;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const forecastRes = await fetch(forecastUrl);
    const forecastData = await forecastRes.json();

    let forecastHTML = "";
    const dailyForecast = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

    dailyForecast.forEach(day => {
      const date = new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" });

      forecastHTML += `
  <div class="forecast-card">
    <p>${date}</p>
    <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
    <p>🌡 ${day.main.temp}°C</p>
    <p>${day.weather[0].main}</p>
  </div>
`;
  });

    forecastBox.innerHTML = forecastHTML;

  } catch (error) {
    weatherBox.innerHTML = `<p>${error.message}</p>`;
  }
}
document.getElementById("city").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    getWeather();
  }
});
loadHistory();

