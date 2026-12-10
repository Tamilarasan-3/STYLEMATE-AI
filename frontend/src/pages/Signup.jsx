import { Link } from 'react-router-dom'

function Signup() {
  return (
    <main className="auth-page">
      <div className="auth-left">
        <Link to="/" className="brand">
          STYLEMATE<span>AI.</span>
        </Link>

        <div className="auth-intro">
          <span className="auth-eyebrow">YOUR STYLE JOURNEY STARTS HERE</span>

          <h1>
            Don't follow
            <br />
            trends. <span>Create them.</span>
          </h1>

          <p>
            Create your account and discover a fashion
            experience designed around your identity.
          </p>
        </div>

        <div className="auth-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="art-center">
            <span>✦</span>
            <p>YOUR STYLE</p>
          </div>
          <div className="art-caption">DISCOVER YOUR FASHION DNA</div>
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

          <span className="auth-eyebrow">CREATE YOUR ACCOUNT</span>

          <h2>Let's get started.</h2>

          <p className="auth-subtitle">
            Build your personal fashion identity with AI.
          </p>

          <form
            className="auth-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="input-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="signup-email">Email address</label>
              <input
                id="signup-email"
                type="email"
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="signup-password">Create password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="Minimum 8 characters"
                minLength="8"
                required
              />
            </div>

            <button type="submit" className="auth-submit">
              Create Account <span>↗</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Signup