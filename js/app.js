// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const favouriteBtn = document.getElementById("favouriteBtn");
const favouriteList = document.getElementById("favouriteList");
const historyList = document.getElementById("historyList");

const suggestions = document.getElementById("suggestions");

const favouriteFilter = document.getElementById("favouriteFilter");
const historyFilter = document.getElementById("historyFilter");

const logoutBtn = document.getElementById("logoutBtn");
const footerLogoutBtn = document.getElementById("footerLogoutBtn");

let currentCity = null;
let suggestionTimer;


// =====================================
// 2. WEATHER DESCRIPTION
// =====================================

function getWeatherDescription(code) {
    const weatherCodes = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Foggy",
        51: "Light Drizzle",
        53: "Drizzle",
        55: "Heavy Drizzle",
        61: "Light Rain",
        63: "Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Thunderstorm with Hail"
    };

    return weatherCodes[code] || "Unknown Weather";
}
// =====================================
// 3. DISPLAY WEATHER
// =====================================

function displayWeather(city, weatherData) {
    const current = weatherData.current;
    const daily = weatherData.daily;

    const currentPrecipitation =
        current.precipitation ?? 0;

    const dailyPrecipitation =
        daily?.precipitation_sum?.[0] ?? 0;

    const precipitationChance =
        daily?.precipitation_probability_max?.[0] ?? 0;

    weatherResult.innerHTML = `
        <div class="weather-card">
            <h2>${city.name}, ${city.country || ""}</h2>

            <h1>${Math.round(current.temperature_2m)}°C</h1>

            <h3>${getWeatherDescription(current.weather_code)}</h3>

            <div class="weather-details">
                <p>
                    <strong>Feels Like</strong>
                    <span>${Math.round(current.apparent_temperature)}°C</span>
                </p>

                <p>
                    <strong>Humidity</strong>
                    <span>${current.relative_humidity_2m}%</span>
                </p>

                <p>
                    <strong>Wind Speed</strong>
                    <span>${current.wind_speed_10m} km/h</span>
                </p>

                <p>
                    <strong>Current Precipitation</strong>
                    <span>${currentPrecipitation} mm</span>
                </p>

                <p>
                    <strong>Today's Precipitation</strong>
                    <span>${dailyPrecipitation} mm</span>
                </p>

                <p>
                    <strong>Rain Probability</strong>
                    <span>${precipitationChance}%</span>
                </p>
            </div>
        </div>
    `;
}


// =====================================
// 4. SEARCH WEATHER
// =====================================

async function searchWeather(selectedCity = null) {
    const city = selectedCity
        ? selectedCity.name
        : cityInput.value.trim();

    if (city === "") {
        weatherResult.textContent = "Please enter a city name.";
        return;
    }

    try {
        suggestions.innerHTML = "";
        suggestions.style.display = "none";

        searchBtn.disabled = true;
        searchBtn.textContent = "Loading...";

        weatherResult.textContent = "Loading weather information...";

        const cityData =
            selectedCity || await getCityCoordinates(city);

        const weatherData = await getWeather(
            cityData.latitude,
            cityData.longitude
        );

        currentCity = cityData;
        cityInput.value = cityData.name;

        displayWeather(cityData, weatherData);

        favouriteBtn.disabled = false;
        favouriteBtn.textContent = "❤️ Add to Favourites";

        saveSearchHistory(cityData);

        displayFavourites();
        displaySearchHistory();

    } catch (error) {
        currentCity = null;

        weatherResult.textContent =
            error.message || "Something went wrong. Please try again.";

        favouriteBtn.disabled = true;

    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}


// =====================================
// 5. CITY SUGGESTIONS
// =====================================

cityInput.addEventListener("input", function () {
    clearTimeout(suggestionTimer);

    const searchText = cityInput.value.trim();

    if (searchText.length < 2) {
        suggestions.innerHTML = "";
        suggestions.style.display = "none";
        return;
    }

    suggestionTimer = setTimeout(async function () {
        try {
            const cities = await getCitySuggestions(searchText);

            suggestions.innerHTML = "";

            cities.forEach(city => {
                const item = document.createElement("div");

                item.className = "suggestion-item";

                item.textContent =
                    `${city.name}, ${city.admin1 || ""}, ${city.country}`;

                item.addEventListener("click", function () {
                    searchWeather(city);
                });

                suggestions.appendChild(item);
            });

            suggestions.style.display =
                cities.length > 0 ? "block" : "none";

        } catch (error) {
            suggestions.innerHTML = "";
            suggestions.style.display = "none";
        }
    }, 300);
});


// =====================================
// 6. SEARCH BUTTON
// =====================================

searchBtn.addEventListener("click", function () {
    clearTimeout(suggestionTimer);
    searchWeather();
});


// =====================================
// 7. ENTER KEY SEARCH
// =====================================

cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        clearTimeout(suggestionTimer);
        searchWeather();
    }
});


 // =====================================
 // REUSABLE CITY FILTER FUNCTION
 // =====================================

