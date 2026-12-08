import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { getCurrentUser, logoutUser } from "../../api/authApi.js";
import fullLogo from "../../assets/Full-logo-without-bg.png";

const navigationLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/search", label: "Search" },
  { to: "/recipes", label: "Recipes" },
  { to: "/favorites", label: "Favorites" },
];

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [, refresh] = useState(0);

  const currentUser = getCurrentUser();

  useEffect(() => {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }, [location.pathname]);

  const handleLogout = () => {
    logoutUser();
    refresh((count) => count + 1);
    if (menuRef.current) {
      menuRef.current.open = false;
    }
    navigate("/login");
  };

  const displayName = currentUser ? currentUser.fullName : "Account";
  const displayInitial = currentUser?.fullName
    ? currentUser.fullName.trim().charAt(0).toUpperCase()
    : "?";

  return (
    <nav className="site-header" aria-label="Header navigation">
      <div
        className="site-header__inner"
        style={{
          width: "100%",
          maxWidth: "100%",
          padding: "0 3rem",
          boxSizing: "border-box",
        }}
      >
        <Link className="brand" to="/" aria-label="KitchenScript home">
          <img
            src={fullLogo}
            alt="KitchenScript"
            style={{
              height: "106px",
              width: "auto",
              display: "block",
              margin: "-18px 0 -20px -22px",
            }}
          />
        </Link>

        <div className="site-header__links">
          {navigationLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `site-header__link${isActive ? " is-active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <details ref={menuRef} className="account-menu">
          <summary
            className="account-menu__trigger"
            aria-label={`Account menu for ${displayName}`}
          >
            <span className="account-menu__avatar" aria-hidden="true">
              {displayInitial}
            </span>
            <span className="account-menu__name">{displayName}</span>
            <svg
              className="account-menu__chevron"
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path d="m3 4.5 3 3 3-3" />
            </svg>
          </summary>
          <div className="account-menu__panel">
            {currentUser ? (
              <>
                <Link to="/profile">My profile</Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    font: "inherit",
                    color: "inherit",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Log In</Link>
                <Link to="/signup">Sign Up</Link>
              </>
            )}
          </div>
        </details>
      </div>
    </nav>
  );
}

export default Header;