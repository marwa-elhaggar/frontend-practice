const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#city-input");
const content = document.querySelector("#content");
const status = document.querySelector("#status");


// get weather data from weatherapi.com using city name
async function getWeather(cityName) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=8229beeff53d4331ae3234505262812&q=${encodeURIComponent(cityName)}&days=1`,
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

  return await response.json();
}
// get current location using geolocation API and fetch weather data for that location
navigator.geolocation.getCurrentPosition(
  async (pos) => {
    try {
      const { latitude, longitude } = pos.coords;
      const weather = await getWeather(`${latitude},${longitude}`);
      updateUi(weather);
    } catch (error) {
      status.classList.add("error");
      status.textContent = "Could not load the weather.";
    }
  },
  function () {
    status.classList.add("error");
    status.textContent = "Location blocked. Search for a city instead.";
  },
  { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 },
);

// search for a city and fetch weather data for that city
searchForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const cityName = searchInput.value.trim();
  if (cityName === "") {
    status.textContent = "Please enter a city name.";
    status.classList.add("error");
    return;
  }

  try {
    status.classList.remove("error");
    status.textContent = "Loading...";

    const weather = await getWeather(cityName);
    updateUi(weather);

    status.textContent = "";
  } catch (error) {
    status.classList.add("error");
    status.textContent = "City not found or no internet connection.";
  }
});
// formatting the hour from the API response to a more readable format
function formatHour(isoTime) {
  const hour = Number(isoTime.split("T")[1].split(":")[0]);

  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;

  return hour12 + " " + suffix;
}
// updating the UI with the weather data fetched from the API
function updateUi(weather) {
  content.querySelector("#hourly").textContent = "";
  content.classList.remove("hidden");
  content.querySelector("#city-name").textContent =
    weather.location.name + "," + weather.location.country;
  content.querySelector("#condition").textContent =
    weather.current.condition.text;
  content.querySelector("#temp").textContent = weather.current.temp_c + "°C";
  content.querySelector("#humidity").textContent =
    weather.current.humidity + "%";
  content.querySelector("#wind").textContent =
    weather.current.wind_kph + " km/h";
  content.querySelector("#sunrise").textContent =
    weather.forecast.forecastday[0].astro.sunrise;
  content.querySelector("#sunset").textContent =
    weather.forecast.forecastday[0].astro.sunset;
  content.querySelector("#range").textContent =
    Math.round(weather.forecast.forecastday[0].day.maxtemp_c) +
    "°C / " +
    Math.round(weather.forecast.forecastday[0].day.mintemp_c) +
    "°C";
  content.querySelector("#feels").textContent =
    weather.current.feelslike_c + "°C";

  for (let i = 0; i < 24; i++) {
    const hour = weather.forecast.forecastday[0].hour[i];
    const hourElement = document.createElement("div");
    hourElement.classList.add("hour-card");
    hourElement.innerHTML = `
            <p class="time">${formatHour(hour.time.replace(" ", "T"))}</p>
            <img src="${hour.condition.icon}" alt="${hour.condition.text}" class="icon"/>
            <p class="deg">${hour.temp_c}°C</p>
        `;
    content.querySelector("#hourly").appendChild(hourElement);
  }
}
