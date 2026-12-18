import Toast from './Toast'

const meta = {
  title: 'Toast',
  component: Toast,
  tags: ['autodocs'],
  args: {
    variant: 'info',
    title: 'Уведомление',
    children: 'Это всплывающее сообщение.',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
    },
    onClose: {
      control: false,
    },
  },
}

export default meta

export const Info = {}

export const Success = {
  args: {
    variant: 'success',
    title: 'Готово',
    children: 'Данные сохранены.',
  },
}

export const Warning = {
  args: {
    variant: 'warning',
    title: 'Внимание',
    children: 'Проверьте введённые данные.',
  },
}

export const Danger = {
  args: {
    variant: 'danger',
    title: 'Ошибка',
    children: 'Не удалось выполнить запрос.',
  },
}

export const Closable = {
  args: {
    title: 'Уведомление',
    children: 'Это сообщение можно закрыть.',
    onClose: () => {},
  },
}
