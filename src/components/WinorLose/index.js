import './index.css'

const WinorLose = props => {
  const {score, onClickReset} = props
  const reset = () => {
    onClickReset()
  }
  return (
    <div className="win-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="trophy-img"
      />
      <p className="para">YOUR SCORE</p>
      <h1 className="para">{score}</h1>
      <button type="button" className="reset-button" onClick={reset}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
          className="reset-img"
        />
        Play Again
      </button>
    </div>
  )
}

export default WinorLose
