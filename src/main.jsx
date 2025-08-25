
import './index.css'
import.meta.env.VITE_WEATHER_API_KEY
import React, { useState, useEffect } from 'react';

const WeatherApp = () => {
    const [weather, setWeather] = useState(null);
    const [city, setCity] = useState('London'); 
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    useEffect(() => {
        const fetchWeather = async () => {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
            const data = await response.json();
            setWeather(data);
        };
        fetchWeather();
    }, [city]);

    return(
        <div>
            <h1>Weather App</h1>
            <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)} placeholder= "Enter City"/>
            {weather && (
                <div>
                    <h2>{weather.name}</h2>
                    <p>Temperature: {weather.main.temp} °C</p>
                    <p>Weather: {weather.weather[0].description}</p>
                </div>
            )}
        </div>
    );
};

export default WeatherApp;