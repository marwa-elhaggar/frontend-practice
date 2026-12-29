const searchForm = document.querySelector("#search-form");
const searchBtn = document.querySelector("#search-btn");
const cityInput = document.querySelector("#city-input");
const cityName = document.querySelector("#city-name");
const temp = document.querySelector("#temp");
const details = document.querySelector(".details");
const condition = document.querySelector("#condition");
const conditionIcon = document.querySelector("#condition-icon");
const hourly = document.querySelector("#hourly");
const content = document.querySelector("#content");
let currentCity = null;
const weatherCodes = {
  0: { text: "Clear sky", icon: "☀️" },
  1: { text: "Mainly clear", icon: "🌤️" },
  2: { text: "Partly cloudy", icon: "⛅" },
  3: { text: "Overcast", icon: "☁️" },
  45: { text: "Fog", icon: "🌫️" },
  48: { text: "Fog", icon: "🌫️" },
  51: { text: "Light drizzle", icon: "🌦️" },
  53: { text: "Drizzle", icon: "🌦️" },
  55: { text: "Heavy drizzle", icon: "🌦️" },
  61: { text: "Light rain", icon: "🌧️" },
  63: { text: "Rain", icon: "🌧️" },
  65: { text: "Heavy rain", icon: "🌧️" },
  71: { text: "Light snow", icon: "🌨️" },
  73: { text: "Snow", icon: "🌨️" },
  75: { text: "Heavy snow", icon: "❄️" },
  80: { text: "Rain showers", icon: "🌦️" },
  81: { text: "Rain showers", icon: "🌧️" },
  82: { text: "Violent showers", icon: "⛈️" },
  95: { text: "Thunderstorm", icon: "⛈️" },
};

navigator.geolocation.getCurrentPosition(async (pos) => {
  const { latitude, longitude } = pos.coords;
  const res = await fetch(
    `https://api-bdc.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`
  );
  const data = await res.json();
  currentCity = data.city;
  let weather =await getWeather(data.latitude, data.longitude);
  let city = await getData(data.city);
  renderCurrent(city, weather);
});   





async function getData(city) {
  let response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
  );
  let data = await response.json();
  console.log(data.results);
  if (!data.results) return null;
  return data.results[0];
}

async function getWeather(lat, lon) {
  let response = await fetch(
    `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code` +
      `&hourly=temperature_2m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset` +
      `&timezone=auto`,
  );
  let data = await response.json();
  if (!data) return null;

  return data;
}
searchForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  if (!cityInput.value.trim()) return;
  let city = cityInput.value.trim();
 

  let currentCity = await getData(city);
  let weather = await getWeather(currentCity.latitude, currentCity.longitude);
  console.log(weather);
  renderCurrent(currentCity, weather);
});

function renderCurrent(currentCity, weather) {
  hourly.innerHTML = "";
  content.classList.remove("hidden");
  cityName.textContent = currentCity.name + ", " + currentCity.country ;
  temp.textContent = weather.current.temperature_2m + "°C";
  details.querySelector("#feels").textContent =
    weather.current.apparent_temperature + "°C";
  details.querySelector("#humidity").textContent =
    weather.current.relative_humidity_2m + "%";
  details.querySelector("#wind").textContent =
    weather.current.wind_speed_10m + " km/h";
  details.querySelector("#sunrise").textContent =
    weather.daily.sunrise[0].split("T")[1];
  details.querySelector("#sunset").textContent =
    weather.daily.sunset[0].split("T")[1];
  details.querySelector("#range").textContent =
    Math.trunc(weather.daily.temperature_2m_max[0]) +
    "°C /" +
    Math.trunc(weather.daily.temperature_2m_min[0]) +
    "°C";
  condition.textContent =
    weatherCodes[weather.current.weather_code]?.text ||
    "Unknown" + " (" + weather.current.weather_code + ")";

  for (let i = 0; i < 24; i++) {
    const hourCard = document.createElement("div");
    hourCard.classList.add("hour-card");
    hourCard.innerHTML = `
   
              <span class="time">${formatHour(weather.hourly.time[i])}</span>
              <span class="icon">${weatherCodes[weather.hourly.weather_code[i]]?.icon || "❓"}</span>
              <span class="deg">${Math.round(weather.hourly.temperature_2m[i])}°</span>
           
           
  `;

    hourly.append(hourCard);
  }
}


