function updateWeather(response) {
  const temperatureElement = document.querySelector(".weather-temperature");
  const cityElement = document.querySelector(".weather-city");
  const descriptionElement = document.querySelector("#description");
  const humidityElement = document.querySelector("#humidity");
  const windSpeedElement = document.querySelector("#wind-speed");
  const timeElement = document.querySelector("#time");
  let date = new Date(response.data.time * 1000);
  const iconElement = document.querySelector("#weather-icon");

  const temperature = response.data.temperature.current;
  const city = response.data.city;
  const description = response.data.condition.description;
  const humidity = `${response.data.temperature.humidity}% `;
  const windSpeed = `${response.data.wind.speed} km/h`;
  const iconUrl = response.data.condition.icon_url;

  // Update temperature
  temperatureElement.textContent = Math.round(temperature);

  // Capitalise the first letter of each word
  cityElement.textContent = city
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Update weather description
  descriptionElement.textContent = description;

  humidityElement.innerHTML = humidity;

  windSpeedElement.innerHTML = windSpeed;

  timeElement.innerHTML = formatDate(date);

  iconElement.src = iconUrl;
  iconElement.alt = response.data.condition.description;
}

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let day = days[date.getDay()];

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  return `${day}, <strong>${hours}:${minutes}</strong>`;
}

function searchCity(city) {
  const apiKey = "025oa25fb8b64d298f49aet1b48af332";
  const apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(city)}&key=${apiKey}&units=metric`;

  axios
    .get(apiUrl)
    .then(updateWeather)
    .catch((error) => {
      console.error("Error fetching weather data:", error);
      alert("Unable to retrieve weather data. Please try again.");
    });
}

const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-form-input");

function handleSearch(event) {
  // Stop the form from reloading the page
  event.preventDefault();

  // Remove unnecessary spaces
  const city = searchInput.value.trim();

  // Ignore empty input
  if (!city) {
    return;
  }

  // Retrieve weather information
  searchCity(city);

  // Clear the search box
  searchForm.reset();
}

searchForm.addEventListener("submit", handleSearch);

// Default city
searchCity("Paris");
