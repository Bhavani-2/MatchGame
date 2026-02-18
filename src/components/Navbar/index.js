import './index.css'

const Navbar = props => {
  const {count, score} = props
  return (
    <li className="nav-main-container">
      <img
        className="logo-img"
        src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png "
        alt="website logo"
      />
      <div className="score-nav-container">
        <p className="score-para">
          Score: <span className="count-para">{score}</span>
        </p>
        <div className="time-container">
          <img
            className="timer-img"
            src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
            alt="timer"
          />
          <p className="count-para">{count} sec</p>
        </div>
      </div>
    </li>
  )
}

export default Navbar
