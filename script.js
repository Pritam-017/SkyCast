const API_KEY = '7f3f3abc81cb2bd8b4a2a99ed0063f15';
const API = 'https://api.openweathermap.org/data/2.5/weather';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');
const errorMessage = document.getElementById('errorMessage');

searchBtn.addEventListener('click', search);
searchInput.addEventListener('keypress', (e) => e.key === 'Enter' && search());

async function search() {
    const city = searchInput.value.trim();
    if (!city) return showError('Enter a city name');

    clearError();
    try {
        const weather = await getWeather(city);
        if (!weather) return showError('City not found');

        displayWeather(city, weather);
    } catch (e) {
        showError('Error: ' + e.message);
    }
}

async function getWeather(city) {
    const params = new URLSearchParams({
        q: city,
        appid: API_KEY,
        units: 'metric'
    });
    const res = await fetch(`${API}?${params}`);
    if (res.status === 404) return null;
    const data = await res.json();
    return data;
}

function getDescription(id) {
    const map = {
        200: 'Thunderstorm', 300: 'Drizzle', 500: 'Rain', 600: 'Snow',
        700: 'Mist', 800: 'Clear', 801: 'Cloudy', 802: 'Overcast'
    };
    const category = Math.floor(id / 100) * 100;
    return map[category] || 'Unknown';
}

function getIcon(id) {
    const icons = {
        200: '⛈️', 300: '🌦️', 500: '🌧️', 600: '❄️',
        700: '🌫️', 800: '☀️', 801: '⛅', 802: '☁️'
    };
    const category = Math.floor(id / 100) * 100;
    const emoji = icons[category] || '🌤️';
    return `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' text-anchor='middle' x='50'>${emoji}</text></svg>`;
}

function displayWeather(city, current) {
    const desc = current.weather[0].main;
    
    document.getElementById('cityName').textContent = city;
    document.getElementById('temperature').textContent = Math.round(current.main.temp);
    document.getElementById('weatherIcon').src = getIcon(current.weather[0].id);
    document.getElementById('weatherDescription').textContent = desc;
    document.getElementById('humidity').textContent = current.main.humidity + '%';
    document.getElementById('windSpeed').textContent = Math.round(current.wind.speed) + ' m/s';
    
    weatherContainer.classList.remove('hidden');
}

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.style.display = 'block';
    weatherContainer.classList.add('hidden');
}

function clearError() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
}

window.addEventListener('load', () => {
    searchInput.value = 'Indore';
    search();
});
