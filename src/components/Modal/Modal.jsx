import { useEffect, useId } from 'react'
import { createPortal } from 'react-dom'
import '../../styles/components/modal.css'

function Modal({
  open = false,
  title,
  children,
  footer,
  size = 'medium',
  onClose,
  closeOnOverlay = true,
  closeOnEscape = true,
  className = '',
  ...props
}) {
  const titleId = useId()

  useEffect(() => {
    if (!open || !closeOnEscape) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, closeOnEscape, onClose])

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  if (!open) {
    return null
  }

  const handleOverlayMouseDown = (event) => {
    if (event.target === event.currentTarget && closeOnOverlay) {
      onClose?.()
    }
  }

  const classes = ['modal', `modal--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <div className="modal__overlay" onMouseDown={handleOverlayMouseDown}>
      <div
        className={classes}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        {...props}
      >
        {(title || onClose) && (
          <div className="modal__header">
            {title && (
              <h2 className="modal__title" id={titleId}>
                {title}
              </h2>
            )}
            {onClose && (
              <button
                type="button"
                className="modal__close"
                aria-label="Закрыть"
                onClick={onClose}
              >
                ×
              </button>
            )}
          </div>
        )}
        <div className="modal__body">{children}</div>
        {footer && <div className="modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}

export default Modal
