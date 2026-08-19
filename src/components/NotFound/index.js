import {Link} from 'react-router-dom'
import {FiArrowLeft, FiHome, FiCompass} from 'react-icons/fi'
import './index.css'

const NotFound = () => (
  <main className="not-found-page">
    <div className="not-found-glow not-found-glow-one" />
    <div className="not-found-glow not-found-glow-two" />

    <div className="not-found-grid" />

    <section className="not-found-content">
      <div className="not-found-top">
        <div className="not-found-brand-mark">
          <span />
          <span />
        </div>

        <div>
          <span className="not-found-brand">JOBBY</span>
          <span className="not-found-brand-subtitle">
            CAREER INTELLIGENCE
          </span>
        </div>
      </div>

      <div className="not-found-main">
        <div className="not-found-number">
          <span>4</span>
          <span className="not-found-zero">
            <FiCompass />
          </span>
          <span>4</span>
        </div>

        <div className="not-found-visual">
          <div className="not-found-orbit not-found-orbit-one" />
          <div className="not-found-orbit not-found-orbit-two" />

          <div className="not-found-image-frame">
            <img
              src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
              alt="not found"
              className="not-found-image"
            />
          </div>

          <div className="not-found-status">
            <span className="not-found-status-dot" />
            <div>
              <span>PAGE STATUS</span>
              <strong>NOT FOUND</strong>
            </div>
          </div>
        </div>

        <div className="not-found-copy">
          <span className="not-found-kicker">SYSTEM MESSAGE / 404</span>

          <h1>
            This path
            <br />
            <span>doesn't exist.</span>
          </h1>

          <p>
            We couldn't find the page you're looking for. It may have moved,
            expired, or never existed in the first place.
          </p>

          <Link to="/" className="not-found-button">
            <FiHome />
            <span>Return Home</span>
            <FiArrowLeft className="not-found-arrow" />
          </Link>
        </div>
      </div>

      <div className="not-found-footer">
        <span>JOBBY / 404</span>

        <span className="not-found-footer-line" />

        <span>CAREER INTELLIGENCE PLATFORM</span>
      </div>
    </section>
  </main>
)

export default NotFound