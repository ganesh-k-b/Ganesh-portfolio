import { FiAlertCircle, FiCheckCircle, FiX } from 'react-icons/fi'
import './Toast.css'

/**
 * Success / error notification. The host element is always present so screen
 * readers reliably announce new messages: success politely, errors assertively
 * (role="alert").
 */
function Toast({ toast, onDismiss }) {
  const isError = toast?.type === 'error'
  const Icon = isError ? FiAlertCircle : FiCheckCircle

  return (
    <div className="toast-host" aria-live="polite" aria-atomic="true">
      {toast && (
        <div
          key={toast.id}
          className={`toast toast--${isError ? 'error' : 'success'}`}
          role={isError ? 'alert' : undefined}
        >
          <Icon className="toast__icon" aria-hidden="true" />
          <p className="toast__message">{toast.message}</p>
          <button
            type="button"
            className="toast__close"
            onClick={onDismiss}
            aria-label="Dismiss notification"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

export default Toast
