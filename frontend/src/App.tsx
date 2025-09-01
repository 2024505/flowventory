import React, { useState, useEffect } from 'react'
import './App.css'

interface Quote {
  message: string
}

function App() {
  const [quote, setQuote] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const fetchQuote = async () => {
    setLoading(true)
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(apiUrl)
      const data: Quote = await response.json()
      setQuote(data.message)
    } catch (error) {
      setQuote('Failed to fetch quote. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="app">
      <div className="quote-container">
        <h1>Daily Quote Generator</h1>
        <div className="quote-card">
          <p className="quote-text">
            {loading ? 'Loading...' : quote}
          </p>
        </div>
        <button 
          className="fetch-button" 
          onClick={fetchQuote}
          disabled={loading}
        >
          Get New Quote
        </button>
      </div>
    </div>
  )
}

export default App