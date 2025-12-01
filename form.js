$("#btn").click(function() {
    const API_KEY = "8243a45aa40f68ea50573ad89dd40227";
    const CITY = "Dhaka";

    $.ajax({
        type: "GET",
        url: `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`,
        dataType: "json",
        success: function(data) {
            const city = data.name;
            const country = data.sys.country;
            const temp = data.main.temp;
            const feels_like = data.main.feels_like;
            const humidity = data.main.humidity;
            const weather = data.weather[0].description;
            const wind = data.wind.speed;

            $("#output").html(
                `<strong>Weather in ${city}, ${country}</strong><br>` +
                `Temperature: ${temp}°C (Feels like: ${feels_like}°C)<br>` +
                `Condition: ${weather}<br>` +
                `Humidity: ${humidity}%<br>` +
                `Wind Speed: ${wind} m/s`
            );
        },
        error: function(xhr, status, error) {
            $("#output").text("Error fetching weather: " + error);
        }
    });
});


