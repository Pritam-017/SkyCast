# SkyCast - Weather App

A simple, fast, and beautiful weather application built with pure HTML, CSS, and JavaScript.

## 🌟 Features

- **Real-time Weather Data**: Get current weather conditions for any city worldwide
- **Instant Search**: Search for weather by city name
- **Key Information**: Display temperature, weather description, humidity, and wind speed
- **Weather Icons**: Visual weather indicators with emojis
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Clean UI**: Modern, minimalist interface with smooth animations

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- OpenWeatherMap API Key (get one for free at [openweathermap.org](https://openweathermap.org/api))

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Get your API Key**:
   - Visit [openweathermap.org](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key
3. **Update the API Key**:
   - Open `script.js`
   - Replace the `API_KEY` value with your own
4. **Open `index.html`** in your browser

That's it! Your weather app is ready to use.

## 📁 File Structure

```
SkyCast/
├── index.html       # Main HTML file
├── style.css        # Styling and responsive design
├── script.js        # JavaScript logic and API integration
└── README.md        # Documentation
```

## 🎮 How to Use

1. Open the app in your browser
2. Type a city name in the search box
3. Press Enter or click the Search button
4. View the current weather information for that city

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, animations, gradients
- **JavaScript (ES6+)**: Async/await, fetch API
- **OpenWeatherMap API**: Real weather data

## 📡 API Integration

The app uses the OpenWeatherMap API to fetch weather data:
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Parameters**: City name, API key, units (metric)

## 💡 Features Explained

### Search Functionality
- Type any city name and instantly get weather data
- Press Enter or click Search button
- Error handling for invalid city names

### Weather Display
- **Temperature**: Current temperature in Celsius
- **Description**: Weather condition (Clear, Cloudy, Rainy, etc.)
- **Humidity**: Percentage of moisture in air
- **Wind Speed**: Speed in meters per second

### Responsive Design
- Auto-adjusts layout for all screen sizes
- Touch-friendly buttons and inputs
- Smooth animations and transitions

## 🎨 Color Scheme

- Primary: Deep blue (#1e3c72)
- Secondary: Sky blue (#2a5298)
- Accent: Coral red (#ff6b6b)
- Background: Purple gradient

## 🔧 Customization

### Change API Key
Edit `script.js` line 1:
```javascript
const API_KEY = 'YOUR_API_KEY_HERE';
```

### Modify Colors
Edit `style.css` root variables:
```css
:root {
    --primary-color: #1e3c72;
    --secondary-color: #2a5298;
    --accent-color: #ff6b6b;
}
```

### Change Default City
Edit `script.js` last line:
```javascript
searchInput.value = 'Indore';
```

## ⚠️ Limitations

- Requires active internet connection
- OpenWeatherMap free tier has rate limits (60 calls/minute)
- Shows current weather only (no historical data)

## 🤝 Contributing

Feel free to fork, modify, and improve this project!


## 📧 Support

For issues or questions:
1. Check the browser console (F12) for error messages
2. Verify your API key is valid and active
3. Ensure the city name is spelled correctly
4. Check your internet connection

## 🌍 Get Your Free API Key

Visit [OpenWeatherMap](https://openweathermap.org/api) and:
1. Click "Sign Up"
2. Create a free account
3. Go to API keys section
4. Copy your key
5. Paste it into `script.js`

Enjoy checking the weather! 🌤️
