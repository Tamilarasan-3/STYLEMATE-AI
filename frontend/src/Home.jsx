import './App.css'

function App() {
  return (
    <main className="app">
      <nav className="navbar">
        <a href="#" className="brand">
          STYLEMATE<span>AI.</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <a href="#get-started" className="nav-button">
          Get Started ↗
        </a>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <div className="badge">
            <span className="status-dot"></span>
            YOUR PERSONAL AI STYLIST
          </div>

          <h1>
            Fashion meets
            <br />
            <span>Intelligence.</span>
          </h1>

          <p className="hero-description">
            Discover your perfect style with AI.
            Understand your body, explore your colours,
            and create outfits that define you.
          </p>

          <div className="hero-actions">
            <a href="#get-started" className="primary-button">
              Discover Your Style <span>↗</span>
            </a>

            <a href="#features" className="secondary-button">
              Explore Features
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> Designed around YOU. Powered by AI.
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow"></div>

          <div className="fashion-card">
            <div className="card-top">
              <span>STYLE ANALYSIS</span>
              <span className="live-indicator">● LIVE</span>
            </div>

            <div className="model-placeholder">
              <div className="model-circle">
                <span>AI</span>
              </div>
              <div className="model-label">YOUR STYLE. YOUR IDENTITY.</div>
            </div>

            <div className="analysis-panel">
              <div>
                <span className="analysis-label">STYLE PROFILE</span>
                <h3>Discover Your Fashion DNA</h3>
              </div>
              <span className="analysis-icon">✦</span>
            </div>

            <div className="color-row">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            ✦ AI Style Analysis
          </div>

          <div className="floating-tag tag-two">
            ◉ Personalised Fashion
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span>WHAT MAKES US DIFFERENT</span>
          <h2>Your style. <span>Reimagined.</span></h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">◉</div>
            <h3>AI Body Analysis</h3>
            <p>Understand your proportions and discover styles that complement you.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>Smart Outfit Ideas</h3>
            <p>Get personalised outfit combinations for every occasion.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">◈</div>
            <h3>Colour Intelligence</h3>
            <p>Explore colour palettes that work with your skin tone and preferences.</p>
          </article>
        </div>
      </section>

      <section className="bottom-cta" id="get-started">
        <h2>Ready to find your style?</h2>
        <p>Your fashion journey starts here.</p>
        <button className="primary-button">
          Get Started <span>↗</span>
        </button>
      </section>

      <footer id="about">
        <a href="#" className="brand">
          STYLEMATE<span>AI.</span>
        </a>
        <p>© 2026 STYLEMATE AI. Your Body. Your Style. Your Intelligence.</p>
      </footer>
    </main>
  )
}

export default App