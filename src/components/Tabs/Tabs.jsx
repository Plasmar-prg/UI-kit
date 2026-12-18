import { useId, useRef, useState } from 'react'
import '../../styles/components/tabs.css'

function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'line',
  className = '',
  ...props
}) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? items[0]?.value,
  )
  const activeValue = value ?? internalValue
  const baseId = useId()
  const tabRefs = useRef([])

  const handleSelect = (nextValue) => {
    if (value === undefined) {
      setInternalValue(nextValue)
    }

    onChange?.(nextValue)
  }

  const handleKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      return
    }

    const enabledItems = items.filter((item) => !item.disabled)

    if (enabledItems.length === 0) {
      return
    }

    event.preventDefault()

    const currentValue = items[index].value
    const currentPosition = enabledItems.findIndex(
      (item) => item.value === currentValue,
    )
    let nextPosition = currentPosition

    if (event.key === 'ArrowRight') {
      nextPosition = (currentPosition + 1) % enabledItems.length
    } else if (event.key === 'ArrowLeft') {
      nextPosition =
        (currentPosition - 1 + enabledItems.length) % enabledItems.length
    } else if (event.key === 'Home') {
      nextPosition = 0
    } else if (event.key === 'End') {
      nextPosition = enabledItems.length - 1
    }

    const nextItem = enabledItems[nextPosition]
    const nextIndex = items.findIndex((item) => item.value === nextItem.value)

    handleSelect(nextItem.value)
    tabRefs.current[nextIndex]?.focus()
  }

  const classes = ['tabs', `tabs--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      <div className="tabs__list" role="tablist">
        {items.map((item, index) => {
          const selected = item.value === activeValue
          const tabId = `${baseId}-tab-${index}`
          const panelId = `${baseId}-panel-${index}`

          return (
            <button
              key={item.value}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={tabId}
              className={
                selected ? 'tabs__tab tabs__tab--active' : 'tabs__tab'
              }
              aria-selected={selected}
              aria-controls={item.content ? panelId : undefined}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => handleSelect(item.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {items.map((item, index) => {
        if (item.value !== activeValue || !item.content) {
          return null
        }

        return (
          <div
            key={item.value}
            id={`${baseId}-panel-${index}`}
            className="tabs__panel"
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${index}`}
            tabIndex={0}
          >
            {item.content}
          </div>
        )
      })}
    </div>
  )
}

export default Tabs
