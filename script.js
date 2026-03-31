// Mock weather data for testing
const mockWeatherData = {
    'london': {
        name: 'London',
        country: 'UK',
        temp: 15,
        description: 'Partly Cloudy',
        humidity: 65,
        windSpeed: 12,
        feelsLike: 13,
        pressure: 1013,
        icon: '02d'
    },
    'new york': {
        name: 'New York',
        country: 'USA',
        temp: 22,
        description: 'Sunny',
        humidity: 45,
        windSpeed: 8,
        feelsLike: 21,
        pressure: 1015,
        icon: '01d'
    },
    'tokyo': {
        name: 'Tokyo',
        country: 'Japan',
        temp: 18,
        description: 'Rainy',
        humidity: 80,
        windSpeed: 15,
        feelsLike: 16,
        pressure: 1008,
        icon: '10d'
    },
    'sydney': {
        name: 'Sydney',
        country: 'Australia',
        temp: 25,
        description: 'Clear Sky',
        humidity: 55,
        windSpeed: 10,
        feelsLike: 26,
        pressure: 1018,
        icon: '01d'
    },
    'paris': {
        name: 'Paris',
        country: 'France',
        temp: 14,
        description: 'Cloudy',
        humidity: 70,
        windSpeed: 11,
        feelsLike: 12,
        pressure: 1012,
        icon: '04d'
    },
    'dubai': {
        name: 'Dubai',
        country: 'UAE',
        temp: 38,
        description: 'Hot and Clear',
        humidity: 30,
        windSpeed: 5,
        feelsLike: 42,
        pressure: 1005,
        icon: '01d'
    },
    'toronto': {
        name: 'Toronto',
        country: 'Canada',
        temp: 12,
        description: 'Overcast',
        humidity: 75,
        windSpeed: 14,
        feelsLike: 10,
        pressure: 1010,
        icon: '04d'
    },
    'mumbai': {
        name: 'Mumbai',
        country: 'India',
        temp: 32,
        description: 'Humid and Warm',
        humidity: 85,
        windSpeed: 7,
        feelsLike: 38,
        pressure: 1008,
        icon: '02d'
    }
};

// Weather icon mapping
const iconMap = {
    '01d': '☀️', '01n': '🌔',
    '02d': '⛅', '02n': '☁️',
    '03d': '☁️', '03n': '☁️',
    '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌧️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
};

// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');

// Event listeners
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Search weather function
function searchWeather() {
    const city = cityInput.value.trim().toLowerCase();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    showLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
        const weatherData = mockWeatherData[city];
        
        if (weatherData) {
            displayWeather(weatherData);
            showError('');
        } else {
            showError(`Weather data not found for "${city}". Try: London, New York, Tokyo, Sydney, Paris, Dubai, Toronto, Mumbai`);
            hideWeatherInfo();
        }
        
        showLoading(false);
    }, 500);
}

// Display weather function
function displayWeather(data) {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });

    document.getElementById('cityName').textContent = `${data.name}, ${data.country}`;
    document.getElementById('date').textContent = dateStr;
    document.getElementById('temp').textContent = Math.round(data.temp) + '°C';
    document.getElementById('description').textContent = data.description;
    document.getElementById('humidity').textContent = data.humidity + '%';
    document.getElementById('windSpeed').textContent = data.windSpeed + ' km/h';
    document.getElementById('feelsLike').textContent = Math.round(data.feelsLike) + '°C';
    document.getElementById('pressure').textContent = data.pressure + ' mb';
    
    // Set weather icon
    const icon = iconMap[data.icon] || '🌤️';
    document.getElementById('weatherIcon').textContent = icon;
    document.getElementById('weatherIcon').style.fontSize = '80px';

    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');
}

// Show error message
function showError(message) {
    if (message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    } else {
        errorMessage.classList.add('hidden');
    }
}

// Hide weather info
function hideWeatherInfo() {
    weatherInfo.classList.add('hidden');
}

// Show loading spinner
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}

// Initialize with default city
window.addEventListener('load', () => {
    cityInput.value = 'London';
    searchWeather();
});
