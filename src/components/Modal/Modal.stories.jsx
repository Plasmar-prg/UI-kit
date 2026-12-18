import { useState } from 'react'
import Modal from './Modal'
import Button from '../Button/Button'

function ModalDemo({
  open: initialOpen = false,
  showFooter = true,
  ...args
}) {
  const [open, setOpen] = useState(initialOpen)
  const close = () => setOpen(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Открыть модальное окно</Button>
      <Modal
        {...args}
        open={open}
        onClose={close}
        footer={
          showFooter ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" onClick={close}>
                Отмена
              </Button>
              <Button onClick={close}>Сохранить</Button>
            </div>
          ) : undefined
        }
      />
    </>
  )
}

const meta = {
  title: 'Modal',
  component: Modal,
  tags: ['autodocs'],
  args: {
    open: false,
    title: 'Заголовок окна',
    children: 'Содержимое модального окна.',
    size: 'medium',
    closeOnOverlay: true,
    closeOnEscape: true,
    showFooter: true,
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    closeOnOverlay: {
      control: 'boolean',
    },
    closeOnEscape: {
      control: 'boolean',
    },
    showFooter: {
      control: 'boolean',
    },
    open: {
      control: false,
    },
    onClose: {
      control: false,
    },
    footer: {
      control: false,
    },
  },
  render: (args) => <ModalDemo {...args} />,
}

export default meta

export const Default = {}

export const Small = {
  args: { size: 'small' },
}

export const Large = {
  args: { size: 'large' },
}

export const WithoutFooter = {
  args: { showFooter: false },
}

export const LongContent = {
  args: {
    title: 'Длинное содержимое',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index} style={{ margin: 0 }}>
            Строка содержимого {index + 1}. Прокрутите окно, чтобы увидеть
            остальную часть текста.
          </p>
        ))}
      </div>
    ),
  },
}
