import Input from './Input'

const meta = {
  title: 'Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    placeholder: 'Введите текст',
    size: 'medium',
    invalid: false,
    disabled: false,
    fullWidth: false,
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    invalid: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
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
  args: { invalid: true, defaultValue: 'Неверное значение' },
}

export const Disabled = {
  args: { disabled: true, placeholder: 'Недоступно' },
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
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Input size="small" placeholder="Small" />
      <Input size="medium" placeholder="Medium" />
      <Input size="large" placeholder="Large" />
    </div>
  ),
}
