const API_KEY = "e3e17c128011ab3a46039e7c79cb0c2e";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");

const error = document.getElementById("error");

async function getWeather(city) {

    try {

        error.textContent = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }
        console.log(response);
        const data = await response.json();
        console.log(data);

        cityName.textContent = data.name;

        temp.textContent =
            data.main.temp + " °C";

        humidity.textContent =
            data.main.humidity + "%";

        wind.textContent =
            data.wind.speed + " m/s";

        condition.textContent =
            data.weather[0].description;

    } catch (err) {

        error.textContent = err.message;

        cityName.textContent = "Search a city";

        temp.textContent = "--";
        humidity.textContent = "--";
        wind.textContent = "--";
        condition.textContent = "--";
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        const city = cityInput.value.trim();

        if (city !== "") {
            getWeather(city);
        }
    }
});