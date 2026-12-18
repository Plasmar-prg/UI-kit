import Select from './Select'

const options = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
]

const meta = {
  title: 'Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    options,
    placeholder: 'Выберите значение',
    size: 'medium',
    invalid: false,
    fullWidth: false,
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    options: {
      control: 'object',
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

export const WithoutPlaceholder = {
  args: { placeholder: undefined },
}

export const Invalid = {
  args: { invalid: true, defaultValue: '1' },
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
      <Select size="small" options={options} placeholder="Small" />
      <Select size="medium" options={options} placeholder="Medium" />
      <Select size="large" options={options} placeholder="Large" />
    </div>
  ),
}
