import { useEffect, useRef, useState } from 'react'
import '../../styles/components/choice.css'

function Radio({
  size = 'medium',
  invalid = false,
  disabled = false,
  className = '',
  children,
  defaultChecked = false,
  name,
  onChange,
  ...props
}) {
  const inputRef = useRef(null)
  const ignoreChangeRef = useRef(false)
  const [checked, setChecked] = useState(defaultChecked)

  useEffect(() => {
    const input = inputRef.current
    if (!input || !name) return
    const handleRadioChange = (event) => {
      if (event.detail.name === name && event.detail.input !== input) {
        setChecked(false)
      }
    }
    document.addEventListener('radio-change', handleRadioChange)
    return () => document.removeEventListener('radio-change', handleRadioChange)
  }, [name])

  const handleClick = () => {
    if (disabled || !checked) return
    ignoreChangeRef.current = true
    setChecked(false)
    setTimeout(() => {
      ignoreChangeRef.current = false
    }, 0)
  }

  const handleChange = (event) => {
    if (ignoreChangeRef.current) {
      ignoreChangeRef.current = false
      return
    }
    const nextChecked = event.target.checked
    setChecked(nextChecked)
    if (nextChecked && name) {
      document.dispatchEvent(
        new CustomEvent('radio-change', { detail: { name, input: event.target } }),
      )
    }
    onChange?.(event)
  }

  const classes = [
    'radio',
    `radio--${size}`,
    invalid ? 'radio--invalid' : '',
    disabled ? 'radio--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label className={classes}>
      <input
        ref={inputRef}
        {...props}
        type="radio"
        name={name}
        className="radio__input"
        checked={checked}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onClick={handleClick}
        onChange={handleChange}
      />
      <span className="radio__box" aria-hidden="true" />
      {children && <span className="radio__label">{children}</span>}
    </label>
  )
}

export default Radio
