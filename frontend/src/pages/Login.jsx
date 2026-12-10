import { Link } from 'react-router-dom'

function Login() {
  return (
    <main className="auth-page">
      <div className="auth-left">
        <Link to="/" className="brand">
          STYLEMATE<span>AI.</span>
        </Link>

        <div className="auth-intro">
          <span className="auth-eyebrow">YOUR PERSONAL AI STYLIST</span>

          <h1>
            Style is a way
            <br />
            to say <span>who you are.</span>
          </h1>

          <p>
            Discover your Fashion DNA. Explore your identity.
            Let intelligence redefine your style.
          </p>
        </div>

        <div className="auth-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="art-center">
            <span>✦</span>
            <p>YOUR STYLE</p>
          </div>
          <div className="art-caption">FASHION × TECHNOLOGY</div>
        </div>

        <div className="auth-footer">
          YOUR BODY. YOUR STYLE. YOUR INTELLIGENCE.
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <div className="mobile-brand">
            <Link to="/" className="brand">
              STYLEMATE<span>AI.</span>
            </Link>
          </div>

          <span className="auth-eyebrow">WELCOME BACK</span>

          <h2>Sign in to your world.</h2>

          <p className="auth-subtitle">
            Your personalised fashion experience awaits.
          </p>

          <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="input-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>
                <a href="#forgot">Forgot password?</a>
              </div>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="auth-submit">
              Sign In <span>↗</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>NEW TO STYLEMATE?</span>
          </div>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Create one</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Login