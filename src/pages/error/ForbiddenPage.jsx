import { Link } from 'react-router';
import './ErrorPage.css';

function ForbiddenPage() {
  return (
    <section className="error-page" aria-labelledby="error-403-title">
      <span className="error-page__tag">
        <span aria-hidden="true">$ </span>access denied
      </span>
      <h1 className="error-page__code">403</h1>
      <h2 id="error-403-title" className="error-page__title">
        This kitchen is off-limits!
      </h2>
      <p className="error-page__description">
        You don't have the required permissions to access this area.
      </p>
      <div className="error-page__actions">
        <Link to="/login" className="error-page__btn error-page__btn--primary">
          Log in <span aria-hidden="true">→</span>
        </Link>
        <Link to="/" className="error-page__btn error-page__btn--secondary">
          Back to Home <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="error-page__footer-note">RESTRICTED AREA — AUTHORIZED CHEFS ONLY.</p>
    </section>
  );
}

export default ForbiddenPage;