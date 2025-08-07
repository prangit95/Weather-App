document.getElementById('get-weather').addEventListener('click', function() {
    const location = document.getElementById('location').value;
    const apiKey = "917ef9258fa2405bacd121920250708"
    const apiurl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;
    fetch(apiurl)
       .then(response => response.json())
       .then(data => {
           const weatherInfo = document.getElementById('weather-info');
           weatherInfo.innerHTML = `
               <h2> Weather in ${data.location.name}, ${data.location.country}</h2>
               <p>Temperature: ${data.current.temp_c} °C</p>
            <p>Condition: ${data.current.condition.text}</p>
            <img src="${data.current.condition.icon}" alt="Weather icon">
        `;
    })
       .catch(error => {
           console.error('Error in fetching weather data:', error);
       });
});