function filterCitiesByName(cities, searchText) {
    const filterText = searchText.toLowerCase().trim();

    return cities.filter(city =>
        city &&
        typeof city.name === "string" &&
        city.name.toLowerCase().includes(filterText)
    );
}


// =====================================
// 8. DISPLAY FAVOURITES
// =====================================

function displayFavourites() {
    const favourites = getFavourites();

    favouriteList.innerHTML = "";

    const filteredFavourites = filterCitiesByName(
    favourites,
    favouriteFilter.value
);

    if (filteredFavourites.length === 0) {
        favouriteList.textContent =
            favourites.length === 0
                ? "No favourite cities yet."
                : "No matching favourite cities.";

        return;
    }

    filteredFavourites.forEach(city => {
        const cityContainer = document.createElement("div");
        cityContainer.className = "favourite-item";

        const cityButton = document.createElement("button");
        cityButton.type = "button";
        cityButton.className = "favourite-city-btn";

        const cityName = document.createElement("span");
        cityName.textContent = city.name;

        const removeIcon = document.createElement("span");
        removeIcon.textContent = "×";
        removeIcon.className = "remove-icon";
        removeIcon.title = "Remove favourite";

        removeIcon.addEventListener("click", function (event) {
            event.stopPropagation();

            removeFavourite(city.name);
            displayFavourites();
        });

        cityButton.addEventListener("click", function () {
            searchWeather(city);
        });

        cityButton.appendChild(cityName);
        cityButton.appendChild(removeIcon);

        cityContainer.appendChild(cityButton);
        favouriteList.appendChild(cityContainer);
    });
}


// =====================================
// 9. DISPLAY SEARCH HISTORY
// =====================================

function displaySearchHistory() {
    const history = getSearchHistory();

    historyList.innerHTML = "";

   const filteredHistory = filterCitiesByName(
    history,
    historyFilter.value
);

    if (filteredHistory.length === 0) {
        historyList.textContent =
            history.length === 0
                ? "No search history yet."
                : "No matching cities found.";

        return;
    }

    filteredHistory.forEach(city => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "history-city-btn";
        button.textContent = city.name;

        button.addEventListener("click", function () {
            searchWeather(city);
        });

        historyList.appendChild(button);
    });
}


// =====================================
// 10. ADD TO FAVOURITES
// =====================================

favouriteBtn.addEventListener("click", function () {
    if (!currentCity) {
        return;
    }

    const alreadyExists = getFavourites().some(city =>
        city.name.toLowerCase() === currentCity.name.toLowerCase()
    );

    saveFavourite(currentCity);
    displayFavourites();

    favouriteBtn.textContent = alreadyExists
        ? "❤️ Already in Favourites"
        : "❤️ Added to Favourites";
});


// =====================================
// 11. FILTER FAVOURITES
// =====================================

favouriteFilter.addEventListener("input", function () {
    displayFavourites();
});


// =====================================
// 12. FILTER SEARCH HISTORY
// =====================================

historyFilter.addEventListener("input", function () {
    displaySearchHistory();
});


// =====================================
// 13. LOGOUT
// =====================================

function logoutWeatherNow(event) {
    event.preventDefault();

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInEmail");

    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("loggedInEmail");

    window.location.replace("login.html");
}

logoutBtn.addEventListener("click", logoutWeatherNow);
footerLogoutBtn.addEventListener("click", logoutWeatherNow);


// =====================================
// 14. LOAD SAVED DATA
// =====================================

displayFavourites();
displaySearchHistory();
