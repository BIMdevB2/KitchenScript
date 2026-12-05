import { Link } from 'react-router';
import './ErrorPage.css';

function ForbiddenPage() {
  return (
    <section className="error-page">
      <span className="error-page__tag">$ access denied</span>
      <h1 className="error-page__code">403</h1>
      <h2 className="error-page__title">This kitchen is off-limits!</h2>
      <p className="error-page__description">
        You don't have the required permissions to access this area.
      </p>
      <div className="error-page__actions">
        <Link to="/login" className="error-page__btn error-page__btn--primary">
          Log in →
        </Link>
        <Link to="/" className="error-page__btn error-page__btn--secondary">
          Back to Home →
        </Link>
      </div>
      <p className="error-page__footer-note">RESTRICTED AREA — AUTHORIZED CHEFS ONLY.</p>
    </section>
  );
}

export default ForbiddenPage;