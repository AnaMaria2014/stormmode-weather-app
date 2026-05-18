const apiKey = "bb2fd758bd1642eadaac41654beae671";

const searchForm = document.querySelector(".search-box");
const cityInput = document.querySelector("#cityInput");

const locationElement = document.querySelector("#location");
const dateElement = document.querySelector("#date");
const weatherIcon = document.querySelector("#weatherIcon");
const temperatureElement = document.querySelector("#temperature");
const conditionElement = document.querySelector("#condition");
const windElement = document.querySelector("#wind");
const humidityElement = document.querySelector("#humidity");
const feelsLikeElement = document.querySelector("#feelsLike");
const visibilityElement = document.querySelector("#visibility");
const errorMessage = document.querySelector("#errorMessage");

function updateDate() {
  const today = new Date();

  dateElement.textContent = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getWeatherIcon(condition) {
  const weather = condition.toLowerCase();

  if (weather.includes("thunderstorm")) {
    return `<i class="fa-solid fa-cloud-bolt"></i>`;
  } else if (weather.includes("rain") || weather.includes("drizzle")) {
    return `<i class="fa-solid fa-cloud-showers-heavy"></i>`;
  } else if (weather.includes("snow")) {
    return `<i class="fa-solid fa-snowflake"></i>`;
  } else if (weather.includes("cloud")) {
    return `<i class="fa-solid fa-cloud"></i>`;
  } else if (weather.includes("clear")) {
    return `<i class="fa-solid fa-sun"></i>`;
  } else if (weather.includes("mist") || weather.includes("fog") || weather.includes("haze")) {
    return `<i class="fa-solid fa-smog"></i>`;
  } else {
    return `<i class="fa-solid fa-cloud-sun"></i>`;
  }
}

async function getWeather(city) {
  try {
    errorMessage.textContent = "";

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("City not found. Try another location.");
    }

    const data = await response.json();

    locationElement.textContent = `${data.name}, ${data.sys.country}`;
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    conditionElement.textContent = data.weather[0].description;
    windElement.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
    humidityElement.textContent = `${data.main.humidity}%`;
    feelsLikeElement.textContent = `${Math.round(data.main.feels_like)}°C`;
    visibilityElement.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    weatherIcon.innerHTML = getWeatherIcon(data.weather[0].main);

    cityInput.value = "";
  } catch (error) {
    errorMessage.textContent = error.message;
  }
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (city === "") {
    errorMessage.textContent = "Please enter a city name.";
    return;
  }

  getWeather(city);
});

updateDate();
getWeather("Ballymena");