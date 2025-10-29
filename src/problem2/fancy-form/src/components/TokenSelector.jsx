import { useState, useRef, useEffect } from 'react'
import './TokenSelector.css'

const TokenSelector = ({ tokens, selectedToken, onTokenSelect, placeholder, error }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const dropdownRef = useRef(null)
  const searchRef = useRef(null)

  // Filter tokens based on search term
  const filteredTokens = tokens.filter(token =>
    token.currency.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [isOpen])

  const handleTokenSelect = (token) => {
    onTokenSelect(token)
    setIsOpen(false)
    setSearchTerm('')
  }

  const handleToggle = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      setSearchTerm('')
    }
  }

  return (
    <div className="token-selector" ref={dropdownRef}>
      <button
        className={`token-selector-button ${error ? 'error' : ''}`}
        onClick={handleToggle}
        type="button"
      >
        {selectedToken ? (
          <div className="selected-token">
            <img
              src={`/src/assets/tokens/${selectedToken.currency}.svg`}
              alt={selectedToken.currency}
              className="token-icon"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
            <span className="token-symbol">{selectedToken.currency}</span>
          </div>
        ) : (
          <span className="placeholder">{placeholder}</span>
        )}
        <svg
          className={`dropdown-arrow ${isOpen ? 'open' : ''}`}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="token-dropdown">
          <div className="search-container">
            <input
              ref={searchRef}
              type="text"
              placeholder="Search tokens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="token-search"
            />
          </div>
          
          <div className="token-list">
            {filteredTokens.length > 0 ? (
              filteredTokens.map((token) => (
                <button
                  key={token.currency}
                  className="token-option"
                  onClick={() => handleTokenSelect(token)}
                  type="button"
                >
                  <img
                    src={`/src/assets/tokens/${token.currency}.svg`}
                    alt={token.currency}
                    className="token-icon"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                  <div className="token-info">
                    <span className="token-symbol">{token.currency}</span>
                    <span className="token-price">${token.price.toFixed(4)}</span>
                  </div>
                </button>
              ))
            ) : (
              <div className="no-tokens">No tokens found</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default TokenSelector
