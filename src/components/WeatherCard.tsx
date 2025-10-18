import React from "react";
import styled from "styled-components";
import type {WeatherApiResponse} from "../types/WeatherApiResponse";
const Card = styled.div`
  background: #f1f5f9;
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
`;

const Temp = styled.p`
  font-size: 48px;
  color: #1e40af;
  margin: 10px 0;
`;

const Desc = styled.p`
  color: #475569;
  font-size: 18px;
  margin: 0 0 8px;
`;

const weatherCodeDescriptions: { [code: number]: string } = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
};

interface Props {
    weather: WeatherApiResponse;
}

const WeatherCard: React.FC<Props> = ({weather}) => (
    <Card>
        <Temp>{Math.round(weather?.current_weather?.temperature) + weather?.current_weather_units?.temperature}</Temp>
        <Desc>{weatherCodeDescriptions[weather?.current_weather?.weathercode]}</Desc>
        <Desc>
            <strong>{'Wind Direction: '}</strong>
            {weather?.current_weather?.winddirection + weather?.current_weather_units?.winddirection}
        </Desc>
        <Desc>
            <strong>{'Wind Speed: '}</strong>
            {weather?.current_weather?.windspeed + ' ' + weather?.current_weather_units?.windspeed}
        </Desc>
    </Card>
);

export default WeatherCard;
