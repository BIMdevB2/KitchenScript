import { Link } from 'react-router';
import './ErrorPage.css';

function ServerErrorPage() {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <section className="error-page" aria-labelledby="error-500-title">
      <span className="error-page__tag">
        <span aria-hidden="true">$ </span>kitchen overload
      </span>
      <h1 className="error-page__code">500</h1>
      <h2 id="error-500-title" className="error-page__title">
        Something burned in the kitchen!
      </h2>
      <p className="error-page__description">
        An unexpected error occurred on our side. Please try again in a moment.
      </p>
      <div className="error-page__actions">
        <button
          type="button"
          onClick={handleRetry}
          className="error-page__btn error-page__btn--primary"
        >
          Try again
        </button>
        <Link to="/" className="error-page__btn error-page__btn--secondary">
          Back to Home <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="error-page__footer-note">OUR CHEFS ARE ON IT — PLEASE STAND BY.</p>
    </section>
  );
}

export default ServerErrorPage;