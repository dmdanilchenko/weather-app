import React, {useState} from "react";
import styled from "styled-components";
import {GlobalStyle} from "./styles/GlobalStyles";
import type {WeatherApiResponse} from "./types/WeatherApiResponse";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import Loader from "./components/Loader";

const AppContainer = styled.div`
  text-align: center;
  width: 400px;
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;


const App: React.FC = () => {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<WeatherApiResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const fetchWeather = async () => {
        try {
            setLoading(true);
            setError("");
            setWeather(null);

            // 1. Fetch coordinates for the city
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
            );
            const geoData = await geoRes.json();
            if (!geoData.results || geoData.results.length === 0) {
                throw new Error("City not found");
            }
            const {latitude, longitude} = geoData.results[0];

            // 2. Fetch current weather from Open-Meteo
            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius`
            );
            if (!weatherRes.ok) {
                throw new Error("Weather fetch failed");
            }
            const weatherData = await weatherRes.json();

            // 3. Set data
            setWeather(weatherData);
        } catch (err) {
            setError("City not found or unable to fetch weather.");
            console.error(err);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <GlobalStyle/>
            <AppContainer>
                <h1>🌤 Weather App</h1>
                <SearchBar city={city} setCity={setCity} onSearch={fetchWeather}/>

                {loading && <Loader/>}
                {error && <ErrorMessage message={error}/>}
                {weather && <WeatherCard weather={weather}/>}
            </AppContainer>
        </>
    );
};

export default App;