import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../../api/authApi.js";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await loginUser(email, password);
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

        <h2>Good food. Great company. Your kitchen.</h2>
        <p>
          Your favorite recipes, your weekly groceries, and a little everyday
          inspiration — all here.
        </p>

        <ul>
          <li>Save the recipes you come back to</li>
          <li>Discover new dishes by cuisine or mood</li>
          <li>Make every meal a small occasion</li>
        </ul>

        <blockquote>“The best memories are made around the table.”</blockquote>
      </div>

      <div>
        <nav aria-label="Authentication switch">
          <span>Sign In</span>
          <Link to="/signup">Sign Up</Link>
        </nav>

        <h1>Welcome back.</h1>
        <p>Sign in to pick up where your last good meal left off.</p>

        {error && <p role="alert">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="login-password">Password</label>
            <div>
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="login-remember">
              <input
                id="login-remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() =>
                setError("Password reset is not available in this demo.")
              }
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p>
          New to the kitchen? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
