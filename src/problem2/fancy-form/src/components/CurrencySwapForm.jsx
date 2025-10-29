import { useState, useEffect, useMemo } from 'react'
import TokenSelector from './TokenSelector'
import SwapButton from './SwapButton'
import './CurrencySwapForm.css'

const CurrencySwapForm = ({ priceData }) => {
  const [fromToken, setFromToken] = useState(null)
  const [toToken, setToToken] = useState(null)
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [isSwapping, setIsSwapping] = useState(false)
  const [errors, setErrors] = useState({})

  // Process price data to get unique tokens with latest prices
  const availableTokens = useMemo(() => {
    const tokenMap = new Map()
    
    priceData.forEach(item => {
      if (!tokenMap.has(item.currency) || new Date(item.date) > new Date(tokenMap.get(item.currency).date)) {
        tokenMap.set(item.currency, item)
      }
    })
    
    return Array.from(tokenMap.values()).sort((a, b) => a.currency.localeCompare(b.currency))
  }, [priceData])

  // Calculate exchange rate
  const exchangeRate = useMemo(() => {
    if (!fromToken || !toToken) return 0
    
    const fromPrice = fromToken.price
    const toPrice = toToken.price
    
    if (fromPrice === 0) return 0
    
    return toPrice / fromPrice
  }, [fromToken, toToken])

  // Calculate to amount when from amount changes
  useEffect(() => {
    if (fromAmount && exchangeRate > 0) {
      const calculatedAmount = (parseFloat(fromAmount) * exchangeRate).toFixed(6)
      setToAmount(calculatedAmount)
    } else {
      setToAmount('')
    }
  }, [fromAmount, exchangeRate])

  // Validate inputs
  const validateInputs = () => {
    const newErrors = {}
    
    if (!fromToken) {
      newErrors.fromToken = 'Please select a token to swap from'
    }
    
    if (!toToken) {
      newErrors.toToken = 'Please select a token to swap to'
    }
    
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      newErrors.fromAmount = 'Please enter a valid amount'
    }
    
    if (fromToken && toToken && fromToken.currency === toToken.currency) {
      newErrors.sameToken = 'Cannot swap the same token'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSwapTokens = () => {
    const tempToken = fromToken
    const tempAmount = fromAmount
    
    setFromToken(toToken)
    setToToken(tempToken)
    setFromAmount(toAmount)
    setToAmount(tempAmount)
    setErrors({})
  }

  const handleSwap = async () => {
    if (!validateInputs()) return
    
    setIsSwapping(true)
    
    // Simulate swap process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSwapping(false)
    
    // Reset form after successful swap
    setFromAmount('')
    setToAmount('')
    setErrors({})
    
    // Show success message (you could add a toast notification here)
    alert(`Successfully swapped ${fromAmount} ${fromToken.currency} to ${toAmount} ${toToken.currency}`)
  }

  return (
    <div className="currency-swap-form">
      <div className="swap-container">
        <div className="token-input-section">
          <div className="input-group">
            <label className="input-label">From</label>
            <div className="token-input">
              <TokenSelector
                tokens={availableTokens}
                selectedToken={fromToken}
                onTokenSelect={setFromToken}
                placeholder="Select token"
                error={errors.fromToken}
              />
              <input
                type="number"
                className="amount-input"
                placeholder="0.00"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                min="0"
                step="any"
              />
            </div>
            {errors.fromAmount && <span className="error-message">{errors.fromAmount}</span>}
          </div>

          <button 
            className="swap-tokens-btn"
            onClick={handleSwapTokens}
            disabled={!fromToken || !toToken}
            title="Swap tokens"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="input-group">
            <label className="input-label">To</label>
            <div className="token-input">
              <TokenSelector
                tokens={availableTokens}
                selectedToken={toToken}
                onTokenSelect={setToToken}
                placeholder="Select token"
                error={errors.toToken}
              />
              <input
                type="number"
                className="amount-input"
                placeholder="0.00"
                value={toAmount}
                onChange={(e) => setToAmount(e.target.value)}
                min="0"
                step="any"
                readOnly
              />
            </div>
          </div>
        </div>

        {exchangeRate > 0 && fromToken && toToken && (
          <div className="exchange-rate">
            <span>1 {fromToken.currency} = {exchangeRate.toFixed(6)} {toToken.currency}</span>
          </div>
        )}

        {errors.sameToken && (
          <div className="error-message global-error">{errors.sameToken}</div>
        )}

        {/* <SwapButton
          onSwap={handleSwap}
          isSwapping={isSwapping}
          disabled={!fromToken || !toToken || !fromAmount || parseFloat(fromAmount) <= 0}
        /> */}
      </div>
    </div>
  )
}

export default CurrencySwapForm
