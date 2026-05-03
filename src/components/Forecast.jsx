const Forecast = ({ forecast, unit }) => {
  const dailyData = forecast.list.filter(item =>
    item.dt_txt.includes('12:00:00')
  )

  const convertTemp = (temp) => unit === 'C'
    ? Math.round(temp)
    : Math.round(temp * 9/5 + 32)

  return (
    <div className="glass forecast-container">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-list">
        {dailyData.map((day) => (
          <div key={day.dt} className="forecast-item">
            <p className="forecast-day">
              {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt={day.weather[0].description}
              className="forecast-icon"
            />
            <p className="forecast-temp">
              {convertTemp(day.main.temp_max)}°
              <span className="forecast-temp-min">
                / {convertTemp(day.main.temp_min)}°
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast