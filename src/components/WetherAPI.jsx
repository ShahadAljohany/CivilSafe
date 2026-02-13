import { useState, useEffect, useRef } from 'react';
import './WetherAPI.css';

function WetherAPI() {
    const [weather, setWeather] = useState(null);
    const [city, setCity] = useState([]);
    const [selectedCity, setSelectedCity] = useState(null);
    const [searchType, setSearchType] = useState('');
    const [loading, setLoading] = useState(false);
    const [searchLoading, setSearchLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const skipFetchRef = useRef(false);

    useEffect(() => {
        // If a city was just selected, skip the suggestions fetch once.
        if (skipFetchRef.current) {
            skipFetchRef.current = false;
            setShowDropdown(false);
            setSearchLoading(false);
            return;
        }

        if (searchType.length < 1) {
            setShowDropdown(false);
            setCity([]);
            return;
        }
        setSearchLoading(true);

        const timer = setTimeout(() => {
            fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchType}&count=5&language=en&format=json`)
                .then(response => response.json())
                .then(data => {
                    if (data.results) {
                        setShowDropdown(true);
                        setCity(data.results);
                    } else {
                        setCity([]);
                        setShowDropdown(false);
                    }
                    setLoading(false);
                })
                .catch(error => {
                    console.error('Error fetching city data:', error);
                    setCity([]);
                    setSearchLoading(false);
                })
                .finally(() => {
                    setSearchLoading(false);
                });
        }, 500);
        return () => clearTimeout(timer);
    }, [searchType]);

    const fetchWeather = (city) => {
        setShowDropdown(false);
        setLoading(true);
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`)
            .then(response => response.json())
            .then(data => {
                setWeather({
                    temperature: data.current_weather.temperature,
                    windSpeed: data.current_weather.windspeed,
                    weathercode: data.current_weather.weathercode,
                    time: data.current_weather.time
                });
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching weather data:', error);
                setLoading(false);
            });
    };
    const handleCitySelect = (city) => {
        // mark to skip the next suggestions fetch triggered by setting searchType
        skipFetchRef.current = true;
        setShowDropdown(false);
        setSelectedCity(city);
        setSearchType(city.name);
        fetchWeather(city);
    };

    const getWeatherDescription = (code) => {
        const weatherCodes = {
            0: '☀️ Clear sky',
            1: '🌤️ Mainly clear',
            2: '⛅ Partly cloudy',
            3: '☁️ Overcast',
            45: '🌫️ Foggy',
            48: '🌫️ Depositing rime fog',
            51: '🌦️ Light drizzle',
            53: '🌦️ Moderate drizzle',
            55: '🌧️ Dense drizzle',
            61: '🌧️ Slight rain',
            63: '🌧️ Moderate rain',
            65: '🌧️ Heavy rain',
            71: '🌨️ Slight snow',
            73: '🌨️ Moderate snow',
            75: '❄️ Heavy snow',
            77: '🌨️ Snow grains',
            80: '🌦️ Slight rain showers',
            81: '🌧️ Moderate rain showers',
            82: '⛈️ Violent rain showers',
            85: '🌨️ Slight snow showers',
            86: '❄️ Heavy snow showers',
            95: '⛈️ Thunderstorm',
            96: '⛈️ Thunderstorm with slight hail',
            99: '⛈️ Thunderstorm with heavy hail'
        };
        return weatherCodes[code] || '🌍 Unknown';
    };

    return (
        <div className="weather-container">
            <div className="weather-card">
                <h1 className="weather-title">Weather Forecast</h1>

                <div className="search-container-api">
                    <input
                        type="text"
                        className="search-input-api"
                        placeholder="Search for a city..."
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value) }
                    />
                    {searchLoading && <div className="search-loader">Searching...</div>}

                    {showDropdown && city.length > 0 && (
                        <div className="dropdown">
                            {city.map((c, index) => (
                                <div
                                    key={index}
                                    className="dropdown-item"
                                    onMouseDown={(e) => { e.preventDefault(); handleCitySelect(c); }}
                                >
                                    <div className="city-name">{c.name}</div>
                                    <div className="city-details">
                                        {c.admin1 && `${c.admin1}, `}{c.country}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {loading && <div className="loader">Loading weather data...</div>}

                {weather && selectedCity && !loading && (
                    <div className="weather-info">
                        <div className="city-header">
                            <h2>{selectedCity.name}</h2>
                            <p className="city-location">
                                {selectedCity.admin1 && `${selectedCity.admin1}, `}{selectedCity.country}
                            </p>
                        </div>

                        <div className="weather-main">
                            <div className="temperature-display">
                                {weather.temperature}°C
                            </div>
                            <div className="weather-condition">
                                {getWeatherDescription(weather.weathercode)}
                            </div>
                        </div>

                        <div className="weather-details">
                            <div className="detail-item">
                                <span className="detail-label">💨 Wind Speed</span>
                                <span className="detail-value">{weather.windSpeed} km/h</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">🕒 Updated</span>
                                <span className="detail-value">
                                    {new Date(weather.time).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {!weather && !loading && (
                    <div className="empty-state">
                        <div className="empty-icon">🌤️</div>
                        <p>Search for a city to see the weather</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default WetherAPI;

