import Textarea from './Textarea'

const meta = {
  title: 'Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    placeholder: 'Введите сообщение',
    rows: 4,
    size: 'medium',
    invalid: false,
    fullWidth: false,
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    rows: {
      control: 'number',
    },
    invalid: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
  },
}

export default meta

export const Default = {}

export const Small = {
  args: { size: 'small' },
}

export const Large = {
  args: { size: 'large' },
}

export const Invalid = {
  args: { invalid: true, defaultValue: 'Текст с ошибкой' },
}

export const FullWidth = {
  args: { fullWidth: true },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
}

export const AllSizes = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-start' }}>
      <Textarea size="small" placeholder="Small" rows={2} />
      <Textarea size="medium" placeholder="Medium" rows={3} />
      <Textarea size="large" placeholder="Large" rows={4} />
    </div>
  ),
}
