const dotenv = require("dotenv");
const path = require("path");


dotenv.config({
    path : path.resolve(__dirname, "../../.env")
});

const apiKey = process.env.WEATHER_API_KEY;

module.exports = apiKey;
