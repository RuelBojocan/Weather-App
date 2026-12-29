const express = require("express");
const apiKey = require("./services/weatherService");
const path = require("path");

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.static(path.join(__dirname, "public")));


async function weather(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.log(error.message);
        throw error;
    }
}

// Receive coordinates from map.js
app.get("/api/weather", async (req, res) => {
    try {
        const { lat, lon } = req.query;

        const data = await weather(lat, lon);
        console.log("Weather Data:");
        console.log(data);
        res.json(data);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});