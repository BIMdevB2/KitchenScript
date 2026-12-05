import { Link } from 'react-router';
import './ErrorPage.css';

function NotFoundPage() {
  return (
    <section className="error-page">
      <span className="error-page__tag">$ recipe not found</span>
      <h1 className="error-page__code">404</h1>
      <h2 className="error-page__title">This recipe flew out of the kitchen!</h2>
      <p className="error-page__description">
        A wrong turn, perhaps. There's still something delicious waiting back home.
      </p>
      <div className="error-page__actions">
        <Link to="/" className="error-page__btn error-page__btn--primary">
          Back to Home →
        </Link>
      </div>
      <p className="error-page__footer-note">GOOD FOOD IS NEVER TOO FAR AWAY.</p>
    </section>
  );
}

export default NotFoundPage;