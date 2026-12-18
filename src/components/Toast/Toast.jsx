import { useState } from 'react'
import '../../styles/components/toast.css'

const icons = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '✕',
}

function Toast({
  variant = 'info',
  title,
  children,
  onClose,
  className = '',
  ...props
}) {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return null
  }

  const classes = ['toast', `toast--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  const handleClose = (event) => {
    setVisible(false)
    onClose?.(event)
  }

  return (
    <div className={classes} role="status" {...props}>
      <span className="toast__icon" aria-hidden="true">
        {icons[variant]}
      </span>
      <div className="toast__content">
        {title && <div className="toast__title">{title}</div>}
        {children && <div className="toast__message">{children}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          className="toast__close"
          aria-label="Закрыть"
          onClick={handleClose}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Toast
