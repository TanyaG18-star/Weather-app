const WeatherCard = ({ weather, unit, onToggleUnit }) => {
  const { name, main, weather: conditions, wind, sys, timezone } = weather

  const iconUrl = `https://openweathermap.org/img/wn/${conditions[0].icon}@2x.png`

  // ✅ timezone is at root level, not inside sys
  const userOffsetMs = new Date().getTimezoneOffset() * 60 * 1000
  const offsetMs = timezone * 1000
  const cityTime = new Date(Date.now() + userOffsetMs + offsetMs)

  const localDateString = cityTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const localTimeString = cityTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  const formatSunTime = (unix) => {
    const d = new Date((unix + timezone) * 1000 + userOffsetMs)
    return d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  // Temperature
  const toF = (c) => Math.round(c * 9 / 5 + 32)
  const displayTemp = unit === 'C' ? Math.round(main.temp) : toF(main.temp)
  const displayFeels = unit === 'C' ? Math.round(main.feels_like) : toF(main.feels_like)

  return (
    <div className="glass weather-card">

      {/* Unit Toggle */}
      <div className="unit-toggle">
        <button
          className={`unit-btn ${unit === 'C' ? 'active' : ''}`}
          onClick={() => onToggleUnit('C')}
        >°C</button>
        <button
          className={`unit-btn ${unit === 'F' ? 'active' : ''}`}
          onClick={() => onToggleUnit('F')}
        >°F</button>
      </div>

      {/* Location */}
      <div className="weather-location">
        <h2>{name}, {sys.country}</h2>
        <p className="weather-date">{localDateString}</p>
        <p className="local-time">🕐 Local time: {localTimeString}</p>
      </div>

      {/* Icon + Temp */}
      <div className="weather-main">
        <img src={iconUrl} alt={conditions[0].description} />
        <div className="weather-temp">
          <span className="temp-number">{displayTemp}°</span>
          <span className="temp-unit">{unit}</span>
        </div>
      </div>

      {/* Description */}
      <p className="weather-desc">
        {conditions[0].description.charAt(0).toUpperCase() +
          conditions[0].description.slice(1)}
      </p>

      {/* Details */}
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <span className="detail-value">{main.humidity}%</span>
          <span className="detail-label">Humidity</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🌬️</span>
          <span className="detail-value">{Math.round(wind.speed)} m/s</span>
          <span className="detail-label">Wind</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🌡️</span>
          <span className="detail-value">{displayFeels}°</span>
          <span className="detail-label">Feels Like</span>
        </div>
      </div>

      {/* Sunrise & Sunset */}
      <div className="sun-times">
        <div className="sun-item">
          <span className="sun-icon">🌅</span>
          <span className="sun-label">Sunrise</span>
          <span className="sun-time">{formatSunTime(sys.sunrise)}</span>
        </div>
        <div className="sun-divider"></div>
        <div className="sun-item">
          <span className="sun-icon">🌇</span>
          <span className="sun-label">Sunset</span>
          <span className="sun-time">{formatSunTime(sys.sunset)}</span>
        </div>
      </div>

    </div>
  )
}

export default WeatherCard