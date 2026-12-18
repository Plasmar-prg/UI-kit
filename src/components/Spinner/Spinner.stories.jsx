import Spinner from './Spinner'

const meta = {
  title: 'Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: {
    size: 'medium',
    label: 'Загрузка',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    label: {
      control: 'text',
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

export const WithText = {
  render: (args) => (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <Spinner {...args} />
      <span>Загрузка...</span>
    </div>
  ),
}
