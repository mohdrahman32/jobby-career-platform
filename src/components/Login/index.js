import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import {
  FiArrowRight,
  FiLock,
  FiUser,
  FiShield,
  FiActivity,
} from 'react-icons/fi'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})

    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showSubmitError: true,
      errorMsg,
    })
  }

  submitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state

    const userDetails = {
      username,
      password,
    }

    const apiUrl = 'https://apis.ccbp.in/login'

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      if (response.ok === true) {
        this.onSubmitSuccess(data.jwt_token)
      } else {
        this.onSubmitFailure(data.error_msg)
      }
    } catch (error) {
      this.onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  render() {
    const {
      username,
      password,
      showSubmitError,
      errorMsg,
    } = this.state

    if (Cookies.get('jwt_token')) {
      return <Redirect to="/" />
    }

    return (
      <main className="login-page">
        <div className="login-noise" />

        <div className="login-grid" />

        <div className="login-grid-glow login-grid-glow-one" />
        <div className="login-grid-glow login-grid-glow-two" />

        <div className="login-layout">
          <section className="login-brand-panel">
            <div className="login-brand-top">
              <div className="login-brand-mark">
                <span className="brand-mark-orbit" />
                <span className="brand-mark-dot" />
                <span className="brand-mark-line" />
              </div>

              <div className="login-brand-copy">
                <span className="login-brand-name">JOBBY</span>
                <span className="login-brand-tagline">
                  CAREER INTELLIGENCE
                </span>
              </div>
            </div>

            <div className="login-message">
              <span className="login-overline">
                <span className="login-live-dot" />
                YOUR NEXT MOVE STARTS HERE
              </span>

              <h1>
                Your next
                <br />
                <span className="gradient-text">opportunity</span>
                <br />
                starts here.
              </h1>

              <p>
                Search smarter. Discover better opportunities. Build the
                career you actually want.
              </p>
            </div>

            <div className="login-visual">
              <div className="login-orbit login-orbit-one" />
              <div className="login-orbit login-orbit-two" />
              <div className="login-orbit login-orbit-three" />

              <div className="login-image-container">
                <div className="login-image-frame-line" />

                <img
                  src="https://cdn.corenexis.com/f/UE45sg5qFDx.png"
                  alt="website login"
                />

                <div className="login-image-overlay" />
              </div>

              <div className="login-floating-tag login-floating-tag-one">
                <span className="login-status-dot" />

                <div>
                  <small>ACCESS</small>
                  <strong>CAREER MODE</strong>
                </div>
              </div>

              <div className="login-floating-tag login-floating-tag-two">
                <FiArrowRight />

                <div>
                  <small>SYSTEM STATUS</small>
                  <strong>READY</strong>
                </div>
              </div>

              <div className="login-data-card">
                <FiActivity />

                <div>
                  <span>OPPORTUNITIES</span>
                  <strong>ONLINE</strong>
                </div>
              </div>
            </div>

            <div className="login-brand-footer">
              <span>JOBBY / 01</span>

              <span className="login-footer-line" />

              <span>CAREER INTELLIGENCE PLATFORM</span>
            </div>
          </section>

          <section className="login-form-panel">
            <div className="login-form-card">
              <div className="login-card-top-line" />

              <div className="login-card-header">
                <div>
                  <span className="login-card-kicker">
                    <FiShield />
                    SECURE ACCESS
                  </span>

                  <h2>Welcome back.</h2>

                  <p>Sign in to continue your job search.</p>
                </div>

                <div className="login-card-number">
                  <span>ACCESS</span>
                  <strong>01</strong>
                </div>
              </div>

              <form onSubmit={this.submitForm} className="login-form">
                <div className="login-field">
                  <label htmlFor="username">Username</label>

                  <div className="login-input-wrapper">
                    <FiUser className="login-input-icon" />

                    <input
                      type="text"
                      id="username"
                      value={username}
                      onChange={this.onChangeUsername}
                      placeholder="Enter your username"
                    />

                    <span className="input-focus-line" />
                  </div>
                </div>

                <div className="login-field">
                  <label htmlFor="password">Password</label>

                  <div className="login-input-wrapper">
                    <FiLock className="login-input-icon" />

                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={this.onChangePassword}
                      placeholder="Enter your password"
                    />

                    <span className="input-focus-line" />
                  </div>
                </div>

                <button type="submit" className="login-submit-button">
                  <span>Sign In</span>

                  <span className="login-submit-icon">
                    <FiArrowRight />
                  </span>
                </button>

                {showSubmitError && (
                  <p className="login-error-message">
                    <span>!</span>
                    {errorMsg}
                  </p>
                )}
              </form>

              <div className="login-card-footer">
                <span className="login-footer-line" />

                <span>AUTHENTICATED ENVIRONMENT</span>

                <span className="login-footer-line" />
              </div>
            </div>

            <div className="login-security-note">
              <span className="security-dot" />
              <span>ENCRYPTED SESSION / JOBBY SYSTEM</span>
            </div>
          </section>
        </div>
      </main>
    )
  }
}

export default Login