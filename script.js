const findBtn = document.getElementById('find');
const weatherForm = document.getElementById('weatherForm');
const userInput = document.getElementById('userInput');
const locationEl = document.getElementById('location');
const temperatureEl = document.getElementById('temperature');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const pressureEl = document.getElementById('pressure');
const conditionEl = document.getElementById('condition');

const checkWeather = async (e) => {
    e.preventDefault();
    
    if (userInput.value.trim()) {
        try {
            // Add loading state
            findBtn.disabled = true;
            findBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Loading...</span>';
            
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${userInput.value}&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`
            );
            const result = await response.json();
            
            if (result.cod === '404' || result.cod === 404) {
                alert('Invalid location. Please try another city.');
                resetButton();
            } else {
                // Update all weather information
                locationEl.innerHTML = `${result.name}, ${result.sys.country}`;
                temperatureEl.innerHTML = `${Math.round(result.main.temp)}°C`;
                humidityEl.innerHTML = `${result.main.humidity}%`;
                windEl.innerHTML = `${result.wind.speed} m/s`;
                pressureEl.innerHTML = `${result.main.pressure} hPa`;
                conditionEl.innerHTML = result.weather[0].main;
                
                // Animate cards
                const cards = document.querySelectorAll('.info-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = 'fade-up 0.6s ease-out';
                    }, index * 100);
                });
            }
            resetButton();
        } catch (error) {
            console.error(error);
            alert('An error occurred. Please try again.');
            resetButton();
        }
    } else {
        alert("Please enter a city name");
    }
};

const resetButton = () => {
    findBtn.disabled = false;
    findBtn.innerHTML = '<i class="fas fa-search"></i> <span>Search</span>';
};

weatherForm.addEventListener('submit', checkWeather);

// Allow Enter key submission
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkWeather(e);
    }
});
