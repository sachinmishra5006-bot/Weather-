// ========================================
// OPENWEATHER WEATHER APP
// ========================================

const API_KEY = "181f86d7467629a6a23ba4c5348ed1ac";


// ========================================
// CITY LIST
// ========================================

const cities = [
    "Lucknow",
    "Delhi",
    "Mumbai",
    "Kolkata",
    "Chennai",
    "Bengaluru",
    "Hyderabad",
    "Pune",
    "Jaipur",
    "Ahmedabad",
    "Agra",
    "Kanpur",
    "Varanasi",
    "Prayagraj",
    "Noida",
    "Gurugram",
    "Patna",
    "Bhopal",
    "Indore",
    "Chandigarh",
    "Surat",
    "Nagpur",
    "Nashik",
    "Meerut",
    "Amritsar",
    "Dehradun",
    "Ranchi",
    "Raipur",
    "Guwahati",
    "Srinagar",
    "Bhaisamau",
    "IIT SR",
    "MAU",
    "sitapur"]

// ========================================
// HTML ELEMENTS
// ========================================

const cityInput = document.getElementById("cityInput");
const citySelect = document.getElementById("citySelect");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");

const weatherIcon = document.getElementById("weatherIcon");
const errorMessage = document.getElementById("errorMessage");


// ========================================
// CREATE CITY SELECT OPTIONS
// ========================================

if (citySelect) {

    citySelect.innerHTML =
        `<option value="">Select a city</option>`;

    cities.forEach(function (city) {

        const option = document.createElement("option");

        option.value = city;
        option.textContent = city;

        citySelect.appendChild(option);

    });
}


// ========================================
// CITY SELECT
// ========================================

if (citySelect) {

    citySelect.addEventListener(
        "change",
        function () {

            if (citySelect.value !== "") {

                cityInput.value = citySelect.value;

                getWeather(citySelect.value);

            }

        }
    );

}


// ========================================
// GET WEATHER
// ========================================

async function getWeather(city) {

    city = city.trim();

    errorMessage.textContent = "";

    if (city === "") {

        errorMessage.textContent =
            "Please select or enter a city name.";

        return;
    }


    // ========================================
    // CHECK CITY LIST
    // ========================================

    const matchedCity = cities.find(
        function (item) {

            return item.toLowerCase() ===
                   city.toLowerCase();

        }
    );


    if (!matchedCity) {

        errorMessage.textContent =
            "City is not available in the list.";

        return;
    }


    // ========================================
    // API URL
    // ========================================

    const API_URL =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(matchedCity)}&appid=${API_KEY}&units=metric`;


    try {

        searchBtn.textContent = "Loading...";
        searchBtn.disabled = true;


        // ========================================
        // FETCH API
        // ========================================

        const response = await fetch(API_URL);

        const data = await response.json();

        console.log("Status:", response.status);
        console.log("API Response:", data);


        // ========================================
        // API ERROR
        // ========================================

        if (!response.ok) {

            if (response.status === 401) {

                throw new Error(
                    "Invalid API key. Check your OpenWeather API key."
                );

            }

            if (response.status === 404) {

                throw new Error(
                    "City not found."
                );

            }

            if (response.status === 429) {

                throw new Error(
                    "API request limit exceeded."
                );

            }

            throw new Error(
                data.message || "Weather API error."
            );

        }


        // ========================================
        // DISPLAY CITY
        // ========================================

        cityName.textContent =
            `${data.name}, ${data.sys.country}`;


        // ========================================
        // TEMPERATURE
        // ========================================

        temperature.textContent =
            `${Math.round(data.main.temp)}°C`;


        // ========================================
        // DESCRIPTION
        // ========================================

        description.textContent =
            data.weather[0].description;


        // ========================================
        // HUMIDITY
        // ========================================

        humidity.textContent =
            `${data.main.humidity}%`;


        // ========================================
        // WIND
        // ========================================

        wind.textContent =
            `${data.wind.speed} m/s`;


        // ========================================
        // VISIBILITY
        // ========================================

        visibility.textContent =
            `${(data.visibility / 1000).toFixed(1)} km`;


        // ========================================
        // WEATHER ICON
        // ========================================

        const iconCode =
            data.weather[0].icon;

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherIcon.alt =
            data.weather[0].description;


        errorMessage.textContent = "";

    }


    // ========================================
    // ERROR HANDLING
    // ========================================

    catch (error) {

        console.error(
            "Weather Error:",
            error
        );

        errorMessage.textContent =
            error.message;


        cityName.textContent =
            "Weather App";

        temperature.textContent =
            "--°C";

        description.textContent =
            "No weather data";

        humidity.textContent =
            "--%";

        wind.textContent =
            "-- m/s";

        visibility.textContent =
            "-- km";

        weatherIcon.src = "";
        weatherIcon.alt = "";

    }


    // ========================================
    // FINALLY
    // ========================================

    finally {

        searchBtn.textContent = "Search";

        searchBtn.disabled = false;

    }

}


// ========================================
// SEARCH BUTTON
// ========================================

searchBtn.addEventListener(
    "click",
    function () {

        getWeather(cityInput.value);

    }
);


// ========================================
// ENTER KEY
// ========================================

cityInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            getWeather(cityInput.value);

        }

    }
);


// ========================================
// DEFAULT CITY
// ========================================

window.addEventListener(
    "load",
    function () {

        cityInput.value = "Lucknow";

        if (citySelect) {
            citySelect.value = "Lucknow";
        }

        getWeather("Lucknow");

    }
);
