import './ErrorAlert.css';

function ErrorAlert({ error, onRetry }) {
  if (!error) {
    return null;
  }

  return (
    <div className="error-alert" role="alert">
      <span>{error.message}</span>

      {error.status === 500 && onRetry && (
        <button type="button" className="error-alert__retry" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorAlert;