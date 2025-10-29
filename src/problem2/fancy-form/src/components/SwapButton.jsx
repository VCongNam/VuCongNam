import './SwapButton.css'

const SwapButton = ({ onSwap, isSwapping, disabled }) => {
  return (
    <button
      className={`swap-button ${isSwapping ? 'swapping' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={onSwap}
      disabled={disabled || isSwapping}
      type="button"
    >
      {isSwapping ? (
        <div className="swap-loading">
          <div className="spinner"></div>
          <span>Swapping...</span>
        </div>
      ) : (
        <span>Swap</span>
      )}
    </button>
  )
}

export default SwapButton
