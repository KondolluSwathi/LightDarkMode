import {Component} from 'react'
import './index.css'

class LightDarkMode extends Component {
  state = {isDarkMode: true}

  changeModeButton = () => {
    this.setState(prevState => ({isDarkMode: !prevState.isDarkMode}))
  }

  render() {
    const {isDarkMode} = this.state
    const text = isDarkMode ? 'Light Mode' : 'Dark Mode'
    const modeClassName = isDarkMode ? 'dark-mode-card' : 'light-mode-card'
    return (
      <div className="bg-container">
        <div className={`${modeClassName} card-container`}>
          <h1 className="main-heading">Click To Change Mode</h1>
          <button
            type="button"
            onClick={this.changeModeButton}
            className="button"
          >
            {text}
          </button>
        </div>
      </div>
    )
  }
}

export default LightDarkMode
