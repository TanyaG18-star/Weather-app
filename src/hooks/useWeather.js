import { useState } from 'react'
import {
  fetchWeatherByCity,
  fetchForecastByCity,
  fetchWeatherByCoords,
} from '../services/weatherService'

const useWeather = () => {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getWeather = async (city) => {
    setLoading(true)
    setError(null)
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchWeatherByCity(city),
        fetchForecastByCity(city),
      ])
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError('City not found. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getWeatherByLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }
    setLoading(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        try {
          const weatherData = await fetchWeatherByCoords(latitude, longitude)
          const forecastData = await fetchForecastByCity(weatherData.name)
          setWeather(weatherData)
          setForecast(forecastData)
        } catch (err) {
          setError('Could not fetch weather for your location.')
        } finally {
          setLoading(false)
        }
      },
      () => {
        setError('Location access denied. Please search manually.')
        setLoading(false)
      }
    )
  }

  return { weather, forecast, loading, error, getWeather, getWeatherByLocation }
}

export default useWeather