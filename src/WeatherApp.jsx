import './weatherApp.css'
import { useState } from 'react'

export const WeatherApp = () => {

    const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
    const API_key = '' // Pegar API key
    // La temperatura está en Kelvin
    const difKelvin = 273.15

    const [city, setCity] = useState('')
    const [weatherData, setWeatherData] = useState(null)

    // Función para tomar el nombre de la ciudad en el input
    const handleCityChange = (event) => {
        setCity(event.target.value)
    }

    // Metodo de llamado a la API
    const fetchAPI = async () => {
        try {
            const res = await fetch(`${urlBase}?q=${city}&appid=${API_key}&lang=es`)
            const data = await res.json()
            setWeatherData(data);
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        fetchAPI();
    }

    return (
        <div className="container">
            <h1>Aplicación del clima</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    placeholder="Ingresá una ciudad"
                    value={city}
                    onChange={handleCityChange}
                />
                <button type="submit">Buscar</button>
            </form>

            {weatherData && (
                <div>
                    <h2>{weatherData.name}, {weatherData.sys.country}</h2>
                    <p>La temperatura actual es: {Math.floor(weatherData.main.temp - difKelvin)}°C</p>
                    <p>La condición climatica es: {weatherData.weather[0].description}</p>
                    <img
                        src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                        alt={weatherData.weather[0].description}
                    />
                </div>
            )}

        </div>
    )
}
