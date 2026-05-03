import { useState, useEffect } from 'react'

const SearchBar = ({ onSearch, onLocationSearch }) => {
  const [city, setCity] = useState('')
  const [recentSearches, setRecentSearches] = useState([])

  // Load recent searches from localStorage when component mounts
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  const saveSearch = (cityName) => {
    // Remove duplicate if exists, add to front, keep only 5
    const updated = [
      cityName,
      ...recentSearches.filter(c => c.toLowerCase() !== cityName.toLowerCase())
    ].slice(0, 5)

    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim() === '') return
    const trimmed = city.trim()
    onSearch(trimmed)
    saveSearch(trimmed)
    setCity('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit(e)
  }

  const handleRecentClick = (cityName) => {
    onSearch(cityName)
    saveSearch(cityName)
  }

  const clearRecent = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  return (
    <div className="search-wrapper">
      <div className="glass search-bar">
        <input
          type="text"
          placeholder="🔍 Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-input"
        />
        <button onClick={handleSubmit} className="search-btn">
          Search
        </button>
        <button onClick={onLocationSearch} className="location-btn" title="Use my location">
          📍
        </button>
      </div>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="recent-searches">
          <div className="recent-header">
            <span className="recent-label">Recent</span>
            <button onClick={clearRecent} className="clear-btn">Clear</button>
          </div>
          <div className="recent-chips">
            {recentSearches.map((item, index) => (
              <button
                key={index}
                className="chip"
                onClick={() => handleRecentClick(item)}
              >
                🕐 {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchBar