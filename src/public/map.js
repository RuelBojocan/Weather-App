
const initialLat = 14.313228;
const initialLon = 120.872287;

const map = L.map("map").setView(
    [initialLat, initialLon],
    10
);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
}).addTo(map);

let marker = L.marker([initialLat, initialLon])
    .addTo(map)
    .bindPopup("Selected Location");

const place = document.getElementById("weather-place");
const temperature = document.getElementById("weather-temperature");
const description = document.getElementById("weather-description");
const feelsLike = document.getElementById("weather-feels-like");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const latitude = document.getElementById("lat");
const longitude = document.getElementById("lon");


function formatTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);

    const hours = date.getUTCHours();
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");

    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;

    return `${formattedHours}:${minutes} ${period}`;
}

async function getWeather(lat, lon) {
    try {
        place.textContent = "Loading...";
        temperature.textContent = "--°C";
        description.textContent = "Fetching weather...";
        feelsLike.textContent = "";

        const response = await fetch(
            `http://192.168.1.208:3000/api/weather?lat=${lat}&lon=${lon}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch weather data");
        }

        const data = await response.json();

        console.log("Weather Data:", data);

        place.textContent = data.name;

        temperature.textContent =
            `${data.main.temp.toFixed(1)}°C`;

        description.textContent =
            data.weather[0].description;

        feelsLike.textContent =
            `Feels like ${data.main.feels_like.toFixed(1)}°C`;

        humidity.textContent =
            `${data.main.humidity}%`;

        windSpeed.textContent =
            `${data.wind.speed} m/s`;

        pressure.textContent =
            `${data.main.pressure} hPa`;

        sunrise.textContent =
            formatTime(data.sys.sunrise, data.timezone);

        sunset.textContent =
            formatTime(data.sys.sunset, data.timezone);

        latitude.textContent = lat.toFixed(5);
        longitude.textContent = lon.toFixed(5);

        marker
            .setLatLng([lat, lon])
            .bindPopup(`
                <strong>${data.name}</strong><br>
                ${data.main.temp.toFixed(1)}°C<br>
                ${data.weather[0].description}
            `)
            .openPopup();

    } catch (error) {
        console.error(error);

        place.textContent = "Weather unavailable";
        description.textContent = "Unable to load weather";
        feelsLike.textContent = "Please try again";
    }
}

map.on("click", function(event) {
    const lat = event.latlng.lat;
    const lon = event.latlng.lng;

    marker.setLatLng([lat, lon]);

    latitude.textContent = lat.toFixed(5);
    longitude.textContent = lon.toFixed(5);

    getWeather(lat, lon);
});

getWeather(initialLat, initialLon);

window.addEventListener("load", function() {
    setTimeout(() => {
        map.invalidateSize();
    }, 300);
});

window.addEventListener("resize", function() {
    map.invalidateSize();
});
