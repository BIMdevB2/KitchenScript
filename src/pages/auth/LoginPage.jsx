import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../../api/authApi.js";
import logoIcon from "../../assets/Small-logo-without-bg.png";
import "./AuthPage.css";
import ErrorAlert from "../../shared/ui/ErrorAlert.jsx";
import { createApiError, ERROR_STATUS } from "../../api/errorsApi.js";


function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await loginUser(email, password);
      navigate("/");
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-card__aside">
          <div className="auth-aside__brand">
            <span className="auth-aside__logo">
              <img src={logoIcon} alt="" className="auth-aside__logo-img" />
            </span>
            <div className="auth-aside__brand-text">
              <span className="auth-aside__brand-name">
                <strong>Kitchen</strong>
                <em>Script</em>
              </span>
              <span className="auth-aside__brand-tag">&gt; npm run cook</span>
            </div>
          </div>

          <div className="auth-aside__content">
            <h2 className="auth-aside__title">
              Good food.
              <br />
              Great company.
              <br />
              Your kitchen.
            </h2>
            <p className="auth-aside__subtitle">
              Your favorite recipes, your weekly groceries, and a little everyday
              inspiration — all here.
            </p>

            <ul className="auth-aside__list">
              <li className="auth-aside__item">
                <span className="auth-aside__check" aria-hidden="true">
                  ✓
                </span>
                <span>Save the recipes you come back to</span>
              </li>
              <li className="auth-aside__item">
                <span className="auth-aside__check" aria-hidden="true">
                  ✓
                </span>
                <span>Discover new dishes by cuisine or mood</span>
              </li>
              <li className="auth-aside__item">
                <span className="auth-aside__check" aria-hidden="true">
                  ✓
                </span>
                <span>Make every meal a small occasion</span>
              </li>
            </ul>
          </div>

          <div className="auth-aside__quote-box">
            <blockquote className="auth-aside__quote">
              “The best memories are made around the table.”
            </blockquote>
            <p className="auth-aside__quote-caption">A NOTE FROM OUR KITCHEN</p>
          </div>
        </div>

        <div className="auth-card__main">
          <nav className="auth-tabs" aria-label="Authentication switch">
            <span className="auth-tabs__link is-active">Log In</span>
            <Link to="/signup" className="auth-tabs__link">
              Sign Up
            </Link>
          </nav>

          <div className="auth-header">
            <h1 className="auth-header__title">Welcome back.</h1>
            <p className="auth-header__subtitle">
              Sign in to pick up where your last good meal left off.
            </p>
          </div>

          {error &&(
            <ErrorAlert error={error} />
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label className="auth-field__label" htmlFor="login-email">
                Email address
              </label>
              <div className="auth-field__control">
                <svg
                  className="auth-field__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <input
                  id="login-email"
                  className="auth-field__input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-field__label" htmlFor="login-password">
                Password
              </label>
              <div className="auth-field__control">
                <svg
                  className="auth-field__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <input
                  id="login-password"
                  className="auth-field__input"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="auth-field__toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="auth-options">
              <label className="auth-checkbox" htmlFor="login-remember">
                <input
                  id="login-remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="auth-link"
                onClick={() =>
                  setError(createApiError(ERROR_STATUS.BAD_REQUEST, "Password reset is not available in this demo."))
                }
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="auth-submit" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="auth-footer">
            New to the kitchen?{" "}
            <Link to="/signup" className="auth-link">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default LoginPage;