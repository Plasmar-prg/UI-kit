import { useState } from 'react'
import '../../styles/components/alert.css'

const icons = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '✕',
}

function Alert({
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

  const classes = ['alert', `alert--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  const handleClose = (event) => {
    setVisible(false)
    onClose?.(event)
  }

  return (
    <div className={classes} role="alert" {...props}>
      <span className="alert__icon" aria-hidden="true">
        {icons[variant]}
      </span>
      <div className="alert__content">
        {title && <div className="alert__title">{title}</div>}
        {children && <div className="alert__message">{children}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          className="alert__close"
          aria-label="Закрыть"
          onClick={handleClose}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
