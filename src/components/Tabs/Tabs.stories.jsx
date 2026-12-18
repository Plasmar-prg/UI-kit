import Tabs from './Tabs'

const items = [
  {
    value: 'overview',
    label: 'Обзор',
    content: 'Общая информация о разделе.',
  },
  {
    value: 'settings',
    label: 'Настройки',
    content: 'Параметры конфигурации и основные опции.',
  },
  {
    value: 'security',
    label: 'Безопасность',
    content: 'Настройки доступа и безопасности.',
  },
]

const itemsWithDisabled = items.map((item) =>
  item.value === 'settings' ? { ...item, disabled: true } : item,
)

const itemsWithoutContent = items.map((item) => ({
  value: item.value,
  label: item.label,
}))

const meta = {
  title: 'Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    items,
    variant: 'line',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['line', 'pills'],
    },
    items: {
      control: false,
    },
    value: {
      control: false,
    },
    onChange: {
      control: false,
    },
  },
}

export default meta

export const Default = {}

export const Pills = {
  args: { variant: 'pills' },
}

export const DisabledTab = {
  args: { items: itemsWithDisabled },
}

export const WithoutContent = {
  args: { items: itemsWithoutContent },
}
