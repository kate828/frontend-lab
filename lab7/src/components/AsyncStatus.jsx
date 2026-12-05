import PropTypes from 'prop-types';

export default function AsyncStatus({
  status,
  loadingText,
  errorTitle,
  errorMessage,
  successText,
  onRetry,
}) {
  if (status === 'loading') {
    return (
      <div role="status" className="alert alert-info shadow-sm">
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        <span>{loadingText || 'Завантаження даних…'}</span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div role="alert" className="alert alert-error shadow-sm">
        <div className="flex flex-1 flex-col gap-1 text-left">
          <span className="font-semibold">{errorTitle || 'Виникла помилка.'}</span>
          {errorMessage && <span className="text-sm opacity-90">{errorMessage}</span>}
        </div>
        {onRetry && (
          <button type="button" className="btn btn-sm" onClick={onRetry}>
            Повторити
          </button>
        )}
      </div>
    );
  }

  if (status === 'success' && successText) {
    return (
      <div role="status" className="alert alert-success shadow-sm">
        <span>{successText}</span>
      </div>
    );
  }

  return null;
}

AsyncStatus.propTypes = {
  status: PropTypes.oneOf(['idle', 'loading', 'success', 'error']).isRequired,
  loadingText: PropTypes.string,
  errorTitle: PropTypes.string,
  errorMessage: PropTypes.string,
  successText: PropTypes.string,
  onRetry: PropTypes.func,
};