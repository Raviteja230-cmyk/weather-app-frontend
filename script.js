function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    document.getElementById("weatherResult").innerHTML = `
        <h2>${city}</h2>
        <p>🌡 Temperature: 30 °C</p>
        <p>☁ Condition: Sunny</p>
        <p>💧 Humidity: 60 %</p>
        <p>🌬 Wind Speed: 12 km/h</p>
    `;
}