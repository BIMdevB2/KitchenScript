import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signupUser } from "../../api/authApi.js";
import logoIcon from "../../assets/image/Small-logo-without-bg.png";
import "./AuthPage.css";

const CUISINE_OPTIONS = [
  "Italian",
  "French",
  "Japanese",
  "Mexican",
  "Mediterranean",
  "Indian",
  "Thai",
  "Other",
];

function SignupPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [favoriteCuisine, setFavoriteCuisine] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await signupUser({ fullName, email, favoriteCuisine, password });
      navigate("/");
    } catch (err) {
      setError(err.message);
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
              A fresh start.
              <br />
              A full plate.
            </h2>
            <p className="auth-aside__subtitle">
              Your next favorite recipe is waiting. Let&apos;s make room at the
              table.
            </p>

            <ul className="auth-aside__list">
              <li className="auth-aside__item">
                <span className="auth-aside__check" aria-hidden="true">
                  ✓
                </span>
                <span>Personal recipe box — always within reach</span>
              </li>
              <li className="auth-aside__item">
                <span className="auth-aside__check" aria-hidden="true">
                  ✓
                </span>
                <span>Recipes for every kind of craving</span>
              </li>
              <li className="auth-aside__item">
                <span className="auth-aside__check" aria-hidden="true">
                  ✓
                </span>
                <span>Clear, step-by-step instructions for every dish</span>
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
            <Link to="/login" className="auth-tabs__link">
              Log In
            </Link>
            <span className="auth-tabs__link is-active">Sign Up</span>
          </nav>

          <div className="auth-header">
            <h1 className="auth-header__title">Your table is ready.</h1>
            <p className="auth-header__subtitle">
              Join the KitchenScript to discover all kinds of specialties.
            </p>
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label className="auth-field__label" htmlFor="signup-fullname">
                Full name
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
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 20a7 7 0 0 1 14 0" />
                </svg>
                <input
                  id="signup-fullname"
                  className="auth-field__input"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your first and last name"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-field__label" htmlFor="signup-email">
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
                  id="signup-email"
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
              <label className="auth-field__label" htmlFor="signup-cuisine">
                Favorite cuisine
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
                  <path d="M4 13h16a8 8 0 0 1-16 0Z" />
                  <path d="M9 5v3M12 4v4M15 5v3" />
                </svg>
                <select
                  id="signup-cuisine"
                  className="auth-field__select"
                  value={favoriteCuisine}
                  onChange={(e) => setFavoriteCuisine(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Choose your favorite cuisine
                  </option>
                  {CUISINE_OPTIONS.map((cuisine) => (
                    <option key={cuisine} value={cuisine.toLowerCase()}>
                      {cuisine}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-field__label" htmlFor="signup-password">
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
                  id="signup-password"
                  className="auth-field__input"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  minLength={8}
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
              <small className="auth-field__hint">
                At least 8 characters, including a number.
              </small>
            </div>

            <button type="submit" className="auth-submit" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-terms">
            By signing up, you agree to our Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SignupPage;