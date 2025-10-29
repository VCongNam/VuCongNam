import { useState, useEffect, useMemo } from 'react'
import './App.css'
import CurrencySwapForm from './components/CurrencySwapForm'
import priceData from './assets/price.json'

function App() {
  return (
    <div className="app">
      <div className="app-header">
        <h1>Currency Swap</h1>
        <p>Exchange your digital assets instantly</p>
      </div>
      <CurrencySwapForm priceData={priceData} />
    </div>
  )
}

export default App
