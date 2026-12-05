import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signupUser } from "../../api/auth/authApi.js";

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
    <section>
      <div>
        <div>
          <span>KitchenScript</span>
          <span>npm run cook</span>
        </div>

        <h2>A fresh start. A full plate.</h2>
        <p>
          Your next favorite recipe is waiting. Let's make room at the table.
        </p>

        <ul>
          <li>Personal recipe box — always within reach</li>
          <li>Recipes for every kind of craving</li>
          <li>Clear, step-by-step instructions for every dish</li>
        </ul>

        <blockquote>“The best memories are made around the table.”</blockquote>

        <p>A NOTE FROM OUR KITCHEN</p>
      </div>

      <div>
        <nav aria-label="Authentication switch">
          <Link to="/login">Sign In</Link>
          <span>Sign Up</span>
        </nav>

        <h1>Your table is ready.</h1>
        <p>Clear, step-by-step instructions for every dish.</p>

        {error && <p role="alert">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="signup-fullname">Full name</label>
            <input
              id="signup-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your first and last name"
              required
            />
          </div>

          <div>
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="signup-cuisine">Favorite cuisine</label>
            <select
              id="signup-cuisine"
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

          <div>
            <label htmlFor="signup-password">Password</label>
            <div>
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <small>At least 8 characters, including a number.</small>
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p>By signing up, you agree to our Terms &amp; Privacy Policy.</p>
      </div>
    </section>
  );
}

export default SignupPage;
