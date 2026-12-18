import Alert from './Alert'

const meta = {
  title: 'Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    variant: 'info',
    title: 'Информация',
    children: 'Это информационное сообщение.',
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
    children: 'Изменения успешно сохранены.',
  },
}

export const Warning = {
  args: {
    variant: 'warning',
    title: 'Внимание',
    children: 'Некоторые поля заполнены неверно.',
  },
}

export const Danger = {
  args: {
    variant: 'danger',
    title: 'Ошибка',
    children: 'Не удалось сохранить данные. Попробуйте ещё раз.',
  },
}

export const Closable = {
  args: {
    title: 'Уведомление',
    children: 'Это сообщение можно закрыть.',
    onClose: () => {},
  },
}
