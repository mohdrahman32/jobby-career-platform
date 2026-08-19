import {Link} from 'react-router-dom'
import {FiArrowUpRight, FiSearch, FiMapPin, FiBriefcase} from 'react-icons/fi'
import Header from '../Header'
import './index.css'

const Home = () => (
  <>
  <Header />
  <div className="home-page page-reveal">
    <div className="home-ambient home-ambient-one" />
    <div className="home-ambient home-ambient-two" />

    <main className="home-main">
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-pulse" />
            <span>THE NEXT MOVE STARTS HERE</span>
          </div>

          <h1 className="hero-heading">
            Find work that
            <br />
            <span className="gradient-text">moves you forward.</span>
          </h1>

          <p className="hero-description">
            Discover opportunities from companies around the world and
            connect with the role that fits your ambition, skills, and future.
          </p>

          <div className="hero-actions">
            <Link to="/jobs" className="find-jobs-button">
              <span>Find Jobs</span>
              <span className="button-icon">
                <FiArrowUpRight />
              </span>
            </Link>

            <div className="hero-meta">
              <div className="hero-meta-item">
                <FiBriefcase />
                <span>Curated opportunities</span>
              </div>

              <div className="hero-meta-item">
                <FiSearch />
                <span>Smart job discovery</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit visual-orbit-one" />
          <div className="visual-orbit visual-orbit-two" />

          <div className="visual-glow" />

          <div className="hero-image-frame">
            <div className="frame-top-line">
              <span />
              <span />
              <span />
            </div>

            <img
              src="https://assets.ccbp.in/frontend/react-js/home-lg-bg.png"
              alt="find jobs"
              className="hero-image"
            />

            <div className="image-overlay" />
          </div>

          <div className="floating-card floating-card-location">
            <div className="floating-icon">
              <FiMapPin />
            </div>
            <div>
              <span className="floating-label">OPPORTUNITIES</span>
              <strong>Worldwide</strong>
            </div>
          </div>

          <div className="floating-card floating-card-status">
            <span className="status-dot" />
            <span>CAREER MODE</span>
            <strong>ACTIVE</strong>
          </div>
        </div>
      </section>

      <section className="home-bottom-strip">
        <div className="bottom-intro">
          <span>01</span>
          <p>YOUR CAREER, REIMAGINED</p>
        </div>

        <div className="bottom-line" />

        <p className="bottom-copy">
          Search with purpose. Explore with confidence. Find the opportunity
          that takes your next chapter somewhere better.
        </p>
      </section>
    </main>
  </div>
  </>
)

export default Home