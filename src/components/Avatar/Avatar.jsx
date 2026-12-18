import '../../styles/components/avatar.css'

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)

  if (parts.length === 0) {
    return '?'
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function Avatar({
  src,
  alt = '',
  name = '',
  size = 'medium',
  status,
  className = '',
  ...props
}) {
  const classes = ['avatar', `avatar--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...props}>
      {src ? (
        <img className="avatar__image" src={src} alt={alt || name} />
      ) : (
        <span className="avatar__initials">{getInitials(name)}</span>
      )}
      {status && (
        <span
          className={`avatar__status avatar__status--${status}`}
          aria-label={status}
        />
      )}
    </span>
  )
}

export default Avatar
