import './App.css'
import { useEffect, useState } from 'react'
import useWeather from './hooks/useWeather'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import Forecast from './components/Forecast'
import Loader from './components/Loader'

const getWeatherTheme = (condition) => {
  const c = condition.toLowerCase()
  return c
}

function App() {
  const { weather, forecast, loading, error, getWeather, getWeatherByLocation } = useWeather()
  const [unit, setUnit] = useState('C')

  useEffect(() => {
    if (!weather) return
    const condition = weather.weather[0].main
    const theme = getWeatherTheme(condition)
    document.body.className = `weather-${theme}`
  }, [weather])

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>

      <SearchBar onSearch={getWeather} onLocationSearch={getWeatherByLocation} />

      {loading && <Loader />}
      {error && <div className="glass error-box">⚠️ {error}</div>}

      {weather && !loading && (
        <>
          <div className="animate">
            <WeatherCard
              weather={weather}
              unit={unit}
              onToggleUnit={setUnit}
            />
          </div>
          {forecast && (
            <div className="animate" style={{ animationDelay: '0.15s', opacity: 0 }}>
              <Forecast forecast={forecast} unit={unit} />
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App